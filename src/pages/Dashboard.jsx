import { Grid, Box, Paper, Typography } from '@mui/material';
import {
  People as PeopleIcon,
  ShoppingCart as ShoppingCartIcon,
  AttachMoney as AttachMoneyIcon,
  TrendingUp as TrendingUpIcon,
} from '@mui/icons-material';
import StatCard from '../components/StatCard';
import DataTable from '../components/DataTable';
import { useTheme } from '@mui/material/styles';

export default function Dashboard() {
  const theme = useTheme();

  const stats = [
    {
      title: 'Total Users',
      value: '2,543',
      icon: <PeopleIcon sx={{ fontSize: 28 }} />,
      trend: 'up',
      trendValue: '+12.5%',
      color: theme.palette.primary.main,
    },
    {
      title: 'Total Orders',
      value: '1,834',
      icon: <ShoppingCartIcon sx={{ fontSize: 28 }} />,
      trend: 'up',
      trendValue: '+8.2%',
      color: theme.palette.success.main,
    },
    {
      title: 'Revenue',
      value: '$48,392',
      icon: <AttachMoneyIcon sx={{ fontSize: 28 }} />,
      trend: 'up',
      trendValue: '+18.7%',
      color: theme.palette.warning.main,
    },
    {
      title: 'Growth',
      value: '+24.5%',
      icon: <TrendingUpIcon sx={{ fontSize: 28 }} />,
      trend: 'up',
      trendValue: '+3.2%',
      color: theme.palette.info.main,
    },
  ];

  return (
    <Box>
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" sx={{ fontWeight: 700, mb: 1 }}>
          Dashboard Overview
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Welcome back! Here's what's happening with your store today.
        </Typography>
      </Box>

      {/* Stats Grid */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        {stats.map((stat, index) => (
          <Grid item xs={12} sm={6} md={3} key={index}>
            <StatCard {...stat} />
          </Grid>
        ))}
      </Grid>

      {/* Charts Section */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} md={8}>
          <Paper sx={{ p: 3, height: '400px' }}>
            <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
              Sales Analytics
            </Typography>
            <Box
              sx={{
                height: 'calc(100% - 40px)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                bgcolor: 'grey.50',
                borderRadius: 2,
              }}
            >
              <Typography color="text.secondary">
                Chart visualization would go here
                <br />
                (Can be implemented with Recharts or Chart.js)
              </Typography>
            </Box>
          </Paper>
        </Grid>

        <Grid item xs={12} md={4}>
          <Paper sx={{ p: 3, height: '400px' }}>
            <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
              Recent Activity
            </Typography>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
              {[
                { text: 'New order placed', time: '2 minutes ago' },
                { text: 'User registered', time: '15 minutes ago' },
                { text: 'Payment received', time: '1 hour ago' },
                { text: 'Product review added', time: '2 hours ago' },
                { text: 'Order shipped', time: '3 hours ago' },
              ].map((activity, index) => (
                <Box
                  key={index}
                  sx={{
                    p: 2,
                    bgcolor: 'grey.50',
                    borderRadius: 2,
                    borderLeft: 3,
                    borderColor: 'primary.main',
                  }}
                >
                  <Typography variant="body2" sx={{ fontWeight: 500 }}>
                    {activity.text}
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    {activity.time}
                  </Typography>
                </Box>
              ))}
            </Box>
          </Paper>
        </Grid>
      </Grid>

      {/* Data Table */}
      <DataTable />
    </Box>
  );
}