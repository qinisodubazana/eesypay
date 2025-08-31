import React, { useState, useEffect } from 'react';
import {
  Box,
  Grid,
  Card,
  CardContent,
  Typography,
  Paper,
  Chip,
  IconButton,
  Tooltip,
  Alert,
  Skeleton,
} from '@mui/material';
import {
  TrendingUp,
  TrendingDown,
  Business,
  People,
  AttachMoney,
  Security,
  Notifications,
  Refresh,
  Warning,
  CheckCircle,
  Error,
} from '@mui/icons-material';
import { Line, Bar, Doughnut } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip as ChartTooltip,
  Legend,
} from 'chart.js';
import { useQuery } from '@tanstack/react-query';
import { format } from 'date-fns';
import { adminApi } from '../../services/api';
import { useSocket } from '../../contexts/SocketContext';
import MetricCard from '../../components/Dashboard/MetricCard';
import RecentActivity from '../../components/Dashboard/RecentActivity';
import SystemAlerts from '../../components/Dashboard/SystemAlerts';
import QuickActions from '../../components/Dashboard/QuickActions';

// Register Chart.js components
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  ChartTooltip,
  Legend
);

interface DashboardData {
  metrics: {
    totalCompanies: number;
    totalUsers: number;
    totalRevenue: number;
    activeLicenses: number;
    pendingIssues: number;
  };
  systemHealth: {
    database: string;
    redis: string;
    api: string;
    overall: string;
  };
  recentActivity: any[];
  alerts: any[];
}

