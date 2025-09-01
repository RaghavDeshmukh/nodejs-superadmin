import express from "express";
import { prisma } from "../config/db.js";
import { requireAuth, requireSuperadmin } from "../middleware/auth.js";
import { createAuditLog } from "../utils/audit.js";

const router = express.Router();

// Middleware: all routes here require superadmin
router.use(requireAuth, requireSuperadmin);

// GET /api/v1/superadmin/users — list with pagination & filters
router.get("/", async (req, res) => {
  try {
    const { page = 1, limit = 10, search, role } = req.query;
    const skip = (page - 1) * limit;

    const where = {
      AND: [
        search
          ? {
              OR: [
                { name: { contains: search } },
                { email: { contains: search } },
              ],
            }
          : {},
        role ? { role } : {},
      ],
    };

    const users = await prisma.user.findMany({
      where,
      skip: Number(skip),
      take: Number(limit),
      orderBy: { createdAt: "desc" },
      include: {
      userRoles: {
        include: { role: true }, // 👈 bring assigned roles
      },
    },
    });

    const total = await prisma.user.count({ where });

    res.json({
      data: users,
      total,
      page: Number(page),
      limit: Number(limit),
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Could not fetch users" });
  }
});

// GET /api/v1/superadmin/users/:id — detail
router.get("/:id", async (req, res) => {
  try {
    const user = await prisma.user.findUnique({
      where: { id: Number(req.params.id) },
      include: {
        userRoles: {
          include: { role: true }, // fetch role info
        },
        auditLogs: {
          orderBy: { timestamp: "desc" }, //  FIXED field name
          take: 10, // last 10 activities
        },
      },
    });

    if (!user) {
      return res.status(404).json({ error: "User not found" });
    }

    res.json(user);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch user details" });
  }
});


// POST /api/v1/superadmin/users — create user
router.post("/", async (req, res) => {
  const { name, email, password, role } = req.body;
  try {
    const bcrypt = await import("bcryptjs");
    const hashedPassword = await bcrypt.default.hash(password, 10);

    const user = await prisma.user.create({
      data: { name, email, passwordHash:hashedPassword, role: role || "user" },
    });

    // 🔹 Audit Log
    await createAuditLog({
      actorUserId: req.user.id,
      action: "CREATE_USER",
      targetType: "User",
      targetId: user.id,
      details: { email: user.email },
    });

    res.status(201).json(user);
  } catch (err) {
    console.error(err);
    res.status(400).json({ error: "Could not create user" });
  }
});

// PUT /api/v1/superadmin/users/:id — update user
router.put("/:id", async (req, res) => {
  const { name, email, role } = req.body;
  try {
    const user = await prisma.user.update({
      where: { id: Number(req.params.id) },
      data: { name, email, role },
    });

    // 🔹 Audit Log
    await createAuditLog({
      actorUserId: req.user.id,
      action: "UPDATE_USER",
      targetType: "User",
      targetId: user.id,
      details: { email: user.email },
    });

    res.json(user);
  } catch (err) {
    res.status(404).json({ error: "User not found" });
  }
});

// DELETE /api/v1/superadmin/users/:id — delete user
router.delete("/:id", async (req, res) => {
   try {
    const deletedUser = await prisma.user.delete({
      where: { id: Number(req.params.id) },
    });

    // 🔹 Audit Log
    await createAuditLog({
      actorUserId: req.user.id,
      action: "DELETE_USER",
      targetType: "User",
      targetId: deletedUser.id,
      details: { email: deletedUser.email },
    });

    res.json({ message: "User deleted" });
  } catch (err) {
    res.status(404).json({ error: "User not found" });
  }
});

export default router;
