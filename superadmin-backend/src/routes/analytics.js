import express from "express";
import { prisma } from "../config/db.js";
import { requireAuth, requireSuperadmin } from "../middleware/auth.js";

const router = express.Router();

router.use(requireAuth, requireSuperadmin);

// GET /api/v1/superadmin/analytics/summary
router.get("/", async (req, res) => {
  try {
    const totalUsers = await prisma.user.count();
    const totalRoles = await prisma.role.count();

    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);

    const activeUsers = await prisma.user.count({
      where: { lastLogin: { gte: sevenDaysAgo } },
    });

    res.json({
      totalUsers,
      totalRoles,
      activeUsersLast7Days: activeUsers,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch analytics" });
  }
});

export default router;
