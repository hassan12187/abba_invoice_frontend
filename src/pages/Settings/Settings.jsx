import React, { useState, useEffect } from 'react';
import { 
  Settings as SettingsIcon,
  Save,
  User,
  Bell,
  Shield,
  Database,
  CreditCard,
  Printer,
  DollarSign,
  Package,
  ShoppingCart,
  RefreshCw
} from 'react-feather';
import { Alert, Badge } from 'react-bootstrap';
import './Settings.css';

const Settings = () => {
  const [activeTab, setActiveTab] = useState('general');
  const [settings, setSettings] = useState({});
  const [isSaving, setIsSaving] = useState(false);
  const [saveMessage, setSaveMessage] = useState('');

  // Load settings from localStorage
  useEffect(() => {
    const savedSettings = JSON.parse(localStorage.getItem('appSettings') || '{}');
    setSettings(savedSettings);
  }, []);

  // Initialize default settings if not exists
  const defaultSettings = {
    // General Settings
    shopName: 'Junaid Garments',
    shopAddress: 'Local Market, Pakistan',
    shopPhone: '+92 300 1234567',
    currency: 'PKR',
    language: 'en',
    
    // Business Settings
    taxRate: 0,
    enableTax: false,
    profitMargin: 20,
    autoBackup: true,
    
    // Invoice Settings
    invoicePrefix: 'INV',
    invoiceFooter: 'Thank you for your business!',
    printAutomatically: false,
    showProfitOnInvoice: false,
    
    // Notification Settings
    lowStockAlert: true,
    lowStockThreshold: 5,
    dailyReport: true,
    salesNotifications: true,
    
    // Security Settings
    autoLogout: true,
    logoutTime: 30,
    requirePassword: false
  };

  // Merge with default settings
  const currentSettings = { ...defaultSettings, ...settings };

  // Handle input changes
  const handleInputChange = (section, field, value) => {
    setSettings(prev => ({
      ...prev,
      [field]: value
    }));
  };

  // Handle toggle changes
  const handleToggleChange = (section, field) => {
    setSettings(prev => ({
      ...prev,
      [field]: !currentSettings[field]
    }));
  };

  // Save settings
  const saveSettings = () => {
    setIsSaving(true);
    
    // Simulate API call
    setTimeout(() => {
      localStorage.setItem('appSettings', JSON.stringify(settings));
      setIsSaving(false);
      setSaveMessage('Settings saved successfully!');
      
      setTimeout(() => {
        setSaveMessage('');
      }, 3000);
    }, 1000);
  };

  // Reset to defaults
  const resetToDefaults = () => {
    if (window.confirm('Are you sure you want to reset all settings to default? This action cannot be undone.')) {
      setSettings({});
      localStorage.removeItem('appSettings');
      setSaveMessage('Settings reset to defaults!');
      
      setTimeout(() => {
        setSaveMessage('');
      }, 3000);
    }
  };

  // Settings tabs
  const tabs = [
    { id: 'general', label: 'General', icon: ShoppingCart },
    { id: 'business', label: 'Business', icon: DollarSign },
    { id: 'invoice', label: 'Invoice', icon: Printer },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'security', label: 'Security', icon: Shield },
    { id: 'backup', label: 'Backup', icon: Database }
  ];

  return (
    <div className="settings-page fade-in">
      {/* Header */}
      <div className="settings-header">
        <div className="header-content">
          <div className="header-title">
            <SettingsIcon size={32} className="header-icon" />
            <div>
              <h1>Settings & Configuration</h1>
              <p className="header-subtitle">
                Manage your shop settings and preferences
              </p>
            </div>
          </div>
          <div className="header-actions">
            <button 
              className="btn btn-outline-secondary"
              onClick={resetToDefaults}
              disabled={isSaving}
            >
              <RefreshCw size={16} className="me-2" />
              Reset Defaults
            </button>
            <button 
              className="btn btn-primary"
              onClick={saveSettings}
              disabled={isSaving}
            >
              {isSaving ? (
                <>
                  <RefreshCw size={16} className="me-2 spinning" />
                  Saving...
                </>
              ) : (
                <>
                  <Save size={16} className="me-2" />
                  Save Changes
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Save Message */}
      {saveMessage && (
        <Alert variant="success" className="save-alert">
          {saveMessage}
        </Alert>
      )}

      <div className="settings-content">
        {/* Sidebar Tabs */}
        <div className="settings-sidebar">
          <div className="sidebar-header">
            <h3>Settings</h3>
          </div>
          <nav className="settings-nav">
            {tabs.map(tab => {
              const IconComponent = tab.icon;
              return (
                <button
                  key={tab.id}
                  className={`nav-item ${activeTab === tab.id ? 'active' : ''}`}
                  onClick={() => setActiveTab(tab.id)}
                >
                  <IconComponent size={18} className="nav-icon" />
                  <span className="nav-label">{tab.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        {/* Settings Content */}
        <div className="settings-main">
          {/* General Settings */}
          {activeTab === 'general' && (
            <div className="settings-section">
              <div className="section-header">
                <ShoppingCart size={20} className="section-icon" />
                <div>
                  <h3>General Settings</h3>
                  <p>Basic shop information and preferences</p>
                </div>
              </div>

              <div className="settings-grid">
                <div className="setting-group">
                  <label>Shop Name</label>
                  <input
                    type="text"
                    className="form-control form-control-custom"
                    value={settings.shopName || currentSettings.shopName}
                    onChange={(e) => handleInputChange('general', 'shopName', e.target.value)}
                    placeholder="Enter your shop name"
                  />
                </div>

                <div className="setting-group">
                  <label>Shop Address</label>
                  <textarea
                    className="form-control form-control-custom"
                    value={settings.shopAddress || currentSettings.shopAddress}
                    onChange={(e) => handleInputChange('general', 'shopAddress', e.target.value)}
                    placeholder="Enter your shop address"
                    rows="3"
                  />
                </div>

                <div className="setting-group">
                  <label>Phone Number</label>
                  <input
                    type="text"
                    className="form-control form-control-custom"
                    value={settings.shopPhone || currentSettings.shopPhone}
                    onChange={(e) => handleInputChange('general', 'shopPhone', e.target.value)}
                    placeholder="+92 300 1234567"
                  />
                </div>

                <div className="setting-group">
                  <label>Currency</label>
                  <select
                    className="form-control form-control-custom"
                    value={settings.currency || currentSettings.currency}
                    onChange={(e) => handleInputChange('general', 'currency', e.target.value)}
                  >
                    <option value="PKR">Pakistani Rupee (PKR)</option>
                    <option value="USD">US Dollar (USD)</option>
                    <option value="EUR">Euro (EUR)</option>
                  </select>
                </div>

                <div className="setting-group">
                  <label>Language</label>
                  <select
                    className="form-control form-control-custom"
                    value={settings.language || currentSettings.language}
                    onChange={(e) => handleInputChange('general', 'language', e.target.value)}
                  >
                    <option value="en">English</option>
                    <option value="ur">Urdu</option>
                  </select>
                </div>
              </div>
            </div>
          )}

          {/* Business Settings */}
          {activeTab === 'business' && (
            <div className="settings-section">
              <div className="section-header">
                <DollarSign size={20} className="section-icon" />
                <div>
                  <h3>Business Settings</h3>
                  <p>Configure your business rules and calculations</p>
                </div>
              </div>

              <div className="settings-grid">
                <div className="setting-group">
                  <div className="toggle-setting">
                    <div className="toggle-info">
                      <label>Enable Tax Calculation</label>
                      <p>Add tax calculation to sales and invoices</p>
                    </div>
                    <label className="toggle-switch">
                      <input
                        type="checkbox"
                        checked={settings.enableTax !== undefined ? settings.enableTax : currentSettings.enableTax}
                        onChange={() => handleToggleChange('business', 'enableTax')}
                      />
                      <span className="slider"></span>
                    </label>
                  </div>
                </div>

                {currentSettings.enableTax && (
                  <div className="setting-group">
                    <label>Tax Rate (%)</label>
                    <input
                      type="number"
                      className="form-control form-control-custom"
                      value={settings.taxRate || currentSettings.taxRate}
                      onChange={(e) => handleInputChange('business', 'taxRate', parseFloat(e.target.value) || 0)}
                      min="0"
                      max="100"
                      step="0.1"
                    />
                  </div>
                )}

                <div className="setting-group">
                  <label>Default Profit Margin (%)</label>
                  <input
                    type="number"
                    className="form-control form-control-custom"
                    value={settings.profitMargin || currentSettings.profitMargin}
                    onChange={(e) => handleInputChange('business', 'profitMargin', parseFloat(e.target.value) || 0)}
                    min="1"
                    max="100"
                  />
                  <small className="setting-help">
                    Default profit margin for new products
                  </small>
                </div>

                <div className="setting-group">
                  <div className="toggle-setting">
                    <div className="toggle-info">
                      <label>Automatic Backup</label>
                      <p>Automatically backup data daily</p>
                    </div>
                    <label className="toggle-switch">
                      <input
                        type="checkbox"
                        checked={settings.autoBackup !== undefined ? settings.autoBackup : currentSettings.autoBackup}
                        onChange={() => handleToggleChange('business', 'autoBackup')}
                      />
                      <span className="slider"></span>
                    </label>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Invoice Settings */}
          {activeTab === 'invoice' && (
            <div className="settings-section">
              <div className="section-header">
                <Printer size={20} className="section-icon" />
                <div>
                  <h3>Invoice Settings</h3>
                  <p>Customize invoice appearance and behavior</p>
                </div>
              </div>

              <div className="settings-grid">
                <div className="setting-group">
                  <label>Invoice Prefix</label>
                  <input
                    type="text"
                    className="form-control form-control-custom"
                    value={settings.invoicePrefix || currentSettings.invoicePrefix}
                    onChange={(e) => handleInputChange('invoice', 'invoicePrefix', e.target.value)}
                    placeholder="INV"
                  />
                  <small className="setting-help">
                    Prefix for invoice numbers (e.g., INV-001)
                  </small>
                </div>

                <div className="setting-group">
                  <label>Invoice Footer Text</label>
                  <textarea
                    className="form-control form-control-custom"
                    value={settings.invoiceFooter || currentSettings.invoiceFooter}
                    onChange={(e) => handleInputChange('invoice', 'invoiceFooter', e.target.value)}
                    placeholder="Thank you for your business!"
                    rows="3"
                  />
                </div>

                <div className="setting-group">
                  <div className="toggle-setting">
                    <div className="toggle-info">
                      <label>Auto Print Invoice</label>
                      <p>Automatically print invoice after sale</p>
                    </div>
                    <label className="toggle-switch">
                      <input
                        type="checkbox"
                        checked={settings.printAutomatically !== undefined ? settings.printAutomatically : currentSettings.printAutomatically}
                        onChange={() => handleToggleChange('invoice', 'printAutomatically')}
                      />
                      <span className="slider"></span>
                    </label>
                  </div>
                </div>

                <div className="setting-group">
                  <div className="toggle-setting">
                    <div className="toggle-info">
                      <label>Show Profit on Invoice</label>
                      <p>Display profit margin on customer invoice</p>
                    </div>
                    <label className="toggle-switch">
                      <input
                        type="checkbox"
                        checked={settings.showProfitOnInvoice !== undefined ? settings.showProfitOnInvoice : currentSettings.showProfitOnInvoice}
                        onChange={() => handleToggleChange('invoice', 'showProfitOnInvoice')}
                      />
                      <span className="slider"></span>
                    </label>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Notification Settings */}
          {activeTab === 'notifications' && (
            <div className="settings-section">
              <div className="section-header">
                <Bell size={20} className="section-icon" />
                <div>
                  <h3>Notification Settings</h3>
                  <p>Manage alerts and notifications</p>
                </div>
              </div>

              <div className="settings-grid">
                <div className="setting-group">
                  <div className="toggle-setting">
                    <div className="toggle-info">
                      <label>Low Stock Alerts</label>
                      <p>Get notified when products are running low</p>
                    </div>
                    <label className="toggle-switch">
                      <input
                        type="checkbox"
                        checked={settings.lowStockAlert !== undefined ? settings.lowStockAlert : currentSettings.lowStockAlert}
                        onChange={() => handleToggleChange('notifications', 'lowStockAlert')}
                      />
                      <span className="slider"></span>
                    </label>
                  </div>
                </div>

                {currentSettings.lowStockAlert && (
                  <div className="setting-group">
                    <label>Low Stock Threshold</label>
                    <input
                      type="number"
                      className="form-control form-control-custom"
                      value={settings.lowStockThreshold || currentSettings.lowStockThreshold}
                      onChange={(e) => handleInputChange('notifications', 'lowStockThreshold', parseInt(e.target.value) || 0)}
                      min="1"
                    />
                    <small className="setting-help">
                      Alert when stock falls below this number
                    </small>
                  </div>
                )}

                <div className="setting-group">
                  <div className="toggle-setting">
                    <div className="toggle-info">
                      <label>Daily Sales Report</label>
                      <p>Receive daily sales summary</p>
                    </div>
                    <label className="toggle-switch">
                      <input
                        type="checkbox"
                        checked={settings.dailyReport !== undefined ? settings.dailyReport : currentSettings.dailyReport}
                        onChange={() => handleToggleChange('notifications', 'dailyReport')}
                      />
                      <span className="slider"></span>
                    </label>
                  </div>
                </div>

                <div className="setting-group">
                  <div className="toggle-setting">
                    <div className="toggle-info">
                      <label>Sales Notifications</label>
                      <p>Real-time notifications for new sales</p>
                    </div>
                    <label className="toggle-switch">
                      <input
                        type="checkbox"
                        checked={settings.salesNotifications !== undefined ? settings.salesNotifications : currentSettings.salesNotifications}
                        onChange={() => handleToggleChange('notifications', 'salesNotifications')}
                      />
                      <span className="slider"></span>
                    </label>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Security Settings */}
          {activeTab === 'security' && (
            <div className="settings-section">
              <div className="section-header">
                <Shield size={20} className="section-icon" />
                <div>
                  <h3>Security Settings</h3>
                  <p>Manage application security and access</p>
                </div>
              </div>

              <div className="settings-grid">
                <div className="setting-group">
                  <div className="toggle-setting">
                    <div className="toggle-info">
                      <label>Auto Logout</label>
                      <p>Automatically logout after inactivity</p>
                    </div>
                    <label className="toggle-switch">
                      <input
                        type="checkbox"
                        checked={settings.autoLogout !== undefined ? settings.autoLogout : currentSettings.autoLogout}
                        onChange={() => handleToggleChange('security', 'autoLogout')}
                      />
                      <span className="slider"></span>
                    </label>
                  </div>
                </div>

                {currentSettings.autoLogout && (
                  <div className="setting-group">
                    <label>Auto Logout Time (minutes)</label>
                    <input
                      type="number"
                      className="form-control form-control-custom"
                      value={settings.logoutTime || currentSettings.logoutTime}
                      onChange={(e) => handleInputChange('security', 'logoutTime', parseInt(e.target.value) || 0)}
                      min="1"
                      max="120"
                    />
                  </div>
                )}

                <div className="setting-group">
                  <div className="toggle-setting">
                    <div className="toggle-info">
                      <label>Password Protection</label>
                      <p>Require password for sensitive actions</p>
                    </div>
                    <label className="toggle-switch">
                      <input
                        type="checkbox"
                        checked={settings.requirePassword !== undefined ? settings.requirePassword : currentSettings.requirePassword}
                        onChange={() => handleToggleChange('security', 'requirePassword')}
                      />
                      <span className="slider"></span>
                    </label>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Backup Settings */}
          {activeTab === 'backup' && (
            <div className="settings-section">
              <div className="section-header">
                <Database size={20} className="section-icon" />
                <div>
                  <h3>Backup & Data Management</h3>
                  <p>Manage your data backup and recovery</p>
                </div>
              </div>

              <div className="settings-grid">
                <div className="setting-group full-width">
                  <div className="backup-actions">
                    <button className="btn btn-outline-primary">
                      <Database size={16} className="me-2" />
                      Create Backup
                    </button>
                    <button className="btn btn-outline-secondary">
                      <RefreshCw size={16} className="me-2" />
                      Restore Backup
                    </button>
                    <button className="btn btn-outline-danger">
                      <Trash2 size={16} className="me-2" />
                      Clear All Data
                    </button>
                  </div>
                </div>

                <div className="setting-group full-width">
                  <div className="data-stats">
                    <h4>Data Statistics</h4>
                    <div className="stats-grid">
                      <div className="stat-item">
                        <span className="stat-label">Products</span>
                        <span className="stat-value">
                          {JSON.parse(localStorage.getItem('products') || '[]').length}
                        </span>
                      </div>
                      <div className="stat-item">
                        <span className="stat-label">Invoices</span>
                        <span className="stat-value">
                          {JSON.parse(localStorage.getItem('invoices') || '[]').length}
                        </span>
                      </div>
                      <div className="stat-item">
                        <span className="stat-label">Expenses</span>
                        <span className="stat-value">
                          {JSON.parse(localStorage.getItem('expenses') || '[]').length}
                        </span>
                      </div>
                      <div className="stat-item">
                        <span className="stat-label">Last Backup</span>
                        <span className="stat-value">Never</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// Missing icons
const Trash2 = ({ size, className }) => (
  <svg width={size} height={size} className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <polyline points="3 6 5 6 21 6"></polyline>
    <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
  </svg>
);

export default Settings;