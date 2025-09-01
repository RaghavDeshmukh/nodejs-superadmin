import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api/axios";

import {
  Box,
  Button,
  Card,
  CardContent,
  Grid,
  TextField,
  Select,
  MenuItem,
  InputLabel,
  FormControl,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Typography,
} from "@mui/material";

export default function Users() {
  const [users, setUsers] = useState([]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [searchInput, setSearchInput] = useState("");

  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState("");

  const [page, setPage] = useState(1);
  const [limit] = useState(10);
  const [total, setTotal] = useState(0);

  const [selectedUser, setSelectedUser] = useState(null);
  const [modalType, setModalType] = useState(null);

  const [editName, setEditName] = useState("");
  const [editEmail, setEditEmail] = useState("");
  const [editPassword, setEditPassword] = useState("");

  const [roles, setRoles] = useState([]);
  const [selectedRole, setSelectedRole] = useState("");

  useEffect(() => {
    fetchUsers();
  }, [page, search, roleFilter]);

  const fetchUsers = async () => {
    try {
      const res = await api.get("/superadmin/users", {
        params: { page, limit, search, role: roleFilter },
      });
      setUsers(res.data.data);
      setTotal(res.data.total);
    } catch (err) {
      console.error("Failed to fetch users", err);
    }
  };

  const addUser = async (e) => {
    e.preventDefault();
    
    if (!name.trim() || !email.trim() || !password.trim()) {
    alert("All fields are required!");
    return;
  }
    try {
      await api.post("/superadmin/users", { name, email, password });
      setName("");
      setEmail("");
      setPassword("");
      fetchUsers();
      alert("User created!");
    } catch {
      alert("Failed to create user");
    }
  };

  const deleteUser = async (id) => {
    if (!window.confirm("Are you sure you want to delete this user?")) return;
    try {
      await api.delete(`/superadmin/users/${id}`);
      fetchUsers();
      alert("User deleted!");
    } catch {
      alert("Failed to delete user");
    }
  };

  const openModal = async (user, type) => {
    setSelectedUser(user);
    setModalType(type);

    if (type === "edit") {
      setEditName(user.name);
      setEditEmail(user.email);
      setEditPassword("");
    }

    if (type === "assign") {
      try {
        const res = await api.get("/superadmin/roles");
        setRoles(res.data);
      } catch (err) {
        console.error("Failed to fetch roles", err);
      }
    }
  };

  const closeModal = () => {
    setSelectedUser(null);
    setModalType(null);
    setEditName("");
    setEditEmail("");
    setEditPassword("");
    setSelectedRole("");
  };

  const totalPages = Math.ceil(total / limit);

  return (
    <Box
      p={4}
      display="flex"
      flexDirection="column"
      alignItems="center"
      gap={4}
    >
      {/* Heading */}
      <Typography variant="h4" fontWeight="bold" align="center">
        Users
      </Typography>

      {/* Add User Form */}
      <Card sx={{ maxWidth: 400, width: "100%" }}>
        <CardContent>
          <Typography variant="h6" align="center" gutterBottom>
            ➕ Add New User
          </Typography>
          <form onSubmit={addUser}>
            <Grid container spacing={2}>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label="Name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  type="email"
                  label="Email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  type="password"
                  label="Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </Grid>
              <Grid item xs={12}>
                <Button
                  fullWidth
                  variant="contained"
                  color="primary"
                  type="submit"
                >
                  Add User
                </Button>
              </Grid>
            </Grid>
          </form>
        </CardContent>
      </Card>

      {/* Search & Filter */}
      <Card sx={{ maxWidth: 800, width: "100%" }}>
        <CardContent>
          <Grid container spacing={2} alignItems="center">
            <Grid item xs={12} md={5}>
              <TextField
                fullWidth
                placeholder="Search by name/email"
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
              />
            </Grid>
            <Grid item xs={12} md={5}>
              <FormControl fullWidth>
                <InputLabel>Role</InputLabel>
                <Select
                  value={roleFilter}
                  onChange={(e) => setRoleFilter(e.target.value)}
                >
                  <MenuItem value="">All Roles</MenuItem>
                  {roles.map((role) => (
                    <MenuItem key={role.id} value={role.name}>
                      {role.name}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} md={2}>
              <Button
                fullWidth
                variant="contained"
                color="primary"
                onClick={() => {
                  setSearch(searchInput);
                  setPage(1);
                  fetchUsers();
                }}
              >
                Search
              </Button>
            </Grid>
            <Grid item xs={12} md={2}>
              <Button
                fullWidth
                variant="outlined"
                color="secondary"
                onClick={() => {
                  setSearch("");
                  setSearchInput("");
                  setRoleFilter("");
                  setPage(1);
                  fetchUsers();
                }}
              >
                Reset
              </Button>
            </Grid>
          </Grid>
        </CardContent>
      </Card>

      {/* Users Table */}
      <TableContainer component={Paper} sx={{ maxWidth: 1000 }}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell align="center">
                <b>ID</b>
              </TableCell>
              <TableCell align="center">
                <b>Name</b>
              </TableCell>
              <TableCell align="center">
                <b>Email</b>
              </TableCell>
              <TableCell align="center">
                <b>Role</b>
              </TableCell>
              <TableCell align="center">
                <b>Actions</b>
              </TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {users.map((u) => (
              <TableRow key={u.id} hover>
                <TableCell align="center">{u.id}</TableCell>
                <TableCell align="center">{u.name}</TableCell>
                <TableCell align="center">{u.email}</TableCell>
                <TableCell align="center">
                  {u.userRoles && u.userRoles.length > 0
                    ? u.userRoles.map((ur) => ur.role.name).join(", ")
                    : "No role assigned"}
                </TableCell>
                <TableCell align="center">
                  <Box
                    display="flex"
                    gap={1}
                    justifyContent="center"
                    flexWrap="wrap"
                  >
                    <Button
                      component={Link}
                      to={`/dashboard/users/${u.id}`}
                      size="small"
                      variant="outlined"
                      color="secondary"
                    >
                      View
                    </Button>
                    <Button
                      size="small"
                      variant="contained"
                      color="primary"
                      onClick={() => openModal(u, "edit")}
                    >
                      Edit
                    </Button>
                    <Button
                      size="small"
                      variant="contained"
                      color="success"
                      onClick={() => openModal(u, "assign")}
                    >
                      Assign Role
                    </Button>
                    <Button
                      size="small"
                      variant="contained"
                      color="error"
                      onClick={() => deleteUser(u.id)}
                    >
                      Delete
                    </Button>
                  </Box>
                </TableCell>
              </TableRow>
            ))}
            {users.length === 0 && (
              <TableRow>
                <TableCell colSpan={5} align="center" sx={{ color: "gray" }}>
                  No users found
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>

      {/* Pagination */}
      <Box display="flex" justifyContent="center" alignItems="center" gap={3}>
        <Button
          variant="outlined"
          disabled={page === 1}
          onClick={() => setPage((p) => p - 1)}
        >
          Prev
        </Button>
        <Typography>
          Page {page} of {totalPages}
        </Typography>
        <Button
          variant="outlined"
          disabled={page === totalPages}
          onClick={() => setPage((p) => p + 1)}
        >
          Next
        </Button>
      </Box>

      {/* Modal */}
      {modalType && selectedUser && (
        <Box
          position="fixed"
          top={0}
          left={0}
          width="100%"
          height="100%"
          display="flex"
          alignItems="center"
          justifyContent="center"
          sx={{ backgroundColor: "rgba(0,0,0,0.5)" }}
        >
          <Card sx={{ p: 4, maxWidth: 400, width: "100%" }}>
            <Typography variant="h6" mb={2}>
              {modalType === "edit" && "Edit User"}
              {modalType === "assign" && `Assign Role to ${selectedUser.name}`}
            </Typography>

            {/* Assign Role Modal */}
            {modalType === "assign" && (
              <form
                onSubmit={async (e) => {
                  e.preventDefault();
                  try {
                    await api.post(`/superadmin/roles/assign-role`, {
                      roleId: selectedRole,
                      userId: selectedUser.id,
                    });
                    alert("Role assigned successfully!");
                    fetchUsers(); // refresh the users list
                    closeModal();
                  } catch (err) {
                    console.error(err);
                    alert("Failed to assign role");
                  }
                }}
              >
                <FormControl fullWidth sx={{ mb: 2 }}>
                  <InputLabel>Select Role</InputLabel>
                  <Select
                    value={selectedRole}
                    onChange={(e) => setSelectedRole(e.target.value)}
                    required
                  >
                    {roles.map((role) => (
                      <MenuItem key={role.id} value={role.id}>
                        {role.name}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>

                <Box display="flex" gap={2} justifyContent="flex-end">
                  <Button
                    onClick={closeModal}
                    variant="outlined"
                    color="secondary"
                  >
                    Cancel
                  </Button>
                  <Button type="submit" variant="contained" color="success">
                    Submit
                  </Button>
                </Box>
              </form>
            )}

            {/* Edit User Modal (optional, if you add later) */}
            {modalType === "edit" && (
              <form
                onSubmit={async (e) => {
                  e.preventDefault();
                  try {
                    await api.put(`/superadmin/users/${selectedUser.id}`, {
                      name: editName,
                      email: editEmail,
                      password: editPassword,
                    });
                    alert("User updated successfully!");
                    fetchUsers();
                    closeModal();
                  } catch (err) {
                    console.error(err);
                    alert("Failed to update user");
                  }
                }}
              >
                <TextField
                  fullWidth
                  label="Name"
                  value={editName}
                  onChange={(e) => setEditName(e.target.value)}
                  sx={{ mb: 2 }}
                />
                <TextField
                  fullWidth
                  label="Email"
                  type="email"
                  value={editEmail}
                  onChange={(e) => setEditEmail(e.target.value)}
                  sx={{ mb: 2 }}
                />
                <TextField
                  fullWidth
                  label="Password"
                  type="password"
                  value={editPassword}
                  onChange={(e) => setEditPassword(e.target.value)}
                  sx={{ mb: 2 }}
                />
                <Box display="flex" gap={2} justifyContent="flex-end">
                  <Button
                    onClick={closeModal}
                    variant="outlined"
                    color="secondary"
                  >
                    Cancel
                  </Button>
                  <Button type="submit" variant="contained" color="primary">
                    Save
                  </Button>
                </Box>
              </form>
            )}
          </Card>
        </Box>
      )}
    </Box>
  );
}
