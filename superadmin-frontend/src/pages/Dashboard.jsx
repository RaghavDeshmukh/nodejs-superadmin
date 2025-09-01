import { Outlet } from "react-router-dom";
import ResponsiveAppBar from "./ResponsiveAppBar";
import { Card, CardContent, Typography } from "@mui/material";

export default function Dashboard() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Top Navbar */}
      <ResponsiveAppBar />

      {/* Main Content */}
      <main className="flex-1 p-6 bg-gray-100">
        <Card sx={{ mb: 3 }}>
          <CardContent>
            <Typography variant="h5">Welcome back, Superadmin 👋</Typography>
            <Typography color="text.secondary">
              Here’s your dashboard.
            </Typography>
          </CardContent>
        </Card>

        <Outlet />
      </main>
    </div>
  );
}
