import React, { useState } from 'react';

function App() {
  const [activeTab, setActiveTab] = useState('dashboard');

  const renderDashboard = () => (
    <div style={{ padding: '20px' }}>
      <h2 style={{ color: '#1976d2', marginBottom: '20px' }}>📊 System Overview</h2>
      
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '20px', marginBottom: '30px' }}>
        <div style={{ border: '1px solid #ddd', borderRadius: '8px', padding: '20px', backgroundColor: '#f9f9f9' }}>
          <h3 style={{ color: '#1976d2', margin: '0 0 10px 0' }}>💰 Revenue</h3>
          <h2 style={{ margin: '0', fontSize: '2em' }}>$25,000</h2>
          <p style={{ margin: '5px 0', color: '#666' }}>This Month</p>
        </div>
        
        <div style={{ border: '1px solid #ddd', borderRadius: '8px', padding: '20px', backgroundColor: '#f9f9f9' }}>
          <h3 style={{ color: '#1976d2', margin: '0 0 10px 0' }}>🏢 Companies</h3>
          <h2 style={{ margin: '0', fontSize: '2em' }}>15</h2>
          <p style={{ margin: '5px 0', color: '#666' }}>Active Clients</p>
        </div>
        
        <div style={{ border: '1px solid #ddd', borderRadius: '8px', padding: '20px', backgroundColor: '#f9f9f9' }}>
          <h3 style={{ color: '#1976d2', margin: '0 0 10px 0' }}>👥 Users</h3>
          <h2 style={{ margin: '0', fontSize: '2em' }}>150</h2>
          <p style={{ margin: '5px 0', color: '#666' }}>Total Employees</p>
        </div>
        
        <div style={{ border: '1px solid #ddd', borderRadius: '8px', padding: '20px', backgroundColor: '#f9f9f9' }}>
          <h3 style={{ color: '#1976d2', margin: '0 0 10px 0' }}>🔑 Licenses</h3>
          <h2 style={{ margin: '0', fontSize: '2em' }}>12</h2>
          <p style={{ margin: '5px 0', color: '#666' }}>Active Subscriptions</p>
        </div>
      </div>

      <div style={{ border: '1px solid #ddd', borderRadius: '8px', padding: '20px', backgroundColor: '#f9f9f9' }}>
        <h3 style={{ color: '#1976d2', marginBottom: '15px' }}>📈 Recent Activity</h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '15px' }}>
          <div style={{ backgroundColor: '#e8f5e8', padding: '15px', borderRadius: '6px' }}>
            <h4 style={{ margin: '0 0 10px 0', color: '#2e7d32' }}>✅ New Company Onboarded</h4>
            <p style={{ margin: '0', fontSize: '14px' }}>TechStart Inc. - Professional Plan</p>
            <p style={{ margin: '5px 0 0 0', fontSize: '12px', color: '#666' }}>2 hours ago</p>
          </div>
          <div style={{ backgroundColor: '#fff3e0', padding: '15px', borderRadius: '6px' }}>
            <h4 style={{ margin: '0 0 10px 0', color: '#f57c00' }}>💰 Payment Received</h4>
            <p style={{ margin: '0', fontSize: '14px' }}>GlobalCorp - $299.99</p>
            <p style={{ margin: '5px 0 0 0', fontSize: '12px', color: '#666' }}>4 hours ago</p>
          </div>
          <div style={{ backgroundColor: '#e3f2fd', padding: '15px', borderRadius: '6px' }}>
            <h4 style={{ margin: '0 0 10px 0', color: '#1976d2' }}>🔔 Support Ticket</h4>
            <p style={{ margin: '0', fontSize: '14px' }}>StartupXYZ - Integration Help</p>
            <p style={{ margin: '5px 0 0 0', fontSize: '12px', color: '#666' }}>6 hours ago</p>
          </div>
        </div>
      </div>
    </div>
  );

  const renderLicenseManagement = () => (
    <div style={{ padding: '20px' }}>
      <h2 style={{ color: '#1976d2', marginBottom: '20px' }}>🔑 License Management</h2>
      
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
          ➕ Add New License
        </button>
        <button style={{ 
          backgroundColor: '#f5f5f5', 
          color: '#333', 
          border: '1px solid #ddd', 
          padding: '10px 20px', 
          borderRadius: '5px', 
          cursor: 'pointer'
        }}>
          📊 Export Report
        </button>
      </div>

      <div style={{ border: '1px solid #ddd', borderRadius: '8px', overflow: 'hidden' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead style={{ backgroundColor: '#f5f5f5' }}>
            <tr>
              <th style={{ padding: '15px', textAlign: 'left', borderBottom: '1px solid #ddd' }}>Company</th>
              <th style={{ padding: '15px', textAlign: 'left', borderBottom: '1px solid #ddd' }}>Plan</th>
              <th style={{ padding: '15px', textAlign: 'left', borderBottom: '1px solid #ddd' }}>Status</th>
              <th style={{ padding: '15px', textAlign: 'left', borderBottom: '1px solid #ddd' }}>Employees</th>
              <th style={{ padding: '15px', textAlign: 'left', borderBottom: '1px solid #ddd' }}>Price</th>
              <th style={{ padding: '15px', textAlign: 'left', borderBottom: '1px solid #ddd' }}>Next Billing</th>
              <th style={{ padding: '15px', textAlign: 'left', borderBottom: '1px solid #ddd' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td style={{ padding: '15px', borderBottom: '1px solid #eee' }}>TechCorp Inc</td>
              <td style={{ padding: '15px', borderBottom: '1px solid #eee' }}>Professional</td>
              <td style={{ padding: '15px', borderBottom: '1px solid #eee' }}>
                <span style={{ backgroundColor: '#e8f5e8', color: '#2e7d32', padding: '4px 8px', borderRadius: '12px', fontSize: '12px' }}>
                  Active
                </span>
              </td>
              <td style={{ padding: '15px', borderBottom: '1px solid #eee' }}>500</td>
              <td style={{ padding: '15px', borderBottom: '1px solid #eee' }}>$299.99</td>
              <td style={{ padding: '15px', borderBottom: '1px solid #eee' }}>2024-02-01</td>
              <td style={{ padding: '15px', borderBottom: '1px solid #eee' }}>
                <button style={{ backgroundColor: '#1976d2', color: 'white', border: 'none', padding: '5px 10px', borderRadius: '3px', cursor: 'pointer', marginRight: '5px' }}>
                  Edit
                </button>
                <button style={{ backgroundColor: '#f44336', color: 'white', border: 'none', padding: '5px 10px', borderRadius: '3px', cursor: 'pointer' }}>
                  Suspend
                </button>
              </td>
            </tr>
            <tr>
              <td style={{ padding: '15px', borderBottom: '1px solid #eee' }}>StartupXYZ</td>
              <td style={{ padding: '15px', borderBottom: '1px solid #eee' }}>Starter</td>
              <td style={{ padding: '15px', borderBottom: '1px solid #eee' }}>
                <span style={{ backgroundColor: '#fff3e0', color: '#f57c00', padding: '4px 8px', borderRadius: '12px', fontSize: '12px' }}>
                  Trial
                </span>
              </td>
              <td style={{ padding: '15px', borderBottom: '1px solid #eee' }}>50</td>
              <td style={{ padding: '15px', borderBottom: '1px solid #eee' }}>$99.99</td>
              <td style={{ padding: '15px', borderBottom: '1px solid #eee' }}>2024-01-15</td>
              <td style={{ padding: '15px', borderBottom: '1px solid #eee' }}>
                <button style={{ backgroundColor: '#1976d2', color: 'white', border: 'none', padding: '5px 10px', borderRadius: '3px', cursor: 'pointer', marginRight: '5px' }}>
                  Edit
                </button>
                <button style={{ backgroundColor: '#4caf50', color: 'white', border: 'none', padding: '5px 10px', borderRadius: '3px', cursor: 'pointer' }}>
                  Activate
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );

  const renderCompanyManagement = () => (
    <div style={{ padding: '20px' }}>
      <h2 style={{ color: '#1976d2', marginBottom: '20px' }}>🏢 Company Management</h2>
      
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
          ➕ Add New Company
        </button>
        <button style={{ 
          backgroundColor: '#f5f5f5', 
          color: '#333', 
          border: '1px solid #ddd', 
          padding: '10px 20px', 
          borderRadius: '5px', 
          cursor: 'pointer'
        }}>
          📊 Company Analytics
        </button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px' }}>
        <div style={{ border: '1px solid #ddd', borderRadius: '8px', padding: '20px', backgroundColor: '#f9f9f9' }}>
          <h3 style={{ color: '#1976d2', margin: '0 0 15px 0' }}>TechCorp Inc</h3>
          <p style={{ margin: '5px 0', color: '#666' }}><strong>Plan:</strong> Professional</p>
          <p style={{ margin: '5px 0', color: '#666' }}><strong>Employees:</strong> 500</p>
          <p style={{ margin: '5px 0', color: '#666' }}><strong>Status:</strong> Active</p>
          <p style={{ margin: '5px 0', color: '#666' }}><strong>Monthly Revenue:</strong> $299.99</p>
          <div style={{ marginTop: '15px' }}>
            <button style={{ backgroundColor: '#1976d2', color: 'white', border: 'none', padding: '8px 15px', borderRadius: '4px', cursor: 'pointer', marginRight: '10px' }}>
              View Details
            </button>
            <button style={{ backgroundColor: '#f5f5f5', color: '#333', border: '1px solid #ddd', padding: '8px 15px', borderRadius: '4px', cursor: 'pointer' }}>
              Manage
            </button>
          </div>
        </div>

        <div style={{ border: '1px solid #ddd', borderRadius: '8px', padding: '20px', backgroundColor: '#f9f9f9' }}>
          <h3 style={{ color: '#1976d2', margin: '0 0 15px 0' }}>StartupXYZ</h3>
          <p style={{ margin: '5px 0', color: '#666' }}><strong>Plan:</strong> Starter</p>
          <p style={{ margin: '5px 0', color: '#666' }}><strong>Employees:</strong> 50</p>
          <p style={{ margin: '5px 0', color: '#666' }}><strong>Status:</strong> Trial</p>
          <p style={{ margin: '5px 0', color: '#666' }}><strong>Monthly Revenue:</strong> $99.99</p>
          <div style={{ marginTop: '15px' }}>
            <button style={{ backgroundColor: '#1976d2', color: 'white', border: 'none', padding: '8px 15px', borderRadius: '4px', cursor: 'pointer', marginRight: '10px' }}>
              View Details
            </button>
            <button style={{ backgroundColor: '#f5f5f5', color: '#333', border: '1px solid #ddd', padding: '8px 15px', borderRadius: '4px', cursor: 'pointer' }}>
              Manage
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  const renderSystemSettings = () => (
    <div style={{ padding: '20px' }}>
      <h2 style={{ color: '#1976d2', marginBottom: '20px' }}>⚙️ System Settings</h2>
      
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '20px' }}>
        <div style={{ border: '1px solid #ddd', borderRadius: '8px', padding: '20px', backgroundColor: '#f9f9f9' }}>
          <h3 style={{ color: '#1976d2', margin: '0 0 15px 0' }}>🔐 Security Settings</h3>
          <div style={{ marginBottom: '15px' }}>
            <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>Two-Factor Authentication</label>
            <select style={{ width: '100%', padding: '8px', borderRadius: '4px', border: '1px solid #ddd' }}>
              <option>Enabled for all users</option>
              <option>Enabled for admins only</option>
              <option>Disabled</option>
            </select>
          </div>
          <div style={{ marginBottom: '15px' }}>
            <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>Session Timeout</label>
            <select style={{ width: '100%', padding: '8px', borderRadius: '4px', border: '1px solid #ddd' }}>
              <option>15 minutes</option>
              <option>30 minutes</option>
              <option>1 hour</option>
              <option>4 hours</option>
            </select>
          </div>
          <button style={{ backgroundColor: '#1976d2', color: 'white', border: 'none', padding: '10px 20px', borderRadius: '5px', cursor: 'pointer' }}>
            Save Security Settings
          </button>
        </div>

        <div style={{ border: '1px solid #ddd', borderRadius: '8px', padding: '20px', backgroundColor: '#f9f9f9' }}>
          <h3 style={{ color: '#1976d2', margin: '0 0 15px 0' }}>📧 Notification Settings</h3>
          <div style={{ marginBottom: '15px' }}>
            <label style={{ display: 'flex', alignItems: 'center', marginBottom: '10px' }}>
              <input type="checkbox" style={{ marginRight: '10px' }} defaultChecked />
              Email notifications for new companies
            </label>
            <label style={{ display: 'flex', alignItems: 'center', marginBottom: '10px' }}>
              <input type="checkbox" style={{ marginRight: '10px' }} defaultChecked />
              SMS alerts for system issues
            </label>
            <label style={{ display: 'flex', alignItems: 'center', marginBottom: '10px' }}>
              <input type="checkbox" style={{ marginRight: '10px' }} />
              Push notifications for mobile app
            </label>
          </div>
          <button style={{ backgroundColor: '#1976d2', color: 'white', border: 'none', padding: '10px 20px', borderRadius: '5px', cursor: 'pointer' }}>
            Save Notification Settings
          </button>
        </div>
      </div>
    </div>
  );

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return renderDashboard();
      case 'licenses':
        return renderLicenseManagement();
      case 'companies':
        return renderCompanyManagement();
      case 'settings':
        return renderSystemSettings();
      default:
        return renderDashboard();
    }
  };

  return (
    <div style={{ fontFamily: 'Arial, sans-serif', minHeight: '100vh', backgroundColor: '#f5f5f5' }}>
      {/* Header */}
      <div style={{ backgroundColor: '#1976d2', color: 'white', padding: '15px 20px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <h1 style={{ margin: '0', fontSize: '24px' }}>🚀 CloudPay Pro</h1>
            <p style={{ margin: '5px 0 0 0', fontSize: '14px', opacity: '0.9' }}>AI-Powered Cloud Payroll System - Admin Portal</p>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
            <span style={{ fontSize: '14px' }}>👤 Admin User</span>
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
              backgroundColor: activeTab === 'dashboard' ? '#1976d2' : 'transparent',
              color: activeTab === 'dashboard' ? 'white' : '#333',
              border: 'none',
              padding: '15px 20px',
              cursor: 'pointer',
              borderBottom: activeTab === 'dashboard' ? '3px solid #1976d2' : 'none'
            }}
          >
            📊 Dashboard
          </button>
          <button
            onClick={() => setActiveTab('licenses')}
            style={{
              backgroundColor: activeTab === 'licenses' ? '#1976d2' : 'transparent',
              color: activeTab === 'licenses' ? 'white' : '#333',
              border: 'none',
              padding: '15px 20px',
              cursor: 'pointer',
              borderBottom: activeTab === 'licenses' ? '3px solid #1976d2' : 'none'
            }}
          >
            🔑 License Management
          </button>
          <button
            onClick={() => setActiveTab('companies')}
            style={{
              backgroundColor: activeTab === 'companies' ? '#1976d2' : 'transparent',
              color: activeTab === 'companies' ? 'white' : '#333',
              border: 'none',
              padding: '15px 20px',
              cursor: 'pointer',
              borderBottom: activeTab === 'companies' ? '3px solid #1976d2' : 'none'
            }}
          >
            🏢 Company Management
          </button>
          <button
            onClick={() => setActiveTab('settings')}
            style={{
              backgroundColor: activeTab === 'settings' ? '#1976d2' : 'transparent',
              color: activeTab === 'settings' ? 'white' : '#333',
              border: 'none',
              padding: '15px 20px',
              cursor: 'pointer',
              borderBottom: activeTab === 'settings' ? '3px solid #1976d2' : 'none'
            }}
          >
            ⚙️ System Settings
          </button>
        </nav>
      </div>

      {/* Main Content */}
      <div style={{ backgroundColor: 'white', margin: '20px', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
        {renderContent()}
      </div>

      {/* Footer */}
      <div style={{ textAlign: 'center', padding: '20px', color: '#666', fontSize: '14px' }}>
        <p>Your superior, best-in-market payroll solution that competes with Sage Payroll! 🏆</p>
        <p>CloudPay Pro - AI-Powered Cloud Payroll System</p>
      </div>
    </div>
  );
}

export default App;
