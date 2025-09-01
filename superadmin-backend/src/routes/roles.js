import express from "express";
import { prisma } from "../config/db.js";
import { requireAuth, requireSuperadmin } from "../middleware/auth.js";
import { createAuditLog } from "../utils/audit.js";

const router = express.Router();

router.use(requireAuth, requireSuperadmin);

// GET all roles
router.get("/", async (req, res) => {
  const roles = await prisma.role.findMany({ include: { userRoles: true } });
  res.json(roles);
});

// POST create role
router.post("/", async (req, res) => {
  const { name, permissions } = req.body;
  try {
    const role = await prisma.role.create({
      data: { name, permissions: permissions ? JSON.stringify(permissions) : null },
    });

    await createAuditLog({
      actorUserId: req.user.id,
      action: "CREATE_ROLE",
      targetType: "Role",
      targetId: role.id,
      details: { name: role.name },
    });

    res.status(201).json(role);
  } catch (err) {
    res.status(400).json({ error: "Could not create role" });
  }
});

// PUT update role
router.put("/:id", async (req, res) => {
  const { name, permissions } = req.body;
  try {
    const role = await prisma.role.update({
      where: { id: Number(req.params.id) },
      data: { name, permissions: permissions ? JSON.stringify(permissions) : null },
    });

    await createAuditLog({
      actorUserId: req.user.id,
      action: "UPDATE_ROLE",
      targetType: "Role",
      targetId: role.id,
      details: { name: role.name },
    });

    res.json(role);
  } catch (err) {
    res.status(404).json({ error: "Role not found" });
  }
});

// DELETE role
router.delete("/:id", async (req, res) => {
  try {
    const roleId = Number(req.params.id);

     // 🔎 Check if role is already assigned to a user
    const assigned = await prisma.userRole.findFirst({
      where: { roleId },
    });

    if (assigned) {
      return res.status(400).json({
        error: "Already assigned role cannot be deleted!",
      });
    }

    const role = await prisma.role.delete({
      where: { id: roleId },
    });

    await createAuditLog({
      actorUserId: req.user.id,
      action: "DELETE_ROLE",
      targetType: "Role",
      targetId: role.id,
      details: { name: role.name },
    });

    res.json({ message: "Role deleted" });
  } catch (err) {
    res.status(404).json({ error: "Role not found" });
  }
});

// POST assign role to user
router.post("/assign-role", async (req, res) => {
  const { userId, roleId } = req.body;
  try {
    // Ensure user exists
    const user = await prisma.user.findUnique({ where: { id: Number(userId) } });
    if (!user) return res.status(404).json({ error: "User not found" });

    // Ensure role exists
    const role = await prisma.role.findUnique({ where: { id: Number(roleId) } });
    if (!role) return res.status(404).json({ error: "Role not found" });

    // Check if already assigned
    const existing = await prisma.userRole.findFirst({
      where: { userId: Number(userId), roleId: Number(roleId) },
    });
    if (existing) {
      return res.status(400).json({ error: "Role already assigned to this user" });
    }

    // Assign role
    const userRole = await prisma.userRole.create({
      data: { userId: Number(userId), roleId: Number(roleId) },
    });

    await createAuditLog({
      actorUserId: req.user.id,
      action: "ASSIGN_ROLE",
      targetType: "User",
      targetId: user.id,
      details: { roleId },
    });

    res.json(userRole);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Could not assign role" });
  }
});

export default router;
