import { useEffect, useState } from "react";
import { Box, Grid, Card, CardContent, Typography, CircularProgress } from "@mui/material";
import api from "../api/axios";

export default function Analytics() {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    fetchAnalytics();
  }, []);

  const fetchAnalytics = async () => {
    try {
      const res = await api.get("/superadmin/analytics");
      setStats(res.data);
    } catch (err) {
      console.error("Failed to fetch analytics", err);
    }
  };

  if (!stats) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" height="100vh">
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Box p={4}>
      <Typography variant="h4" fontWeight="bold" gutterBottom>
        Analytics Dashboard
      </Typography>

      {/* Cards Grid */}
      <Grid container spacing={4}>
        <Grid item xs={12} md={4}>
          <Card elevation={3}>
            <CardContent sx={{ textAlign: "center" }}>
              <Typography variant="subtitle1" color="textSecondary">
                Total Users
              </Typography>
              <Typography variant="h4" color="primary" fontWeight="bold" mt={1}>
                {stats.totalUsers}
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={4}>
          <Card elevation={3}>
            <CardContent sx={{ textAlign: "center" }}>
              <Typography variant="subtitle1" color="textSecondary">
                Active Users (7d)
              </Typography>
              <Typography variant="h4" sx={{ color: "green" }} fontWeight="bold" mt={1}>
                {stats.activeUsersLast7Days}
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={4}>
          <Card elevation={3}>
            <CardContent sx={{ textAlign: "center" }}>
              <Typography variant="subtitle1" color="textSecondary">
                Total Roles
              </Typography>
              <Typography variant="h4" sx={{ color: "purple" }} fontWeight="bold" mt={1}>
                {stats.totalRoles}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
}
