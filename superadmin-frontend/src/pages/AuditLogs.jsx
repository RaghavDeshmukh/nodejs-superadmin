import { useEffect, useState } from "react";
import api from "../api/axios";
import {
  Container,
  Typography,
  Card,
  CardContent,
  TextField,
  Button,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  Box,
  Stack,
} from "@mui/material";

export default function AuditLogs() {
  const [logs, setLogs] = useState([]);
  const [userId, setUserId] = useState("");
  const [action, setAction] = useState("");
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");

  useEffect(() => {
    fetchLogs();
  }, []);

  const fetchLogs = async () => {
    try {
      const res = await api.get("/superadmin/audit-logs", {
        params: { userId, action, from, to },
      });
      setLogs(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  // Convert object details to clean string without slashes
  const formatDetails = (details) => {
    if (!details) return "N/A";
    if (typeof details === "string") return details;

    if (typeof details === "object") {
      return Object.entries(details)
        .map(([key, value]) => `${key}: ${value}`)
        .join(", ");
    }
    return String(details);
  };

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Typography variant="h4" fontWeight="bold" gutterBottom>
        Audit Logs
      </Typography>

      {/* Filters */}
      <Card sx={{ mb: 4 }}>
        <CardContent>
          <Typography variant="h6" gutterBottom>
            Filter Logs
          </Typography>
          <Stack direction="row" spacing={2} flexWrap="wrap">
            <TextField
              label="User ID"
              variant="outlined"
              size="small"
              value={userId}
              onChange={(e) => setUserId(e.target.value)}
            />
            <TextField
              label="Action"
              variant="outlined"
              size="small"
              value={action}
              onChange={(e) => setAction(e.target.value)}
            />
            <TextField
              label="From"
              type="date"
              size="small"
              InputLabelProps={{ shrink: true }}
              value={from}
              onChange={(e) => setFrom(e.target.value)}
            />
            <TextField
              label="To"
              type="date"
              size="small"
              InputLabelProps={{ shrink: true }}
              value={to}
              onChange={(e) => setTo(e.target.value)}
            />
            <Button
              variant="contained"
              color="primary"
              onClick={fetchLogs}
              sx={{ alignSelf: "center" }}
            >
              Filter
            </Button>
          </Stack>
        </CardContent>
      </Card>

      {/* Logs Table */}
      <Card>
        <CardContent>
          <Typography variant="h6" gutterBottom>
            Logs
          </Typography>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell><b>Timestamp</b></TableCell>
                <TableCell><b>User</b></TableCell>
                <TableCell><b>Action</b></TableCell>
                <TableCell><b>Details</b></TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {logs.map((l) => (
                <TableRow key={l.id}>
                  <TableCell>
                    {new Date(l.timestamp).toLocaleString()}
                  </TableCell>
                  <TableCell>{l.actor?.email || "N/A"}</TableCell>
                  <TableCell>{l.action}</TableCell>
                  <TableCell>{formatDetails(l.details)}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </Container>
  );
}

