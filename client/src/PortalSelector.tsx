import React, { useState } from 'react';
import App from './App';
import CompanyPortal from './CompanyPortal';
import EmployeePortal from './EmployeePortal';

function PortalSelector() {
  const [selectedPortal, setSelectedPortal] = useState('selector');

  const renderPortalSelector = () => (
    <div style={{ 
      fontFamily: 'Arial, sans-serif', 
      minHeight: '100vh', 
      backgroundColor: '#f0f2f5',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    }}>
      <div style={{ 
        backgroundColor: 'white', 
        borderRadius: '16px', 
        padding: '40px', 
        boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
        textAlign: 'center',
        maxWidth: '600px',
        width: '100%'
      }}>
        <div style={{ marginBottom: '30px' }}>
          <h1 style={{ 
            color: '#1976d2', 
            margin: '0 0 10px 0', 
            fontSize: '2.5em',
            fontWeight: 'bold'
          }}>
            🚀 CloudPay Pro
          </h1>
          <p style={{ 
            margin: '0', 
            fontSize: '18px', 
            color: '#666',
            lineHeight: '1.5'
          }}>
            AI-Powered Cloud Payroll System
          </p>
          <p style={{ 
            margin: '10px 0 0 0', 
            fontSize: '16px', 
            color: '#888',
            fontStyle: 'italic'
          }}>
            Your superior, best-in-market payroll solution that competes with Sage Payroll! 🏆
          </p>
        </div>

        <div style={{ marginBottom: '40px' }}>
          <h2 style={{ 
            color: '#333', 
            margin: '0 0 20px 0', 
            fontSize: '24px'
          }}>
            Choose Your Portal
          </h2>
          <p style={{ 
            margin: '0 0 30px 0', 
            fontSize: '16px', 
            color: '#666',
            lineHeight: '1.6'
          }}>
            Select the appropriate portal based on your role in the system
          </p>
        </div>

        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', 
          gap: '20px',
          marginBottom: '30px'
        }}>
          {/* Admin Portal */}
          <div 
            onClick={() => setSelectedPortal('admin')}
            style={{ 
              border: '2px solid #1976d2', 
              borderRadius: '12px', 
              padding: '25px', 
              backgroundColor: '#f8f9ff',
              cursor: 'pointer',
              transition: 'all 0.3s ease'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-2px)';
              e.currentTarget.style.boxShadow = '0 8px 25px rgba(25, 118, 210, 0.2)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = 'none';
            }}
          >
            <div style={{ fontSize: '3em', marginBottom: '15px' }}>👑</div>
            <h3 style={{ 
              color: '#1976d2', 
              margin: '0 0 10px 0', 
              fontSize: '20px',
              fontWeight: 'bold'
            }}>
              Admin Portal
            </h3>
            <p style={{ 
              margin: '0', 
              fontSize: '14px', 
              color: '#666',
              lineHeight: '1.5'
            }}>
              System administration, license management, company oversight, and revenue tracking
            </p>
            <div style={{ 
              marginTop: '15px', 
              padding: '8px 16px', 
              backgroundColor: '#1976d2', 
              color: 'white', 
              borderRadius: '20px',
              fontSize: '14px',
              fontWeight: 'bold'
            }}>
              Access Admin Portal
            </div>
          </div>

          {/* Company Portal */}
          <div 
            onClick={() => setSelectedPortal('company')}
            style={{ 
              border: '2px solid #2e7d32', 
              borderRadius: '12px', 
              padding: '25px', 
              backgroundColor: '#f8fff8',
              cursor: 'pointer',
              transition: 'all 0.3s ease'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-2px)';
              e.currentTarget.style.boxShadow = '0 8px 25px rgba(46, 125, 50, 0.2)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = 'none';
            }}
          >
            <div style={{ fontSize: '3em', marginBottom: '15px' }}>🏢</div>
            <h3 style={{ 
              color: '#2e7d32', 
              margin: '0 0 10px 0', 
              fontSize: '20px',
              fontWeight: 'bold'
            }}>
              Company Portal
            </h3>
            <p style={{ 
              margin: '0', 
              fontSize: '14px', 
              color: '#666',
              lineHeight: '1.5'
            }}>
              Employee management, payroll processing, leave management, and company analytics
            </p>
            <div style={{ 
              marginTop: '15px', 
              padding: '8px 16px', 
              backgroundColor: '#2e7d32', 
              color: 'white', 
              borderRadius: '20px',
              fontSize: '14px',
              fontWeight: 'bold'
            }}>
              Access Company Portal
            </div>
          </div>

          {/* Employee Portal */}
          <div 
            onClick={() => setSelectedPortal('employee')}
            style={{ 
              border: '2px solid #ff9800', 
              borderRadius: '12px', 
              padding: '25px', 
              backgroundColor: '#fff8f0',
              cursor: 'pointer',
              transition: 'all 0.3s ease'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-2px)';
              e.currentTarget.style.boxShadow = '0 8px 25px rgba(255, 152, 0, 0.2)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = 'none';
            }}
          >
            <div style={{ fontSize: '3em', marginBottom: '15px' }}>👤</div>
            <h3 style={{ 
              color: '#ff9800', 
              margin: '0 0 10px 0', 
              fontSize: '20px',
              fontWeight: 'bold'
            }}>
              Employee Portal
            </h3>
            <p style={{ 
              margin: '0', 
              fontSize: '14px', 
              color: '#666',
              lineHeight: '1.5'
            }}>
              View payslips, request leave, update profile, and track personal information
            </p>
            <div style={{ 
              marginTop: '15px', 
              padding: '8px 16px', 
              backgroundColor: '#ff9800', 
              color: 'white', 
              borderRadius: '20px',
              fontSize: '14px',
              fontWeight: 'bold'
            }}>
              Access Employee Portal
            </div>
          </div>
        </div>

        <div style={{ 
          borderTop: '1px solid #eee', 
          paddingTop: '30px',
          marginTop: '20px'
        }}>
          <button 
            onClick={() => setSelectedPortal('selector')}
            style={{ 
              backgroundColor: 'transparent', 
              color: '#666', 
              border: '1px solid #ddd', 
              padding: '10px 20px', 
              borderRadius: '25px', 
              cursor: 'pointer',
              fontSize: '14px'
            }}
          >
            🔄 Reset Selection
          </button>
        </div>

        <div style={{ 
          marginTop: '30px', 
          padding: '20px', 
          backgroundColor: '#f8f9fa', 
          borderRadius: '8px',
          fontSize: '14px',
          color: '#666'
        }}>
          <h4 style={{ margin: '0 0 10px 0', color: '#333' }}>ℹ️ System Information</h4>
          <p style={{ margin: '5px 0', fontSize: '12px' }}>
            <strong>Backend API:</strong> Running on port 3001 ✅
          </p>
          <p style={{ margin: '5px 0', fontSize: '12px' }}>
            <strong>Frontend:</strong> React Development Server ✅
          </p>
          <p style={{ margin: '5px 0', fontSize: '12px' }}>
            <strong>Database:</strong> PostgreSQL Ready ✅
          </p>
          <p style={{ margin: '5px 0', fontSize: '12px' }}>
            <strong>Real-time:</strong> WebSocket Active ✅
          </p>
        </div>
      </div>
    </div>
  );

  const renderSelectedPortal = () => {
    switch (selectedPortal) {
      case 'admin':
        return (
          <div>
            <div style={{ 
              position: 'fixed', 
              top: '20px', 
              right: '20px', 
              zIndex: 1000 
            }}>
              <button 
                onClick={() => setSelectedPortal('selector')}
                style={{ 
                  backgroundColor: '#1976d2', 
                  color: 'white', 
                  border: 'none', 
                  padding: '10px 15px', 
                  borderRadius: '25px', 
                  cursor: 'pointer',
                  fontSize: '14px',
                  boxShadow: '0 2px 10px rgba(0,0,0,0.2)'
                }}
              >
                🔙 Back to Portal Selector
              </button>
            </div>
            <App />
          </div>
        );
      case 'company':
        return (
          <div>
            <div style={{ 
              position: 'fixed', 
              top: '20px', 
              right: '20px', 
              zIndex: 1000 
            }}>
              <button 
                onClick={() => setSelectedPortal('selector')}
                style={{ 
                  backgroundColor: '#2e7d32', 
                  color: 'white', 
                  border: 'none', 
                  padding: '10px 15px', 
                  borderRadius: '25px', 
                  cursor: 'pointer',
                  fontSize: '14px',
                  boxShadow: '0 2px 10px rgba(0,0,0,0.2)'
                }}
              >
                🔙 Back to Portal Selector
              </button>
            </div>
            <CompanyPortal />
          </div>
        );
      case 'employee':
        return (
          <div>
            <div style={{ 
              position: 'fixed', 
              top: '20px', 
              right: '20px', 
              zIndex: 1000 
            }}>
              <button 
                onClick={() => setSelectedPortal('selector')}
                style={{ 
                  backgroundColor: '#ff9800', 
                  color: 'white', 
                  border: 'none', 
                  padding: '10px 15px', 
                  borderRadius: '25px', 
                  cursor: 'pointer',
                  fontSize: '14px',
                  boxShadow: '0 2px 10px rgba(0,0,0,0.2)'
                }}
              >
                🔙 Back to Portal Selector
              </button>
            </div>
            <EmployeePortal />
          </div>
        );
      default:
        return renderPortalSelector();
    }
  };

  return renderSelectedPortal();
}

export default PortalSelector;
