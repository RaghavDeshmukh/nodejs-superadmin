import express from "express";
import { prisma } from "../config/db.js";
import { requireAuth, requireSuperadmin } from "../middleware/auth.js";

const router = express.Router();

// All audit log routes require superadmin
router.use(requireAuth, requireSuperadmin);

// GET /api/v1/superadmin/audit-logs
// Examples:
//   /api/v1/superadmin/audit-logs?userId=1
//   /api/v1/superadmin/audit-logs?action=DELETE_USER
//   /api/v1/superadmin/audit-logs?from=2025-08-01&to=2025-08-29

router.get("/", async (req, res) => {
  const { userId, action, from, to } = req.query;

  const where = {};
  if (userId) where.actorUserId = Number(userId);
  if (action) where.action = action;
  if (from && to) {
    const fromDate = new Date(from);
    const toDate = new Date(to);

    // 👇 extend "to" to the end of the day
    toDate.setHours(23, 59, 59, 999);

    where.timestamp = {
      gte: fromDate,
      lte: toDate,
    };
  }

  try {
    const logs = await prisma.auditLog.findMany({
      where,
      orderBy: { timestamp: "desc" },
      include: {
        actor: { select: { id: true, email: true, name: true } },
      },
    });

    res.json(logs);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch audit logs" });
  }
});

export default router;
