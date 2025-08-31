import React, { useState } from 'react';

function EmployeePortal() {
  const [activeTab, setActiveTab] = useState('dashboard');

  const renderDashboard = () => (
    <div style={{ padding: '20px' }}>
      <h2 style={{ color: '#1976d2', marginBottom: '20px' }}>👤 Employee Dashboard</h2>
      
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '20px', marginBottom: '30px' }}>
        <div style={{ border: '1px solid #ddd', borderRadius: '8px', padding: '20px', backgroundColor: '#f9f9f9' }}>
          <h3 style={{ color: '#1976d2', margin: '0 0 10px 0' }}>💰 This Month's Pay</h3>
          <h2 style={{ margin: '0', fontSize: '2em' }}>$8,500</h2>
          <p style={{ margin: '5px 0', color: '#666' }}>Net Pay (After Tax)</p>
        </div>
        
        <div style={{ border: '1px solid #ddd', borderRadius: '8px', padding: '20px', backgroundColor: '#f9f9f9' }}>
          <h3 style={{ color: '#1976d2', margin: '0 0 10px 0' }}>🏖️ Leave Balance</h3>
          <h2 style={{ margin: '0', fontSize: '2em' }}>18</h2>
          <p style={{ margin: '5px 0', color: '#666' }}>Days Remaining</p>
        </div>
        
        <div style={{ border: '1px solid #ddd', borderRadius: '8px', padding: '20px', backgroundColor: '#f9f9f9' }}>
          <h3 style={{ color: '#1976d2', margin: '0 0 10px 0' }}>📅 Next Payday</h3>
          <h2 style={{ margin: '0', fontSize: '2em' }}>31st</h2>
          <p style={{ margin: '5px 0', color: '#666' }}>January 2024</p>
        </div>
        
        <div style={{ border: '1px solid #ddd', borderRadius: '8px', padding: '20px', backgroundColor: '#f9f9f9' }}>
          <h3 style={{ color: '#1976d2', margin: '0 0 10px 0' }}>⏰ Hours This Week</h3>
          <h2 style={{ margin: '0', fontSize: '2em' }}>42</h2>
          <p style={{ margin: '5px 0', color: '#666' }}>Regular Hours</p>
        </div>
      </div>

      <div style={{ border: '1px solid #ddd', borderRadius: '8px', padding: '20px', backgroundColor: '#f9f9f9' }}>
        <h3 style={{ color: '#1976d2', marginBottom: '15px' }}>📈 Recent Activity</h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '15px' }}>
          <div style={{ backgroundColor: '#e8f5e8', padding: '15px', borderRadius: '6px' }}>
            <h4 style={{ margin: '0 0 10px 0', color: '#2e7d32' }}>✅ Payslip Generated</h4>
            <p style={{ margin: '0', fontSize: '14px' }}>December 2023 payslip available</p>
            <p style={{ margin: '5px 0 0 0', fontSize: '12px', color: '#666' }}>2 days ago</p>
          </div>
          <div style={{ backgroundColor: '#fff3e0', padding: '15px', borderRadius: '6px' }}>
            <h4 style={{ margin: '0 0 10px 0', color: '#f57c00' }}>🏖️ Leave Approved</h4>
            <p style={{ margin: '0', fontSize: '14px' }}>Annual leave for Jan 15-19 approved</p>
            <p style={{ margin: '5px 0 0 0', fontSize: '12px', color: '#666' }}>1 week ago</p>
          </div>
          <div style={{ backgroundColor: '#e3f2fd', padding: '15px', borderRadius: '6px' }}>
            <h4 style={{ margin: '0 0 10px 0', color: '#1976d2' }}>📝 Profile Updated</h4>
            <p style={{ margin: '0', fontSize: '14px' }}>Emergency contact information updated</p>
            <p style={{ margin: '5px 0 0 0', fontSize: '12px', color: '#666' }}>2 weeks ago</p>
          </div>
        </div>
      </div>
    </div>
  );

  const renderPayslips = () => (
    <div style={{ padding: '20px' }}>
      <h2 style={{ color: '#1976d2', marginBottom: '20px' }}>💰 Payslips</h2>
      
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
          📊 Download All
        </button>
        <button style={{ 
          backgroundColor: '#f5f5f5', 
          color: '#333', 
          border: '1px solid #ddd', 
          padding: '10px 20px', 
          borderRadius: '5px', 
          cursor: 'pointer'
        }}>
          📋 Tax Summary
        </button>
      </div>

      <div style={{ border: '1px solid #ddd', borderRadius: '8px', overflow: 'hidden' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead style={{ backgroundColor: '#f5f5f5' }}>
            <tr>
              <th style={{ padding: '15px', textAlign: 'left', borderBottom: '1px solid #ddd' }}>Period</th>
              <th style={{ padding: '15px', textAlign: 'left', borderBottom: '1px solid #ddd' }}>Gross Pay</th>
              <th style={{ padding: '15px', textAlign: 'left', borderBottom: '1px solid #ddd' }}>Taxes</th>
              <th style={{ padding: '15px', textAlign: 'left', borderBottom: '1px solid #ddd' }}>Net Pay</th>
              <th style={{ padding: '15px', textAlign: 'left', borderBottom: '1px solid #ddd' }}>Status</th>
              <th style={{ padding: '15px', textAlign: 'left', borderBottom: '1px solid #ddd' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td style={{ padding: '15px', borderBottom: '1px solid #eee' }}>January 2024</td>
              <td style={{ padding: '15px', borderBottom: '1px solid #eee' }}>$10,000</td>
              <td style={{ padding: '15px', borderBottom: '1px solid #eee' }}>$1,500</td>
              <td style={{ padding: '15px', borderBottom: '1px solid #eee' }}>$8,500</td>
              <td style={{ padding: '15px', borderBottom: '1px solid #eee' }}>
                <span style={{ backgroundColor: '#e8f5e8', color: '#2e7d32', padding: '4px 8px', borderRadius: '12px', fontSize: '12px' }}>
                  Available
                </span>
              </td>
              <td style={{ padding: '15px', borderBottom: '1px solid #eee' }}>
                <button style={{ backgroundColor: '#1976d2', color: 'white', border: 'none', padding: '5px 10px', borderRadius: '3px', cursor: 'pointer', marginRight: '5px' }}>
                  View
                </button>
                <button style={{ backgroundColor: '#4caf50', color: 'white', border: 'none', padding: '5px 10px', borderRadius: '3px', cursor: 'pointer' }}>
                  Download
                </button>
              </td>
            </tr>
            <tr>
              <td style={{ padding: '15px', borderBottom: '1px solid #eee' }}>December 2023</td>
              <td style={{ padding: '15px', borderBottom: '1px solid #eee' }}>$10,000</td>
              <td style={{ padding: '15px', borderBottom: '1px solid #eee' }}>$1,500</td>
              <td style={{ padding: '15px', borderBottom: '1px solid #eee' }}>$8,500</td>
              <td style={{ padding: '15px', borderBottom: '1px solid #eee' }}>
                <span style={{ backgroundColor: '#e8f5e8', color: '#2e7d32', padding: '4px 8px', borderRadius: '12px', fontSize: '12px' }}>
                  Available
                </span>
              </td>
              <td style={{ padding: '15px', borderBottom: '1px solid #eee' }}>
                <button style={{ backgroundColor: '#1976d2', color: 'white', border: 'none', padding: '5px 10px', borderRadius: '3px', cursor: 'pointer', marginRight: '5px' }}>
                  View
                </button>
                <button style={{ backgroundColor: '#4caf50', color: 'white', border: 'none', padding: '5px 10px', borderRadius: '3px', cursor: 'pointer' }}>
                  Download
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <div style={{ marginTop: '30px', border: '1px solid #ddd', borderRadius: '8px', padding: '20px', backgroundColor: '#f9f9f9' }}>
        <h3 style={{ color: '#1976d2', marginBottom: '15px' }}>📊 Pay Breakdown - January 2024</h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px' }}>
          <div>
            <h4 style={{ margin: '0 0 10px 0', color: '#1976d2' }}>💰 Earnings</h4>
            <p style={{ margin: '5px 0', color: '#666' }}><strong>Basic Salary:</strong> $8,000</p>
            <p style={{ margin: '5px 0', color: '#666' }}><strong>Overtime:</strong> $1,500</p>
            <p style={{ margin: '5px 0', color: '#666' }}><strong>Bonus:</strong> $500</p>
            <p style={{ margin: '5px 0', color: '#666' }}><strong>Total:</strong> $10,000</p>
          </div>
          <div>
            <h4 style={{ margin: '0 0 10px 0', color: '#1976d2' }}>💸 Deductions</h4>
            <p style={{ margin: '5px 0', color: '#666' }}><strong>Income Tax:</strong> $1,200</p>
            <p style={{ margin: '5px 0', color: '#666' }}><strong>Social Security:</strong> $300</p>
            <p style={{ margin: '5px 0', color: '#666' }}><strong>Benefits:</strong> $0</p>
            <p style={{ margin: '5px 0', color: '#666' }}><strong>Total:</strong> $1,500</p>
          </div>
        </div>
      </div>
    </div>
  );

  const renderLeaveRequests = () => (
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
          ➕ Request Leave
        </button>
        <button style={{ 
          backgroundColor: '#f5f5f5', 
          color: '#333', 
          border: '1px solid #ddd', 
          padding: '10px 20px', 
          borderRadius: '5px', 
          cursor: 'pointer'
        }}>
          📅 Leave Calendar
        </button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px', marginBottom: '30px' }}>
        <div style={{ border: '1px solid #ddd', borderRadius: '8px', padding: '20px', backgroundColor: '#f9f9f9' }}>
          <h3 style={{ color: '#1976d2', margin: '0 0 15px 0' }}>📊 Leave Balance</h3>
          <p style={{ margin: '5px 0', color: '#666' }}><strong>Annual Leave:</strong> 18 days remaining</p>
          <p style={{ margin: '5px 0', color: '#666' }}><strong>Sick Leave:</strong> 10 days remaining</p>
          <p style={{ margin: '5px 0', color: '#666' }}><strong>Personal Leave:</strong> 5 days remaining</p>
          <p style={{ margin: '5px 0', color: '#666' }}><strong>Maternity/Paternity:</strong> 0 days used</p>
        </div>

        <div style={{ border: '1px solid #ddd', borderRadius: '8px', padding: '20px', backgroundColor: '#f9f9f9' }}>
          <h3 style={{ color: '#1976d2', margin: '0 0 15px 0' }}>⏳ Pending Requests</h3>
          <div style={{ marginBottom: '15px' }}>
            <div style={{ border: '1px solid #ddd', borderRadius: '4px', padding: '10px', marginBottom: '10px' }}>
              <strong>Annual Leave</strong><br/>
              <small style={{ color: '#666' }}>Feb 15-19, 2024 (5 days)</small><br/>
              <small style={{ color: '#f57c00' }}>Status: Pending Approval</small>
            </div>
          </div>
        </div>
      </div>

      <div style={{ border: '1px solid #ddd', borderRadius: '8px', padding: '20px', backgroundColor: '#f9f9f9' }}>
        <h3 style={{ color: '#1976d2', marginBottom: '15px' }}>📋 Leave History</h3>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead style={{ backgroundColor: '#f5f5f5' }}>
            <tr>
              <th style={{ padding: '10px', textAlign: 'left', borderBottom: '1px solid #ddd' }}>Type</th>
              <th style={{ padding: '10px', textAlign: 'left', borderBottom: '1px solid #ddd' }}>Dates</th>
              <th style={{ padding: '10px', textAlign: 'left', borderBottom: '1px solid #ddd' }}>Days</th>
              <th style={{ padding: '10px', textAlign: 'left', borderBottom: '1px solid #ddd' }}>Status</th>
              <th style={{ padding: '10px', textAlign: 'left', borderBottom: '1px solid #ddd' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td style={{ padding: '10px', borderBottom: '1px solid #eee' }}>Annual Leave</td>
              <td style={{ padding: '10px', borderBottom: '1px solid #eee' }}>Jan 15-19, 2024</td>
              <td style={{ padding: '10px', borderBottom: '1px solid #eee' }}>5</td>
              <td style={{ padding: '10px', borderBottom: '1px solid #eee' }}>
                <span style={{ backgroundColor: '#e8f5e8', color: '#2e7d32', padding: '4px 8px', borderRadius: '12px', fontSize: '12px' }}>
                  Approved
                </span>
              </td>
              <td style={{ padding: '10px', borderBottom: '1px solid #eee' }}>
                <button style={{ backgroundColor: '#1976d2', color: 'white', border: 'none', padding: '5px 10px', borderRadius: '3px', cursor: 'pointer' }}>
                  View Details
                </button>
              </td>
            </tr>
            <tr>
              <td style={{ padding: '10px', borderBottom: '1px solid #eee' }}>Sick Leave</td>
              <td style={{ padding: '10px', borderBottom: '1px solid #eee' }}>Dec 20-22, 2023</td>
              <td style={{ padding: '10px', borderBottom: '1px solid #eee' }}>3</td>
              <td style={{ padding: '10px', borderBottom: '1px solid #eee' }}>
                <span style={{ backgroundColor: '#e8f5e8', color: '#2e7d32', padding: '4px 8px', borderRadius: '12px', fontSize: '12px' }}>
                  Approved
                </span>
              </td>
              <td style={{ padding: '10px', borderBottom: '1px solid #eee' }}>
                <button style={{ backgroundColor: '#1976d2', color: 'white', border: 'none', padding: '5px 10px', borderRadius: '3px', cursor: 'pointer' }}>
                  View Details
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );

  const renderProfile = () => (
    <div style={{ padding: '20px' }}>
      <h2 style={{ color: '#1976d2', marginBottom: '20px' }}>👤 My Profile</h2>
      
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '20px' }}>
        <div style={{ border: '1px solid #ddd', borderRadius: '8px', padding: '20px', backgroundColor: '#f9f9f9' }}>
          <h3 style={{ color: '#1976d2', margin: '0 0 15px 0' }}>📝 Personal Information</h3>
          <div style={{ marginBottom: '15px' }}>
            <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>Full Name</label>
            <input 
              type="text" 
              defaultValue="Sarah Johnson" 
              style={{ width: '100%', padding: '8px', borderRadius: '4px', border: '1px solid #ddd' }}
            />
          </div>
          <div style={{ marginBottom: '15px' }}>
            <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>Email</label>
            <input 
              type="email" 
              defaultValue="sarah.johnson@company.com" 
              style={{ width: '100%', padding: '8px', borderRadius: '4px', border: '1px solid #ddd' }}
            />
          </div>
          <div style={{ marginBottom: '15px' }}>
            <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>Phone</label>
            <input 
              type="tel" 
              defaultValue="+1 (555) 123-4567" 
              style={{ width: '100%', padding: '8px', borderRadius: '4px', border: '1px solid #ddd' }}
            />
          </div>
          <div style={{ marginBottom: '15px' }}>
            <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>Address</label>
            <textarea 
              defaultValue="123 Business St, Suite 100, City, State 12345" 
              style={{ width: '100%', padding: '8px', borderRadius: '4px', border: '1px solid #ddd', height: '60px' }}
            />
          </div>
          <button style={{ backgroundColor: '#1976d2', color: 'white', border: 'none', padding: '10px 20px', borderRadius: '5px', cursor: 'pointer' }}>
            Save Changes
          </button>
        </div>

        <div style={{ border: '1px solid #ddd', borderRadius: '8px', padding: '20px', backgroundColor: '#f9f9f9' }}>
          <h3 style={{ color: '#1976d2', margin: '0 0 15px 0' }}>🏢 Employment Details</h3>
          <p style={{ margin: '5px 0', color: '#666' }}><strong>Employee ID:</strong> EMP-001</p>
          <p style={{ margin: '5px 0', color: '#666' }}><strong>Position:</strong> Marketing Manager</p>
          <p style={{ margin: '5px 0', color: '#666' }}<strong>Department:</strong> Marketing</p>
          <p style={{ margin: '5px 0', color: '#666' }}<strong>Start Date:</strong> March 15, 2022</p>
          <p style={{ margin: '5px 0', color: '#666' }}<strong>Manager:</strong> John Smith</p>
          <p style={{ margin: '5px 0', color: '#666' }}<strong>Work Location:</strong> Main Office</p>
          
          <h4 style={{ color: '#1976d2', margin: '20px 0 10px 0' }}>📊 Salary Information</h4>
          <p style={{ margin: '5px 0', color: '#666' }}<strong>Base Salary:</strong> $8,000/month</p>
          <p style={{ margin: '5px 0', color: '#666' }}<strong>Pay Frequency:</strong> Monthly</p>
          <p style={{ margin: '5px 0', color: '#666' }}<strong>Last Increase:</strong> January 2024</p>
        </div>
      </div>
    </div>
  );

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return renderDashboard();
      case 'payslips':
        return renderPayslips();
      case 'leave':
        return renderLeaveRequests();
      case 'profile':
        return renderProfile();
      default:
        return renderDashboard();
    }
  };

  return (
    <div style={{ fontFamily: 'Arial, sans-serif', minHeight: '100vh', backgroundColor: '#f5f5f5' }}>
      {/* Header */}
      <div style={{ backgroundColor: '#ff9800', color: 'white', padding: '15px 20px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <h1 style={{ margin: '0', fontSize: '24px' }}>👤 Sarah Johnson</h1>
            <p style={{ margin: '5px 0 0 0', fontSize: '14px', opacity: '0.9' }}>CloudPay Pro - Employee Portal</p>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
            <span style={{ fontSize: '14px' }}>Marketing Manager</span>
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
              backgroundColor: activeTab === 'dashboard' ? '#ff9800' : 'transparent',
              color: activeTab === 'dashboard' ? 'white' : '#333',
              border: 'none',
              padding: '15px 20px',
              cursor: 'pointer',
              borderBottom: activeTab === 'dashboard' ? '3px solid #ff9800' : 'none'
            }}
          >
            📊 Dashboard
          </button>
          <button
            onClick={() => setActiveTab('payslips')}
            style={{
              backgroundColor: activeTab === 'payslips' ? '#ff9800' : 'transparent',
              color: activeTab === 'payslips' ? 'white' : '#333',
              border: 'none',
              padding: '15px 20px',
              cursor: 'pointer',
              borderBottom: activeTab === 'payslips' ? '3px solid #ff9800' : 'none'
            }}
          >
            💰 Payslips
          </button>
          <button
            onClick={() => setActiveTab('leave')}
            style={{
              backgroundColor: activeTab === 'leave' ? '#ff9800' : 'transparent',
              color: activeTab === 'leave' ? 'white' : '#333',
              border: 'none',
              padding: '15px 20px',
              cursor: 'pointer',
              borderBottom: activeTab === 'leave' ? '3px solid #ff9800' : 'none'
            }}
          >
            🏖️ Leave Management
          </button>
          <button
            onClick={() => setActiveTab('profile')}
            style={{
              backgroundColor: activeTab === 'profile' ? '#ff9800' : 'transparent',
              color: activeTab === 'profile' ? 'white' : '#333',
              border: 'none',
              padding: '15px 20px',
              cursor: 'pointer',
              borderBottom: activeTab === 'profile' ? '3px solid #ff9800' : 'none'
            }}
          >
            👤 My Profile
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

export default EmployeePortal;
