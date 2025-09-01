import { prisma } from "../config/db.js";

export const createAuditLog = async ({ actorUserId, action, targetType, targetId, details }) => {
  try {
    await prisma.auditLog.create({
      data: {
        actorUserId,
        action,
        targetType,
        targetId,
        details: details ? JSON.stringify(details) : null,
      },
    });
  } catch (err) {
    console.error("Audit log error:", err.message);
  }
};
