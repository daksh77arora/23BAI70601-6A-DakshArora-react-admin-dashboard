import React from 'react';
import { Box, Typography, Paper, Grid, Card, CardContent, Avatar, Button, Divider } from '@mui/material';
import { AccountCircle, Email, Phone, LocationOn } from '@mui/icons-material';

const Profile = () => {
  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h4" sx={{ mb: 3, fontWeight: 700 }}>
        Profile
      </Typography>

      <Grid container spacing={3}>
        <Grid item xs={12} md={4}>
          <Paper sx={{ p: 3, textAlign: 'center' }}>
            <Avatar sx={{ width: 120, height: 120, mx: 'auto', mb: 2, bgcolor: 'primary.main' }}>
              <AccountCircle sx={{ fontSize: 80 }} />
            </Avatar>
            <Typography variant="h6" sx={{ fontWeight: 600 }}>
              John Doe
            </Typography>
            <Typography color="textSecondary" sx={{ mb: 2 }}>
              Administrator
            </Typography>
            <Button variant="contained" fullWidth sx={{ mb: 1 }}>
              Edit Profile
            </Button>
            <Button variant="outlined" fullWidth>
              Change Password
            </Button>
          </Paper>
        </Grid>

        <Grid item xs={12} md={8}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
              Personal Information
            </Typography>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                <Email sx={{ color: 'primary.main' }} />
                <Box>
                  <Typography variant="body2" color="textSecondary">Email</Typography>
                  <Typography>john.doe@example.com</Typography>
                </Box>
              </Box>
              <Divider />
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                <Phone sx={{ color: 'primary.main' }} />
                <Box>
                  <Typography variant="body2" color="textSecondary">Phone</Typography>
                  <Typography>+1 (555) 123-4567</Typography>
                </Box>
              </Box>
              <Divider />
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                <LocationOn sx={{ color: 'primary.main' }} />
                <Box>
                  <Typography variant="body2" color="textSecondary">Location</Typography>
                  <Typography>New York, USA</Typography>
                </Box>
              </Box>
            </Box>

            <Divider sx={{ my: 3 }} />

            <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
              Account Details
            </Typography>
            <Grid container spacing={2}>
              <Grid item xs={12} sm={6}>
                <Box>
                  <Typography variant="body2" color="textSecondary">Member Since</Typography>
                  <Typography>January 15, 2023</Typography>
                </Box>
              </Grid>
              <Grid item xs={12} sm={6}>
                <Box>
                  <Typography variant="body2" color="textSecondary">Last Updated</Typography>
                  <Typography>February 1, 2024</Typography>
                </Box>
              </Grid>
            </Grid>
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
};

export default Profile;
