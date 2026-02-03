import React from 'react';
import { Box, Typography, Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Chip } from '@mui/material';

const Reports = () => {
  const reportsData = [
    { id: 1, name: 'Monthly Sales Report', date: '2024-01-15', status: 'Completed' },
    { id: 2, name: 'User Activity Report', date: '2024-01-10', status: 'Completed' },
    { id: 3, name: 'Financial Report', date: '2024-01-08', status: 'Pending' },
    { id: 4, name: 'Inventory Report', date: '2024-01-05', status: 'Completed' },
    { id: 5, name: 'Performance Report', date: '2024-01-01', status: 'Completed' },
  ];

  const getStatusColor = (status) => {
    return status === 'Completed' ? 'success' : 'warning';
  };

  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h4" sx={{ mb: 3, fontWeight: 700 }}>
        Reports
      </Typography>
      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow sx={{ backgroundColor: '#f5f5f5' }}>
              <TableCell><strong>Report Name</strong></TableCell>
              <TableCell><strong>Date</strong></TableCell>
              <TableCell><strong>Status</strong></TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {reportsData.map((report) => (
              <TableRow key={report.id}>
                <TableCell>{report.name}</TableCell>
                <TableCell>{report.date}</TableCell>
                <TableCell>
                  <Chip label={report.status} color={getStatusColor(report.status)} variant="outlined" />
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  );
};

export default Reports;
