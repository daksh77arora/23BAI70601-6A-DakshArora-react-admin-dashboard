import React from 'react';
import { Box, Typography, Paper, Grid } from '@mui/material';
import DataTable from '../components/DataTable';

const Users = () => {
  const userData = [
    { id: 1, name: 'John Doe', email: 'john@example.com', role: 'Admin' },
    { id: 2, name: 'Jane Smith', email: 'jane@example.com', role: 'User' },
    { id: 3, name: 'Bob Wilson', email: 'bob@example.com', role: 'User' },
    { id: 4, name: 'Alice Brown', email: 'alice@example.com', role: 'Manager' },
  ];

  const columns = ['id', 'name', 'email', 'role'];

  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h4" sx={{ mb: 3, fontWeight: 700 }}>
        Users Management
      </Typography>
      <Paper sx={{ p: 2 }}>
        <DataTable data={userData} columns={columns} />
      </Paper>
    </Box>
  );
};

export default Users;
