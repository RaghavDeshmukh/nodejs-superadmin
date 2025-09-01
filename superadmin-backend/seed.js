import bcrypt from "bcryptjs";
import { prisma } from "./src/config/db.js";

const seed = async () => {
  const hashedPassword = await bcrypt.hash("Test1234!", 10);

  await prisma.user.upsert({
    where: { email: "superadmin@example.com" },
    update: {},
    create: {
      name: "Super Admin",
      email: "superadmin@example.com",
      passwordHash:hashedPassword,
      role: "superadmin",
    },
  });

  console.log("✅ Superadmin seeded: superadmin@example.com / Test1234!");
  process.exit();
};

seed();
