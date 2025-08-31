import React, { useState } from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  Button,
  Chip,
  IconButton,
  Tooltip,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Alert,
  Snackbar,
} from '@mui/material';
import {
  Add,
  Edit,
  Delete,
  Visibility,
  FilterList,
  Refresh,
  Download,
} from '@mui/icons-material';
import { DataGrid, GridColDef, GridValueGetterParams } from '@mui/x-data-grid';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { format } from 'date-fns';
import { adminApi } from '../../services/api';
import LicenseForm from '../../components/Licenses/LicenseForm';
import ConfirmDialog from '../../components/Common/ConfirmDialog';
import LoadingSpinner from '../../components/Common/LoadingSpinner';

interface License {
  id: string;
  companyId: string;
  companyName: string;
  planType: 'starter' | 'professional' | 'enterprise' | 'custom';
  maxEmployees: number;
  status: 'active' | 'suspended' | 'expired' | 'trial';
  startDate: string;
  endDate: string;
  monthlyPrice: number;
  currency: string;
  autoRenew: boolean;
  createdAt: string;
}

const Licenses: React.FC = () => {
  const [selectedLicense, setSelectedLicense] = useState<License | null>(null);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [isViewDialogOpen, setIsViewDialogOpen] = useState(false);
  const [filters, setFilters] = useState({
    planType: '',
    status: '',
    search: '',
  });
  const [snackbar, setSnackbar] = useState({
    open: false,
    message: '',
    severity: 'success' as 'success' | 'error' | 'warning' | 'info',
  });

  const queryClient = useQueryClient();

  // Fetch licenses
  const {
    data: licensesData,
    isLoading,
    error,
    refetch,
  } = useQuery({
    queryKey: ['licenses', filters],
    queryFn: () => adminApi.getLicenses(filters),
  });

  // Delete license mutation
  const deleteMutation = useMutation({
    mutationFn: (licenseId: string) => adminApi.deleteLicense(licenseId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['licenses'] });
      setSnackbar({
        open: true,
        message: 'License deleted successfully',
        severity: 'success',
      });
      setIsDeleteDialogOpen(false);
    },
    onError: (error) => {
      setSnackbar({
        open: true,
        message: 'Failed to delete license',
        severity: 'error',
      });
    },
  });

  const handleDelete = (license: License) => {
    setSelectedLicense(license);
    setIsDeleteDialogOpen(true);
  };

  const confirmDelete = () => {
    if (selectedLicense) {
      deleteMutation.mutate(selectedLicense.id);
    }
  };

  const handleView = (license: License) => {
    setSelectedLicense(license);
    setIsViewDialogOpen(true);
  };

  const handleEdit = (license: License) => {
    setSelectedLicense(license);
    setIsFormOpen(true);
  };

  const handleCreate = () => {
    setSelectedLicense(null);
    setIsFormOpen(true);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active':
        return 'success';
      case 'trial':
        return 'info';
      case 'suspended':
        return 'warning';
      case 'expired':
        return 'error';
      default:
        return 'default';
    }
  };

  const getPlanTypeColor = (planType: string) => {
    switch (planType) {
      case 'enterprise':
        return 'error';
      case 'professional':
        return 'warning';
      case 'starter':
        return 'info';
      default:
        return 'default';
    }
  };

  const columns: GridColDef[] = [
    {
      field: 'companyName',
      headerName: 'Company',
      flex: 1,
      minWidth: 200,
    },
    {
      field: 'planType',
      headerName: 'Plan',
      width: 150,
      renderCell: (params) => (
        <Chip
          label={params.value}
          color={getPlanTypeColor(params.value) as any}
          size="small"
        />
      ),
    },
    {
      field: 'maxEmployees',
      headerName: 'Max Employees',
      width: 150,
      renderCell: (params) => (
        <Typography variant="body2">
          {params.value === -1 ? 'Unlimited' : params.value}
        </Typography>
      ),
    },
    {
      field: 'status',
      headerName: 'Status',
      width: 120,
      renderCell: (params) => (
        <Chip
          label={params.value}
          color={getStatusColor(params.value) as any}
          size="small"
        />
      ),
    },
    {
      field: 'monthlyPrice',
      headerName: 'Monthly Price',
      width: 150,
      renderCell: (params) => (
        <Typography variant="body2">
          ${params.value} {params.row.currency}
        </Typography>
      ),
    },
    {
      field: 'endDate',
      headerName: 'Expires',
      width: 150,
      renderCell: (params) => (
        <Typography variant="body2">
          {format(new Date(params.value), 'MMM dd, yyyy')}
        </Typography>
      ),
    },
    {
      field: 'autoRenew',
      headerName: 'Auto Renew',
      width: 120,
      renderCell: (params) => (
        <Chip
          label={params.value ? 'Yes' : 'No'}
          color={params.value ? 'success' : 'default'}
          size="small"
        />
      ),
    },
    {
      field: 'actions',
      headerName: 'Actions',
      width: 150,
      sortable: false,
      renderCell: (params) => (
        <Box>
          <Tooltip title="View Details">
            <IconButton
              size="small"
              onClick={() => handleView(params.row)}
            >
              <Visibility />
            </IconButton>
          </Tooltip>
          <Tooltip title="Edit License">
            <IconButton
              size="small"
              onClick={() => handleEdit(params.row)}
            >
              <Edit />
            </IconButton>
          </Tooltip>
          <Tooltip title="Delete License">
            <IconButton
              size="small"
              color="error"
              onClick={() => handleDelete(params.row)}
            >
              <Delete />
            </IconButton>
          </Tooltip>
        </Box>
      ),
    },
  ];

  const filteredLicenses = licensesData?.licenses || [];

  return (
    <Box p={3}>
      {/* Header */}
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
        <Typography variant="h4" component="h1">
          License Management
        </Typography>
        <Box display="flex" gap={2}>
          <Button
            variant="outlined"
            startIcon={<Download />}
            onClick={() => {/* Export functionality */}}
          >
            Export
          </Button>
          <Button
            variant="contained"
            startIcon={<Add />}
            onClick={handleCreate}
          >
            Create License
          </Button>
        </Box>
      </Box>

      {/* Filters */}
      <Card sx={{ mb: 3 }}>
        <CardContent>
          <Typography variant="h6" gutterBottom>
            Filters
          </Typography>
          <Box display="flex" gap={2} flexWrap="wrap">
            <TextField
              label="Search Companies"
              size="small"
              value={filters.search}
              onChange={(e) => setFilters({ ...filters, search: e.target.value })}
              sx={{ minWidth: 200 }}
            />
            <FormControl size="small" sx={{ minWidth: 150 }}>
              <InputLabel>Plan Type</InputLabel>
              <Select
                value={filters.planType}
                label="Plan Type"
                onChange={(e) => setFilters({ ...filters, planType: e.target.value })}
              >
                <MenuItem value="">All Plans</MenuItem>
                <MenuItem value="starter">Starter</MenuItem>
                <MenuItem value="professional">Professional</MenuItem>
                <MenuItem value="enterprise">Enterprise</MenuItem>
                <MenuItem value="custom">Custom</MenuItem>
              </Select>
            </FormControl>
            <FormControl size="small" sx={{ minWidth: 150 }}>
              <InputLabel>Status</InputLabel>
              <Select
                value={filters.status}
                label="Status"
                onChange={(e) => setFilters({ ...filters, status: e.target.value })}
              >
                <MenuItem value="">All Status</MenuItem>
                <MenuItem value="active">Active</MenuItem>
                <MenuItem value="trial">Trial</MenuItem>
                <MenuItem value="suspended">Suspended</MenuItem>
                <MenuItem value="expired">Expired</MenuItem>
              </Select>
            </FormControl>
            <Button
              variant="outlined"
              startIcon={<Refresh />}
              onClick={() => refetch()}
            >
              Refresh
            </Button>
          </Box>
        </CardContent>
      </Card>

      {/* Data Grid */}
      <Card>
        <CardContent>
          <Box height={600}>
            <DataGrid
              rows={filteredLicenses}
              columns={columns}
              pageSize={10}
              rowsPerPageOptions={[10, 25, 50]}
              disableSelectionOnClick
              loading={isLoading}
              getRowId={(row) => row.id}
              sx={{
                '& .MuiDataGrid-cell:focus': {
                  outline: 'none',
                },
              }}
            />
          </Box>
        </CardContent>
      </Card>

      {/* License Form Dialog */}
      <Dialog
        open={isFormOpen}
        onClose={() => setIsFormOpen(false)}
        maxWidth="md"
        fullWidth
      >
        <DialogTitle>
          {selectedLicense ? 'Edit License' : 'Create New License'}
        </DialogTitle>
        <DialogContent>
          <LicenseForm
            license={selectedLicense}
            onSuccess={() => {
              setIsFormOpen(false);
              queryClient.invalidateQueries({ queryKey: ['licenses'] });
              setSnackbar({
                open: true,
                message: selectedLicense ? 'License updated successfully' : 'License created successfully',
                severity: 'success',
              });
            }}
            onCancel={() => setIsFormOpen(false)}
          />
        </DialogContent>
      </Dialog>

      {/* License Details Dialog */}
      <Dialog
        open={isViewDialogOpen}
        onClose={() => setIsViewDialogOpen(false)}
        maxWidth="md"
        fullWidth
      >
        <DialogTitle>License Details</DialogTitle>
        <DialogContent>
          {selectedLicense && (
            <Box>
              <Typography variant="h6" gutterBottom>
                {selectedLicense.companyName}
              </Typography>
              <Box display="grid" gridTemplateColumns="1fr 1fr" gap={2}>
                <Box>
                  <Typography variant="subtitle2" color="text.secondary">
                    Plan Type
                  </Typography>
                  <Chip
                    label={selectedLicense.planType}
                    color={getPlanTypeColor(selectedLicense.planType) as any}
                  />
                </Box>
                <Box>
                  <Typography variant="subtitle2" color="text.secondary">
                    Status
                  </Typography>
                  <Chip
                    label={selectedLicense.status}
                    color={getStatusColor(selectedLicense.status) as any}
                  />
                </Box>
                <Box>
                  <Typography variant="subtitle2" color="text.secondary">
                    Max Employees
                  </Typography>
                  <Typography variant="body1">
                    {selectedLicense.maxEmployees === -1 ? 'Unlimited' : selectedLicense.maxEmployees}
                  </Typography>
                </Box>
                <Box>
                  <Typography variant="subtitle2" color="text.secondary">
                    Monthly Price
                  </Typography>
                  <Typography variant="body1">
                    ${selectedLicense.monthlyPrice} {selectedLicense.currency}
                  </Typography>
                </Box>
                <Box>
                  <Typography variant="subtitle2" color="text.secondary">
                    Start Date
                  </Typography>
                  <Typography variant="body1">
                    {format(new Date(selectedLicense.startDate), 'MMM dd, yyyy')}
                  </Typography>
                </Box>
                <Box>
                  <Typography variant="subtitle2" color="text.secondary">
                    End Date
                  </Typography>
                  <Typography variant="body1">
                    {format(new Date(selectedLicense.endDate), 'MMM dd, yyyy')}
                  </Typography>
                </Box>
                <Box>
                  <Typography variant="subtitle2" color="text.secondary">
                    Auto Renew
                  </Typography>
                  <Chip
                    label={selectedLicense.autoRenew ? 'Yes' : 'No'}
                    color={selectedLicense.autoRenew ? 'success' : 'default'}
                    size="small"
                  />
                </Box>
                <Box>
                  <Typography variant="subtitle2" color="text.secondary">
                    Created
                  </Typography>
                  <Typography variant="body1">
                    {format(new Date(selectedLicense.createdAt), 'MMM dd, yyyy HH:mm')}
                  </Typography>
                </Box>
              </Box>
            </Box>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setIsViewDialogOpen(false)}>Close</Button>
          {selectedLicense && (
            <Button
              variant="contained"
              onClick={() => {
                setIsViewDialogOpen(false);
                handleEdit(selectedLicense);
              }}
            >
              Edit
            </Button>
          )}
        </DialogActions>
      </Dialog>

      {/* Delete Confirmation Dialog */}
      <ConfirmDialog
        open={isDeleteDialogOpen}
        title="Delete License"
        message={`Are you sure you want to delete the license for ${selectedLicense?.companyName}? This action cannot be undone.`}
        onConfirm={confirmDelete}
        onCancel={() => setIsDeleteDialogOpen(false)}
        loading={deleteMutation.isLoading}
      />

      {/* Snackbar */}
      <Snackbar
        open={snackbar.open}
        autoHideDuration={6000}
        onClose={() => setSnackbar({ ...snackbar, open: false })}
      >
        <Alert
          onClose={() => setSnackbar({ ...snackbar, open: false })}
          severity={snackbar.severity}
          sx={{ width: '100%' }}
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Box>
  );
};

export default Licenses;


