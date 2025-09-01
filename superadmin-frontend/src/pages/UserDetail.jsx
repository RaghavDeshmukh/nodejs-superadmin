import { useEffect, useState } from "react";
import { useParams, Link as RouterLink } from "react-router-dom";
import api from "../api/axios";
import {
  Container,
  Typography,
  Card,
  CardContent,
  Button,
  List,
  ListItem,
  ListItemText,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  Box,
  CircularProgress,
} from "@mui/material";

export default function UserDetail() {
  const { id } = useParams();
  const [user, setUser] = useState(null);

  useEffect(() => {
    fetchUser();
  }, [id]);

  const fetchUser = async () => {
    try {
      const res = await api.get(`/superadmin/users/${id}`);
      setUser(res.data);
    } catch (err) {
      console.error("Failed to fetch user", err);
    }
  };

  if (!user) {
    return (
      <Box
        display="flex"
        justifyContent="center"
        alignItems="center"
        minHeight="60vh"
      >
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      {/* Back button */}
      <Button
        component={RouterLink}
        to="/dashboard/users"
        variant="outlined"
        sx={{ mb: 3 }}
      >
        ← Back to Users
      </Button>

      {/* Title */}
      <Typography variant="h4" fontWeight="bold" gutterBottom>
        User Detail
      </Typography>

      {/* Profile */}
      <Card sx={{ mb: 3 }}>
        <CardContent>
          <Typography variant="h6" gutterBottom>
            Profile
          </Typography>
          <Typography>
            <b>ID:</b> {user.id}
          </Typography>
          <Typography>
            <b>Name:</b> {user.name}
          </Typography>
          <Typography>
            <b>Email:</b> {user.email}
          </Typography>
          <Typography>
            <b>Default Role:</b> {user.role}
          </Typography>
          <Typography>
            <b>Created At:</b> {new Date(user.createdAt).toLocaleString()}
          </Typography>
          <Typography>
            <b>Last Login:</b>{" "}
            {user.lastLogin
              ? new Date(user.lastLogin).toLocaleString()
              : "Never"}
          </Typography>
        </CardContent>
      </Card>

      {/* Assigned Roles */}
      <Card sx={{ mb: 3 }}>
        <CardContent>
          <Typography variant="h6" gutterBottom>
            Assigned Roles
          </Typography>
          {user.userRoles.length > 0 ? (
            <List>
              {user.userRoles.map((ur) => (
                <ListItem key={ur.id} disablePadding>
                  <ListItemText primary={ur.role.name} />
                </ListItem>
              ))}
            </List>
          ) : (
            <Typography color="text.secondary">No roles assigned</Typography>
          )}
        </CardContent>
      </Card>

      {/* Activity Summary */}
      <Card>
        <CardContent>
          <Typography variant="h6" gutterBottom>
            Recent Activity
          </Typography>
          {user.auditLogs.length > 0 ? (
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>Action</TableCell>
                  <TableCell>Target</TableCell>
                  <TableCell>Date</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {user.auditLogs.map((log) => (
                  <TableRow key={log.id}>
                    <TableCell>{log.action}</TableCell>
                    <TableCell>
                      {log.targetType} #{log.targetId}
                    </TableCell>
                    <TableCell>
                      {log.createdAt
                        ? new Date(
                            typeof log.createdAt === "number" &&
                            log.createdAt.toString().length === 10
                              ? log.createdAt * 1000 // convert seconds → ms
                              : log.createdAt
                          ).toLocaleString()
                        : "N/A"}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          ) : (
            <Typography color="text.secondary">No recent activity</Typography>
          )}
        </CardContent>
      </Card>
    </Container>
  );
}
