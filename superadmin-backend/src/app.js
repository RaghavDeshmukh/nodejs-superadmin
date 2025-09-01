import cors from "cors";
import express from "express";
import dotenv from "dotenv";
import authRoutes from "./routes/auth.js";
import userRoutes from "./routes/users.js";
import auditRoutes from "./routes/auditlogs.js";
import roleRoutes from "./routes/roles.js";
import analyticsRoutes from "./routes/analytics.js";
import settingsRoutes from "./routes/settings.js";

dotenv.config();
const app = express();
app.use(express.json());

// ✅ Allow frontend
app.use(cors({
  origin: "http://localhost:5173", // your React dev server
  credentials: true
}));

// Routes
app.use("/api/v1/auth", authRoutes);
app.use("/api/v1/superadmin/users", userRoutes);
app.use("/api/v1/superadmin/audit-logs", auditRoutes);
app.use("/api/v1/superadmin/roles", roleRoutes);
app.use("/api/v1/superadmin/analytics", analyticsRoutes);
app.use("/api/v1/superadmin/settings", settingsRoutes);



app.get("/", (req, res) => res.send("SuperAdmin API Running 🚀"));

// Start server
const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