const Dashboard: React.FC = () => {
  const [lastUpdated, setLastUpdated] = useState<Date>(new Date());
  const { socket } = useSocket();

  // Fetch dashboard data
  const {
    data: dashboardData,
    isLoading,
    error,
    refetch,
  } = useQuery<DashboardData>({
    queryKey: ['dashboard'],
    queryFn: () => adminApi.getDashboard(),
    refetchInterval: 30000, // Refetch every 30 seconds
  });

  // Real-time updates
  useEffect(() => {
    if (socket) {
      socket.on('dashboard-update', (data) => {
        console.log('Dashboard update received:', data);
        refetch();
        setLastUpdated(new Date());
      });

      socket.on('system-alert', (alert) => {
        console.log('System alert received:', alert);
        refetch();
      });

      return () => {
        socket.off('dashboard-update');
        socket.off('system-alert');
      };
    }
  }, [socket, refetch]);

  const handleRefresh = () => {
    refetch();
    setLastUpdated(new Date());
  };

  if (error) {
    return (
      <Box p={3}>
        <Alert severity="error">
          Failed to load dashboard data. Please try again.
        </Alert>
      </Box>
    );
  }

  const getHealthColor = (status: string) => {
    switch (status) {
      case 'healthy':
        return 'success';
      case 'degraded':
        return 'warning';
      case 'unhealthy':
        return 'error';
      default:
        return 'default';
    }
  };

  const getHealthIcon = (status: string) => {
    switch (status) {
      case 'healthy':
        return <CheckCircle />;
      case 'degraded':
        return <Warning />;
      case 'unhealthy':
        return <Error />;
      default:
        return <Error />;
    }
  };

  // Chart data
  const revenueData = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
    datasets: [
      {
        label: 'Revenue',
        data: [12000, 19000, 15000, 25000, 22000, 30000],
        borderColor: 'rgb(75, 192, 192)',
        backgroundColor: 'rgba(75, 192, 192, 0.2)',
        tension: 0.1,
      },
    ],
  };

  const licenseData = {
    labels: ['Starter', 'Professional', 'Enterprise'],
    datasets: [
      {
        data: [45, 30, 25],
        backgroundColor: [
          'rgba(255, 99, 132, 0.8)',
          'rgba(54, 162, 235, 0.8)',
          'rgba(255, 205, 86, 0.8)',
        ],
        borderColor: [
          'rgba(255, 99, 132, 1)',
          'rgba(54, 162, 235, 1)',
          'rgba(255, 205, 86, 1)',
        ],
        borderWidth: 1,
      },
    ],
  };

  const userGrowthData = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
    datasets: [
      {
        label: 'New Users',
        data: [65, 59, 80, 81, 56, 55],
        backgroundColor: 'rgba(54, 162, 235, 0.5)',
        borderColor: 'rgba(54, 162, 235, 1)',
        borderWidth: 1,
      },
    ],
  };

  return (
    <Box p={3}>
      {/* Header */}
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
        <Typography variant="h4" component="h1">
          Admin Dashboard
        </Typography>
        <Box display="flex" alignItems="center" gap={2}>
          <Typography variant="body2" color="text.secondary">
            Last updated: {format(lastUpdated, 'HH:mm:ss')}
          </Typography>
          <Tooltip title="Refresh">
            <IconButton onClick={handleRefresh} disabled={isLoading}>
              <Refresh />
            </IconButton>
          </Tooltip>
        </Box>
      </Box>

      {/* System Health Status */}
      {dashboardData?.systemHealth && (
        <Box mb={3}>
          <Paper sx={{ p: 2 }}>
            <Typography variant="h6" gutterBottom>
              System Health
            </Typography>
            <Grid container spacing={2}>
              {Object.entries(dashboardData.systemHealth).map(([service, status]) => (
                <Grid item xs={6} sm={3} key={service}>
                  <Chip
                    icon={getHealthIcon(status)}
                    label={`${service}: ${status}`}
                    color={getHealthColor(status) as any}
                    variant="outlined"
                    sx={{ width: '100%' }}
                  />
                </Grid>
              ))}
            </Grid>
          </Paper>
        </Box>
      )}

      {/* Key Metrics */}
      <Grid container spacing={3} mb={3}>
        <Grid item xs={12} sm={6} md={3}>
          <MetricCard
            title="Total Companies"
            value={dashboardData?.metrics.totalCompanies || 0}
            icon={<Business />}
            color="primary"
            loading={isLoading}
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <MetricCard
            title="Total Users"
            value={dashboardData?.metrics.totalUsers || 0}
            icon={<People />}
            color="secondary"
            loading={isLoading}
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <MetricCard
            title="Total Revenue"
            value={`$${(dashboardData?.metrics.totalRevenue || 0).toLocaleString()}`}
            icon={<AttachMoney />}
            color="success"
            loading={isLoading}
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <MetricCard
            title="Active Licenses"
            value={dashboardData?.metrics.activeLicenses || 0}
            icon={<Security />}
            color="info"
            loading={isLoading}
          />
        </Grid>
      </Grid>

      {/* Charts and Analytics */}
      <Grid container spacing={3} mb={3}>
        {/* Revenue Trend */}
        <Grid item xs={12} lg={8}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Revenue Trend
              </Typography>
              <Box height={300}>
                <Line
                  data={revenueData}
                  options={{
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                      legend: {
                        position: 'top' as const,
                      },
                    },
                    scales: {
                      y: {
                        beginAtZero: true,
                      },
                    },
                  }}
                />
              </Box>
            </CardContent>
          </Card>
        </Grid>

        {/* License Distribution */}
        <Grid item xs={12} lg={4}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                License Distribution
              </Typography>
              <Box height={300}>
                <Doughnut
                  data={licenseData}
                  options={{
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                      legend: {
                        position: 'bottom' as const,
                      },
                    },
                  }}
                />
              </Box>
            </CardContent>
          </Card>
        </Grid>

        {/* User Growth */}
        <Grid item xs={12}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                User Growth
              </Typography>
              <Box height={300}>
                <Bar
                  data={userGrowthData}
                  options={{
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                      legend: {
                        position: 'top' as const,
                      },
                    },
                    scales: {
                      y: {
                        beginAtZero: true,
                      },
                    },
                  }}
                />
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Bottom Section */}
      <Grid container spacing={3}>
        {/* Recent Activity */}
        <Grid item xs={12} lg={8}>
          <RecentActivity
            activities={dashboardData?.recentActivity || []}
            loading={isLoading}
          />
        </Grid>

        {/* Quick Actions and Alerts */}
        <Grid item xs={12} lg={4}>
          <Box display="flex" flexDirection="column" gap={3}>
            <QuickActions />
            <SystemAlerts
              alerts={dashboardData?.alerts || []}
              loading={isLoading}
            />
          </Box>
        </Grid>
      </Grid>
    </Box>
  );
};

export default Dashboard;


