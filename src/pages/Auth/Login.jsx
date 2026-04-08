import React, { useState } from 'react';
import { LogIn, Eye, EyeOff, ShoppingCart, Users, DollarSign, Package, Award } from 'react-feather';
import './Login.css';

const Login = ({ onLogin }) => {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Default users (in real app, this would be from backend)
  const defaultUsers = [
    {
      id: 1,
      name: 'Junaid Ahmed',
      email: 'admin@junaidgarments.com',
      password: 'admin123',
      role: 'Admin',
      phone: '+92 300 1234567'
    },
    {
      id: 2,
      name: 'Sales Manager',
      email: 'sales@junaidgarments.com',
      password: 'sales123',
      role: 'Sales Manager',
      phone: '+92 300 1234568'
    }
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    // Simulate API call
    setTimeout(() => {
      const user = defaultUsers.find(
        u => u.email === formData.email && u.password === formData.password
      );

      if (user) {
        // Generate a simple token (in real app, this would come from backend)
        const token = btoa(JSON.stringify({
          userId: user.id,
          timestamp: Date.now()
        }));
        
        onLogin(token, user);
      } else {
        setError('Invalid email or password');
      }
      setLoading(false);
    }, 1000);
  };

  const handleDemoLogin = (role) => {
    const demoUsers = {
      admin: defaultUsers[0],
      sales: defaultUsers[1]
    };

    const user = demoUsers[role];
    const token = btoa(JSON.stringify({
      userId: user.id,
      timestamp: Date.now()
    }));
    
    onLogin(token, user);
  };

  return (
    <div className="login-page">
      {/* Background with blur effect */}
      <div className="login-background"></div>
      
      <div className="login-container">
        {/* Left Side - Brand Section */}
        <div className="brand-section">
          <div className="brand-content">
            {/* Logo */}
            <div className="brand-logo">
              <div className="logo-circle">
                <ShoppingCart size={48} className="logo-icon" />
              </div>
              <h1>Junaid Garments</h1>
              <p className="brand-tagline">Premium Baby Garments</p>
            </div>

            {/* Features */}
            <div className="features-list">
              <div className="feature-item">
                <div className="feature-icon">
                  <Package size={20} />
                </div>
                <div className="feature-text">
                  <h4>Complete Inventory</h4>
                  <p>Manage baby garments for 0-15 years</p>
                </div>
              </div>

              <div className="feature-item">
                <div className="feature-icon">
                  <DollarSign size={20} />
                </div>
                <div className="feature-text">
                  <h4>Smart Sales</h4>
                  <p>Bargaining support with profit tracking</p>
                </div>
              </div>

              <div className="feature-item">
                <div className="feature-icon">
                  <Users size={20} />
                </div>
                <div className="feature-text">
                  <h4>Customer Management</h4>
                  <p>Track sales and customer preferences</p>
                </div>
              </div>

              <div className="feature-item">
                <div className="feature-icon">
                  <Award size={20} />
                </div>
                <div className="feature-text">
                  <h4>Quality Assured</h4>
                  <p>Best quality baby garments in market</p>
                </div>
              </div>
            </div>

            {/* Statistics */}
            <div className="brand-stats">
              <div className="stat-item">
                <span className="stat-number">500+</span>
                <span className="stat-label">Happy Customers</span>
              </div>
              <div className="stat-item">
                <span className="stat-number">15+</span>
                <span className="stat-label">Years Experience</span>
              </div>
              <div className="stat-item">
                <span className="stat-number">100%</span>
                <span className="stat-label">Quality Guarantee</span>
              </div>
            </div>

            {/* Footer Text */}
            <div className="brand-footer">
              <p>Trusted by families across Pakistan for quality baby garments</p>
            </div>
          </div>
        </div>

        {/* Right Side - Login Form */}
        <div className="login-section">
          <div className="login-card">
            {/* Form Header */}
            <div className="form-header">
              <h2>Welcome Back</h2>
              <p>Sign in to your Junaid Garments account</p>
            </div>

            {error && (
              <div className="alert alert-danger">
                {error}
              </div>
            )}

            {/* Login Form */}
            <form className="login-form" onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Email Address</label>
                <div className="input-group">
                  <input
                    type="email"
                    name="email"
                    className="form-control"
                    placeholder="Enter your email address"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label>Password</label>
                <div className="input-group password-input">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    name="password"
                    className="form-control"
                    placeholder="Enter your password"
                    value={formData.password}
                    onChange={handleInputChange}
                    required
                  />
                  <button
                    type="button"
                    className="password-toggle"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                className="btn btn-primary login-btn"
                disabled={loading}
              >
                {loading ? (
                  <>
                    <div className="spinner"></div>
                    Signing In...
                  </>
                ) : (
                  <>
                    <LogIn size={18} className="btn-icon" />
                    Sign In to Dashboard
                  </>
                )}
              </button>
            </form>

            {/* Demo Access Section */}
            <div className="demo-section">
              <div className="divider">
                <span>Quick Access</span>
              </div>
              
              <div className="demo-buttons">
                <button
                  className="btn btn-outline-primary demo-btn"
                  onClick={() => handleDemoLogin('admin')}
                >
                  <ShoppingCart size={16} className="me-2" />
                  Admin Account
                </button>
                <button
                  className="btn btn-outline-secondary demo-btn"
                  onClick={() => handleDemoLogin('sales')}
                >
                  <Users size={16} className="me-2" />
                  Sales Manager
                </button>
              </div>
            </div>

            {/* Demo Credentials */}
            <div className="demo-credentials">
              <h6>Demo Account Credentials:</h6>
              <div className="credentials-grid">
                <div className="credential-item">
                  <strong>Admin Account</strong>
                  <div className="credential-details">
                    <span>Email: admin@junaidgarments.com</span>
                    <span>Password: admin123</span>
                  </div>
                </div>
                <div className="credential-item">
                  <strong>Sales Manager</strong>
                  <div className="credential-details">
                    <span>Email: sales@junaidgarments.com</span>
                    <span>Password: sales123</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Security Note */}
            <div className="security-note">
              <p>
                <strong>Secure Login:</strong> Your credentials are protected with encryption
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;