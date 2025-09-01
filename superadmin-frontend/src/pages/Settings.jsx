import { useEffect, useState } from "react";
import api from "../api/axios";
import {
  Container,
  Typography,
  Card,
  CardContent,
  FormControlLabel,
  Switch,
  CircularProgress,
} from "@mui/material";

export default function Settings() {
  const [darkMode, setDarkMode] = useState(false);
  const [loading, setLoading] = useState(true);

  // fetch darkMode setting on mount
  useEffect(() => {
    fetchSetting("darkMode");
  }, []);

  const fetchSetting = async (key) => {
    try {
      const res = await api.get(`/superadmin/settings/${key}`);
      setDarkMode(res.data.value === "enabled");
    } catch (err) {
      console.error("Failed to fetch setting:", err);
    } finally {
      setLoading(false);
    }
  };

  const toggleSetting = async (key, value) => {
    try {
      await api.put(`/superadmin/settings/${key}`, { value });
      fetchSetting(key); // refresh UI
    } catch (err) {
      console.error("Failed to update setting:", err);
    }
  };

  if (loading) {
    return (
      <Container sx={{ py: 4, textAlign: "center" }}>
        <CircularProgress />
        <Typography variant="body1" sx={{ mt: 2 }}>
          Loading settings...
        </Typography>
      </Container>
    );
  }

  return (
    <Container maxWidth="sm" sx={{ py: 4 }}>
      <Typography variant="h4" fontWeight="bold" gutterBottom>
        Settings
      </Typography>

      <Card>
        <CardContent>
          <FormControlLabel
            control={
              <Switch
                checked={darkMode}
                onChange={() =>
                  toggleSetting("darkMode", darkMode ? "disabled" : "enabled")
                }
                color="primary"
              />
            }
            label={
              <Typography variant="body1" fontWeight="medium">
                Dark Mode {darkMode ? "(Enabled)" : "(Disabled)"}
              </Typography>
            }
          />
        </CardContent>
      </Card>
    </Container>
  );
}
