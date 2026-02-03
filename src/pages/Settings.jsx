import React from 'react';
import { Box, Typography, Paper, Grid, Card, CardContent, Button, TextField } from '@mui/material';

const Settings = () => {
  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h4" sx={{ mb: 3, fontWeight: 700 }}>
        Settings
      </Typography>

      <Grid container spacing={3}>
        <Grid item xs={12} md={6}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6" sx={{ mb: 2, fontWeight: 600 }}>
              Account Settings
            </Typography>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
              <TextField label="Email" defaultValue="user@example.com" fullWidth />
              <TextField label="Username" defaultValue="johndoe" fullWidth />
              <TextField label="Phone" defaultValue="+1234567890" fullWidth />
              <Button variant="contained">Save Changes</Button>
            </Box>
          </Paper>
        </Grid>

        <Grid item xs={12} md={6}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6" sx={{ mb: 2, fontWeight: 600 }}>
              Privacy Settings
            </Typography>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Typography>Public Profile</Typography>
                <Button variant="outlined" size="small">Disable</Button>
              </Box>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Typography>Email Notifications</Typography>
                <Button variant="outlined" size="small">Enable</Button>
              </Box>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Typography>Two-Factor Authentication</Typography>
                <Button variant="outlined" size="small">Enable</Button>
              </Box>
            </Box>
          </Paper>
        </Grid>

        <Grid item xs={12}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6" sx={{ mb: 2, fontWeight: 600 }}>
              Danger Zone
            </Typography>
            <Button variant="contained" color="error">Delete Account</Button>
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
};

export default Settings;
