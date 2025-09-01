import express from "express";
import { prisma } from "../config/db.js";
import { requireAuth, requireSuperadmin } from "../middleware/auth.js";
import { createAuditLog } from "../utils/audit.js";

const router = express.Router();

router.use(requireAuth, requireSuperadmin);

// GET setting by key
router.get("/:key", async (req, res) => {
  try {
    const setting = await prisma.setting.findUnique({
      where: { key: req.params.key },
    });

    if (!setting) {
      return res.status(404).json({ error: "Setting not found" });
    }

    res.json(setting);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch setting" });
  }
});

// PUT update or create setting
router.put("/:key", async (req, res) => {
  const { value } = req.body;

  try {
    const setting = await prisma.setting.upsert({
      where: { key: req.params.key },
      update: { value },
      create: { key: req.params.key, value },
    });

    await createAuditLog({
      actorUserId: req.user.id,
      action: "UPDATE_SETTING",
      targetType: "Setting",
      targetId: setting.id,
      details: { key: setting.key, value: setting.value },
    });

    res.json(setting);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to update setting" });
  }
});

export default router;
