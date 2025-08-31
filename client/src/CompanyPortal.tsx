import React, { useState } from 'react';

function CompanyPortal() {
  const [activeTab, setActiveTab] = useState('dashboard');

  const renderDashboard = () => (
    <div style={{ padding: '20px' }}>
      <h2 style={{ color: '#1976d2', marginBottom: '20px' }}>🏢 Company Dashboard</h2>
      
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '20px', marginBottom: '30px' }}>
        <div style={{ border: '1px solid #ddd', borderRadius: '8px', padding: '20px', backgroundColor: '#f9f9f9' }}>
          <h3 style={{ color: '#1976d2', margin: '0 0 10px 0' }}>👥 Employees</h3>
          <h2 style={{ margin: '0', fontSize: '2em' }}>47</h2>
          <p style={{ margin: '5px 0', color: '#666' }}>Active Staff</p>
        </div>
        
        <div style={{ border: '1px solid #ddd', borderRadius: '8px', padding: '20px', backgroundColor: '#f9f9f9' }}>
          <h3 style={{ color: '#1976d2', margin: '0 0 10px 0' }}>💰 Payroll</h3>
          <h2 style={{ margin: '0', fontSize: '2em' }}>$125,000</h2>
          <p style={{ margin: '5px 0', color: '#666' }}>This Month</p>
        </div>
        
        <div style={{ border: '1px solid #ddd', borderRadius: '8px', padding: '20px', backgroundColor: '#f9f9f9' }}>
          <h3 style={{ color: '#1976d2', margin: '0 0 10px 0' }}>📅 Leave Requests</h3>
          <h2 style={{ margin: '0', fontSize: '2em' }}>8</h2>
          <p style={{ margin: '5px 0', color: '#666' }}>Pending Approval</p>
        </div>
        
        <div style={{ border: '1px solid #ddd', borderRadius: '8px', padding: '20px', backgroundColor: '#f9f9f9' }}>
          <h3 style={{ color: '#1976d2', margin: '0 0 10px 0' }}>📊 Performance</h3>
          <h2 style={{ margin: '0', fontSize: '2em' }}>92%</h2>
          <p style={{ margin: '5px 0', color: '#666' }}>System Uptime</p>
        </div>
      </div>

      <div style={{ border: '1px solid #ddd', borderRadius: '8px', padding: '20px', backgroundColor: '#f9f9f9' }}>
        <h3 style={{ color: '#1976d2', marginBottom: '15px' }}>📈 Recent Activity</h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '15px' }}>
          <div style={{ backgroundColor: '#e8f5e8', padding: '15px', borderRadius: '6px' }}>
            <h4 style={{ margin: '0 0 10px 0', color: '#2e7d32' }}>✅ Payroll Processed</h4>
            <p style={{ margin: '0', fontSize: '14px' }}>Monthly payroll completed for 47 employees</p>
            <p style={{ margin: '5px 0 0 0', fontSize: '12px', color: '#666' }}>2 hours ago</p>
          </div>
          <div style={{ backgroundColor: '#fff3e0', padding: '15px', borderRadius: '6px' }}>
            <h4 style={{ margin: '0 0 10px 0', color: '#f57c00' }}>📝 New Employee</h4>
            <p style={{ margin: '0', fontSize: '14px' }}>Sarah Johnson - Marketing Manager</p>
            <p style={{ margin: '5px 0 0 0', fontSize: '12px', color: '#666' }}>4 hours ago</p>
          </div>
          <div style={{ backgroundColor: '#e3f2fd', padding: '15px', borderRadius: '6px' }}>
            <h4 style={{ margin: '0 0 10px 0', color: '#1976d2' }}>🏖️ Leave Approved</h4>
            <p style={{ margin: '0', fontSize: '14px' }}>Mike Chen - Annual Leave (5 days)</p>
            <p style={{ margin: '5px 0 0 0', fontSize: '12px', color: '#666' }}>6 hours ago</p>
          </div>
        </div>
      </div>
    </div>
  );

  const renderEmployeeManagement = () => (
    <div style={{ padding: '20px' }}>
      <h2 style={{ color: '#1976d2', marginBottom: '20px' }}>👥 Employee Management</h2>
      
      <div style={{ marginBottom: '20px' }}>
        <button style={{ 
          backgroundColor: '#1976d2', 
          color: 'white', 
          border: 'none', 
          padding: '10px 20px', 
          borderRadius: '5px', 
          cursor: 'pointer',
          marginRight: '10px'
        }}>
          ➕ Add New Employee
        </button>
        <button style={{ 
          backgroundColor: '#f5f5f5', 
          color: '#333', 
          border: '1px solid #ddd', 
          padding: '10px 20px', 
          borderRadius: '5px', 
          cursor: 'pointer'
        }}>
          📊 Employee Report
        </button>
      </div>

      <div style={{ border: '1px solid #ddd', borderRadius: '8px', overflow: 'hidden' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead style={{ backgroundColor: '#f5f5f5' }}>
            <tr>
              <th style={{ padding: '15px', textAlign: 'left', borderBottom: '1px solid #ddd' }}>Employee</th>
              <th style={{ padding: '15px', textAlign: 'left', borderBottom: '1px solid #ddd' }}>Position</th>
              <th style={{ padding: '15px', textAlign: 'left', borderBottom: '1px solid #ddd' }}>Department</th>
              <th style={{ padding: '15px', textAlign: 'left', borderBottom: '1px solid #ddd' }}>Salary</th>
              <th style={{ padding: '15px', textAlign: 'left', borderBottom: '1px solid #ddd' }}>Status</th>
              <th style={{ padding: '15px', textAlign: 'left', borderBottom: '1px solid #ddd' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td style={{ padding: '15px', borderBottom: '1px solid #eee' }}>
                <div>
                  <strong>John Smith</strong><br/>
                  <small style={{ color: '#666' }}>john.smith@company.com</small>
                </div>
              </td>
              <td style={{ padding: '15px', borderBottom: '1px solid #eee' }}>CEO</td>
              <td style={{ padding: '15px', borderBottom: '1px solid #eee' }}>Executive</td>
              <td style={{ padding: '15px', borderBottom: '1px solid #eee' }}>$15,000</td>
              <td style={{ padding: '15px', borderBottom: '1px solid #eee' }}>
                <span style={{ backgroundColor: '#e8f5e8', color: '#2e7d32', padding: '4px 8px', borderRadius: '12px', fontSize: '12px' }}>
                  Active
                </span>
              </td>
              <td style={{ padding: '15px', borderBottom: '1px solid #eee' }}>
                <button style={{ backgroundColor: '#1976d2', color: 'white', border: 'none', padding: '5px 10px', borderRadius: '3px', cursor: 'pointer', marginRight: '5px' }}>
                  Edit
                </button>
                <button style={{ backgroundColor: '#f5f5f5', color: '#333', border: '1px solid #ddd', padding: '5px 10px', borderRadius: '3px', cursor: 'pointer' }}>
                  View
                </button>
              </td>
            </tr>
            <tr>
              <td style={{ padding: '15px', borderBottom: '1px solid #eee' }}>
                <div>
                  <strong>Sarah Johnson</strong><br/>
                  <small style={{ color: '#666' }}>sarah.johnson@company.com</small>
                </div>
              </td>
              <td style={{ padding: '15px', borderBottom: '1px solid #eee' }}>Marketing Manager</td>
              <td style={{ padding: '15px', borderBottom: '1px solid #eee' }}>Marketing</td>
              <td style={{ padding: '15px', borderBottom: '1px solid #eee' }}>$8,500</td>
              <td style={{ padding: '15px', borderBottom: '1px solid #eee' }}>
                <span style={{ backgroundColor: '#e8f5e8', color: '#2e7d32', padding: '4px 8px', borderRadius: '12px', fontSize: '12px' }}>
                  Active
                </span>
              </td>
              <td style={{ padding: '15px', borderBottom: '1px solid #eee' }}>
                <button style={{ backgroundColor: '#1976d2', color: 'white', border: 'none', padding: '5px 10px', borderRadius: '3px', cursor: 'pointer', marginRight: '5px' }}>
                  Edit
                </button>
                <button style={{ backgroundColor: '#f5f5f5', color: '#333', border: '1px solid #ddd', padding: '5px 10px', borderRadius: '3px', cursor: 'pointer' }}>
                  View
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );

  const renderPayrollManagement = () => (
    <div style={{ padding: '20px' }}>
      <h2 style={{ color: '#1976d2', marginBottom: '20px' }}>💰 Payroll Management</h2>
      
      <div style={{ marginBottom: '20px' }}>
        <button style={{ 
          backgroundColor: '#1976d2', 
          color: 'white', 
          border: 'none', 
          padding: '10px 20px', 
          borderRadius: '5px', 
          cursor: 'pointer',
          marginRight: '10px'
        }}>
          🚀 Process Payroll
        </button>
        <button style={{ 
          backgroundColor: '#f5f5f5', 
          color: '#333', 
          border: '1px solid #ddd', 
          padding: '10px 20px', 
          borderRadius: '5px', 
          cursor: 'pointer',
          marginRight: '10px'
        }}>
          📊 Payroll Reports
        </button>
        <button style={{ 
          backgroundColor: '#f5f5f5', 
          color: '#333', 
          border: '1px solid #ddd', 
          padding: '10px 20px', 
          borderRadius: '5px', 
          cursor: 'pointer'
        }}>
          📋 Tax Forms
        </button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px', marginBottom: '30px' }}>
        <div style={{ border: '1px solid #ddd', borderRadius: '8px', padding: '20px', backgroundColor: '#f9f9f9' }}>
          <h3 style={{ color: '#1976d2', margin: '0 0 15px 0' }}>📅 Current Pay Period</h3>
          <p style={{ margin: '5px 0', color: '#666' }}><strong>Period:</strong> January 1-31, 2024</p>
          <p style={{ margin: '5px 0', color: '#666' }}><strong>Status:</strong> Processing</p>
          <p style={{ margin: '5px 0', color: '#666' }}><strong>Total Amount:</strong> $125,000</p>
          <p style={{ margin: '5px 0', color: '#666' }}><strong>Employees:</strong> 47</p>
          <div style={{ marginTop: '15px' }}>
            <button style={{ backgroundColor: '#4caf50', color: 'white', border: 'none', padding: '8px 15px', borderRadius: '4px', cursor: 'pointer' }}>
              Finalize Payroll
            </button>
          </div>
        </div>

        <div style={{ border: '1px solid #ddd', borderRadius: '8px', padding: '20px', backgroundColor: '#f9f9f9' }}>
          <h3 style={{ color: '#1976d2', margin: '0 0 15px 0' }}>📊 Payroll Summary</h3>
          <p style={{ margin: '5px 0', color: '#666' }}><strong>Gross Pay:</strong> $125,000</p>
          <p style={{ margin: '5px 0', color: '#666' }}><strong>Taxes:</strong> $25,000</p>
          <p style={{ margin: '5px 0', color: '#666' }}><strong>Benefits:</strong> $12,500</p>
          <p style={{ margin: '5px 0', color: '#666' }}><strong>Net Pay:</strong> $87,500</p>
          <div style={{ marginTop: '15px' }}>
            <button style={{ backgroundColor: '#1976d2', color: 'white', border: 'none', padding: '8px 15px', borderRadius: '4px', cursor: 'pointer' }}>
              View Details
            </button>
          </div>
        </div>
      </div>

      <div style={{ border: '1px solid #ddd', borderRadius: '8px', padding: '20px', backgroundColor: '#f9f9f9' }}>
        <h3 style={{ color: '#1976d2', marginBottom: '15px' }}>📋 Recent Payroll Runs</h3>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead style={{ backgroundColor: '#f5f5f5' }}>
            <tr>
              <th style={{ padding: '10px', textAlign: 'left', borderBottom: '1px solid #ddd' }}>Period</th>
              <th style={{ padding: '10px', textAlign: 'left', borderBottom: '1px solid #ddd' }}>Status</th>
              <th style={{ padding: '10px', textAlign: 'left', borderBottom: '1px solid #ddd' }}>Total Amount</th>
              <th style={{ padding: '10px', textAlign: 'left', borderBottom: '1px solid #ddd' }}>Employees</th>
              <th style={{ padding: '10px', textAlign: 'left', borderBottom: '1px solid #ddd' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td style={{ padding: '10px', borderBottom: '1px solid #eee' }}>December 1-31, 2023</td>
              <td style={{ padding: '10px', borderBottom: '1px solid #eee' }}>
                <span style={{ backgroundColor: '#e8f5e8', color: '#2e7d32', padding: '4px 8px', borderRadius: '12px', fontSize: '12px' }}>
                  Completed
                </span>
              </td>
              <td style={{ padding: '10px', borderBottom: '1px solid #eee' }}>$120,000</td>
              <td style={{ padding: '10px', borderBottom: '1px solid #eee' }}>45</td>
              <td style={{ padding: '10px', borderBottom: '1px solid #eee' }}>
                <button style={{ backgroundColor: '#1976d2', color: 'white', border: 'none', padding: '5px 10px', borderRadius: '3px', cursor: 'pointer' }}>
                  View Report
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );

  const renderLeaveManagement = () => (
    <div style={{ padding: '20px' }}>
      <h2 style={{ color: '#1976d2', marginBottom: '20px' }}>🏖️ Leave Management</h2>
      
      <div style={{ marginBottom: '20px' }}>
        <button style={{ 
          backgroundColor: '#1976d2', 
          color: 'white', 
          border: 'none', 
          padding: '10px 20px', 
          borderRadius: '5px', 
          cursor: 'pointer',
          marginRight: '10px'
        }}>
          ➕ New Leave Request
        </button>
        <button style={{ 
          backgroundColor: '#f5f5f5', 
          color: '#333', 
          border: '1px solid #ddd', 
          padding: '10px 20px', 
          borderRadius: '5px', 
          cursor: 'pointer'
        }}>
          📊 Leave Calendar
        </button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px', marginBottom: '30px' }}>
        <div style={{ border: '1px solid #ddd', borderRadius: '8px', padding: '20px', backgroundColor: '#f9f9f9' }}>
          <h3 style={{ color: '#1976d2', margin: '0 0 15px 0' }}>⏳ Pending Requests</h3>
          <div style={{ marginBottom: '15px' }}>
            <div style={{ border: '1px solid #ddd', borderRadius: '4px', padding: '10px', marginBottom: '10px' }}>
              <strong>Mike Chen</strong> - Annual Leave<br/>
              <small style={{ color: '#666' }}>Jan 15-19, 2024 (5 days)</small>
            </div>
            <div style={{ border: '1px solid #ddd', borderRadius: '4px', padding: '10px', marginBottom: '10px' }}>
              <strong>Lisa Wang</strong> - Sick Leave<br/>
              <small style={{ color: '#666' }}>Jan 20-22, 2024 (3 days)</small>
            </div>
          </div>
          <button style={{ backgroundColor: '#1976d2', color: 'white', border: 'none', padding: '8px 15px', borderRadius: '4px', cursor: 'pointer' }}>
            Review All Requests
          </button>
        </div>

        <div style={{ border: '1px solid #ddd', borderRadius: '8px', padding: '20px', backgroundColor: '#f9f9f9' }}>
          <h3 style={{ color: '#1976d2', margin: '0 0 15px 0' }}>📊 Leave Summary</h3>
          <p style={{ margin: '5px 0', color: '#666' }}><strong>Annual Leave:</strong> 320 days available</p>
          <p style={{ margin: '5px 0', color: '#666' }}><strong>Sick Leave:</strong> 47 days used</p>
          <p style={{ margin: '5px 0', color: '#666' }}><strong>Personal Leave:</strong> 15 days available</p>
          <p style={{ margin: '5px 0', color: '#666' }}><strong>Maternity/Paternity:</strong> 0 days used</p>
        </div>
      </div>
    </div>
  );

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return renderDashboard();
      case 'employees':
        return renderEmployeeManagement();
      case 'payroll':
        return renderPayrollManagement();
      case 'leave':
        return renderLeaveManagement();
      default:
        return renderDashboard();
    }
  };

  return (
    <div style={{ fontFamily: 'Arial, sans-serif', minHeight: '100vh', backgroundColor: '#f5f5f5' }}>
      {/* Header */}
      <div style={{ backgroundColor: '#2e7d32', color: 'white', padding: '15px 20px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <h1 style={{ margin: '0', fontSize: '24px' }}>🏢 TechCorp Inc</h1>
            <p style={{ margin: '5px 0 0 0', fontSize: '14px', opacity: '0.9' }}>CloudPay Pro - Company Portal</p>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
            <span style={{ fontSize: '14px' }}>👤 HR Manager</span>
            <button style={{ backgroundColor: 'rgba(255,255,255,0.2)', color: 'white', border: 'none', padding: '8px 15px', borderRadius: '4px', cursor: 'pointer' }}>
              Logout
            </button>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <div style={{ backgroundColor: 'white', borderBottom: '1px solid #ddd', padding: '0 20px' }}>
        <nav style={{ display: 'flex', gap: '0' }}>
          <button
            onClick={() => setActiveTab('dashboard')}
            style={{
              backgroundColor: activeTab === 'dashboard' ? '#2e7d32' : 'transparent',
              color: activeTab === 'dashboard' ? 'white' : '#333',
              border: 'none',
              padding: '15px 20px',
              cursor: 'pointer',
              borderBottom: activeTab === 'dashboard' ? '3px solid #2e7d32' : 'none'
            }}
          >
            📊 Dashboard
          </button>
          <button
            onClick={() => setActiveTab('employees')}
            style={{
              backgroundColor: activeTab === 'employees' ? '#2e7d32' : 'transparent',
              color: activeTab === 'employees' ? 'white' : '#333',
              border: 'none',
              padding: '15px 20px',
              cursor: 'pointer',
              borderBottom: activeTab === 'employees' ? '3px solid #2e7d32' : 'none'
            }}
          >
            👥 Employees
          </button>
          <button
            onClick={() => setActiveTab('payroll')}
            style={{
              backgroundColor: activeTab === 'payroll' ? '#2e7d32' : 'transparent',
              color: activeTab === 'payroll' ? 'white' : '#333',
              border: 'none',
              padding: '15px 20px',
              cursor: 'pointer',
              borderBottom: activeTab === 'payroll' ? '3px solid #2e7d32' : 'none'
            }}
          >
            💰 Payroll
          </button>
          <button
            onClick={() => setActiveTab('leave')}
            style={{
              backgroundColor: activeTab === 'leave' ? '#2e7d32' : 'transparent',
              color: activeTab === 'leave' ? 'white' : '#333',
              border: 'none',
              padding: '15px 20px',
              cursor: 'pointer',
              borderBottom: activeTab === 'leave' ? '3px solid #2e7d32' : 'none'
            }}
          >
            🏖️ Leave Management
          </button>
        </nav>
      </div>

      {/* Main Content */}
      <div style={{ backgroundColor: 'white', margin: '20px', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
        {renderContent()}
      </div>

      {/* Footer */}
      <div style={{ textAlign: 'center', padding: '20px', color: '#666', fontSize: '14px' }}>
        <p>Powered by CloudPay Pro - AI-Powered Cloud Payroll System</p>
      </div>
    </div>
  );
}

export default CompanyPortal;
