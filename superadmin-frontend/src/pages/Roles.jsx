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

export default function Roles() {
  const [roles, setRoles] = useState([]);
  const [roleName, setRoleName] = useState("");
  const [userId, setUserId] = useState("");
  const [roleId, setRoleId] = useState("");

  useEffect(() => {
    fetchRoles();
  }, []);

  const fetchRoles = async () => {
    try {
      const res = await api.get("/superadmin/roles");
      setRoles(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const addRole = async (e) => {
    e.preventDefault();
    if (!roleName.trim()) {
    alert("All fields are required!");
    return;
  }
    try {
      await api.post("/superadmin/roles", { name: roleName });
      setRoleName("");
      fetchRoles();
      alert("Role created!");
    } catch {
      alert("Failed to create role");
    }
  };

  const deleteRole = async (id) => {
    if (!window.confirm("Are you sure you want to delete this role?")) return;
    try {
      await api.delete(`/superadmin/roles/${id}`);
      fetchRoles();
      alert("Role deleted!");
    } catch (err) {
      alert(err.response?.data?.error || "Failed to delete role");
    }
  };

  const assignRole = async (e) => {
    e.preventDefault();
    try {
      await api.post("/superadmin/roles/assign-role", { userId, roleId });
      setUserId("");
      setRoleId("");
      alert("Role assigned!");
    } catch {
      alert("Failed to assign role");
    }
  };

  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      <Typography variant="h4" fontWeight="bold" gutterBottom>
        Roles
      </Typography>

      {/* Role Creation Form */}
      <Card sx={{ mb: 4 }}>
        <CardContent>
          <Typography variant="h6" gutterBottom>
            Add Role
          </Typography>
          <Box
            component="form"
            onSubmit={addRole}
            sx={{ display: "flex", flexDirection: "column", gap: 2 }}
          >
            <TextField
              label="Role Name"
              variant="outlined"
              fullWidth
              value={roleName}
              onChange={(e) => setRoleName(e.target.value)}
              error={!roleName.trim()} // highlights red if empty
              helperText={!roleName.trim() ? "Role name is required" : ""}
            />
            <Button type="submit" variant="contained" color="success">
              Add Role
            </Button>
          </Box>
        </CardContent>
      </Card>

      {/* Roles Table */}
      <Card sx={{ mb: 4 }}>
        <CardContent>
          <Typography variant="h6" gutterBottom>
            Existing Roles
          </Typography>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>
                  <b>ID</b>
                </TableCell>
                <TableCell>
                  <b>Name</b>
                </TableCell>
                <TableCell>
                  <b>Actions</b>
                </TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {roles.map((r) => (
                <TableRow key={r.id}>
                  <TableCell>{r.id}</TableCell>
                  <TableCell>{r.name}</TableCell>
                  <TableCell>
                    <Button
                      onClick={() => deleteRole(r.id)}
                      variant="contained"
                      color="error"
                      size="small"
                    >
                      Delete
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Assign Role Form */}
      <Card>
        <CardContent>
          <Typography variant="h6" gutterBottom>
            Assign Role
          </Typography>
          <Box
            component="form"
            onSubmit={assignRole}
            sx={{ display: "flex", flexDirection: "column", gap: 2 }}
          >
            <TextField
              type="number"
              label="User ID"
              variant="outlined"
              fullWidth
              value={userId}
              onChange={(e) => setUserId(e.target.value)}
            />
            <TextField
              type="number"
              label="Role ID"
              variant="outlined"
              fullWidth
              value={roleId}
              onChange={(e) => setRoleId(e.target.value)}
            />
            <Button type="submit" variant="contained" color="primary">
              Assign
            </Button>
          </Box>
        </CardContent>
      </Card>
    </Container>
  );
}
