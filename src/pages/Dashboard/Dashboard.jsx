import React, { useState, useEffect } from 'react';
import { 
  ShoppingBag, 
  Users, 
  DollarSign, 
  TrendingUp,
  Package,
  Calendar,
  ArrowUp,
  ArrowDown,
  Activity,
  CreditCard,
  FileText,
  Plus,
  RefreshCw,
  Download,
  ShoppingCart,
  AlertTriangle,
  CheckCircle,
  BarChart2
} from 'react-feather';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart as RechartsPieChart,
  Pie,
  Cell,
  AreaChart,
  Area
} from 'recharts';
import './Dashboard.css';

const Dashboard = () => {
  const [salesData, setSalesData] = useState([]);
  const [recentSales, setRecentSales] = useState([]);
  const [lowStockProducts, setLowStockProducts] = useState([]);
  const [expenses, setExpenses] = useState([]);
  const [reports, setReports] = useState([]);
  const [quickActions, setQuickActions] = useState([]);

  // Sample data - later we'll get from localStorage/backend
  useEffect(() => {
    // Sales data for charts
    const sampleSalesData = [
      { day: 'Mon', sales: 12500, profit: 4500, expenses: 2000 },
      { day: 'Tue', sales: 18900, profit: 6800, expenses: 2500 },
      { day: 'Wed', sales: 14200, profit: 5200, expenses: 1800 },
      { day: 'Thu', sales: 21000, profit: 7800, expenses: 3000 },
      { day: 'Fri', sales: 16800, profit: 6200, expenses: 2200 },
      { day: 'Sat', sales: 23500, profit: 8900, expenses: 3200 },
      { day: 'Sun', sales: 9800, profit: 3500, expenses: 1500 }
    ];

    // Category distribution for pie chart
    const categoryData = [
      { name: 'Baby Girl', value: 65, color: '#e83e8c' },
      { name: 'Baby Boy', value: 35, color: '#3498db' }
    ];

    // Recent sales
    const sampleRecentSales = [
      { id: 1, customer: 'Walk-in Customer', amount: 2450, items: 3, time: '10:30 AM', status: 'completed' },
      { id: 2, customer: 'Mrs. Ahmed', amount: 1850, items: 2, time: '11:15 AM', status: 'completed' },
      { id: 3, customer: 'Walk-in Customer', amount: 3200, items: 4, time: '12:45 PM', status: 'pending' },
      { id: 4, customer: 'Mr. Khan', amount: 1500, items: 2, time: '02:20 PM', status: 'completed' }
    ];

    // Low stock products
    const sampleLowStock = [
      { id: 1, name: 'Baby Girl Frock Pink', stock: 3, minStock: 10, category: 'Baby Girl' },
      { id: 2, name: 'Baby Boy Suit Blue', stock: 5, minStock: 12, category: 'Baby Boy' },
      { id: 3, name: 'Baby Girl Dress Red', stock: 2, minStock: 8, category: 'Baby Girl' }
    ];

    // Expenses data
    const sampleExpenses = [
      { id: 1, category: 'Rent', amount: 50000, date: '2024-12-01', status: 'paid' },
      { id: 2, category: 'Utilities', amount: 15000, date: '2024-12-05', status: 'paid' },
      { id: 3, category: 'Inventory', amount: 250000, date: '2024-12-10', status: 'pending' },
      { id: 4, category: 'Staff Salary', amount: 80000, date: '2024-12-15', status: 'paid' }
    ];

    // Reports data
    const sampleReports = [
      { id: 1, title: 'Monthly Sales Report', type: 'Sales', date: '2024-12-01', downloads: 45 },
      { id: 2, title: 'Inventory Analysis', type: 'Inventory', date: '2024-12-05', downloads: 23 },
      { id: 3, title: 'Customer Analytics', type: 'Customers', date: '2024-12-10', downloads: 67 },
      { id: 4, title: 'Profit & Loss Statement', type: 'Financial', date: '2024-12-15', downloads: 89 }
    ];

    // Quick Actions - Using only available icons
    const sampleQuickActions = [
      { id: 1, title: 'New Sale', icon: ShoppingCart, color: 'primary', link: '/sales' },
      { id: 2, title: 'Add Product', icon: Plus, color: 'success', link: '/products' },
      { id: 3, title: 'View Reports', icon: BarChart2, color: 'info', link: '/reports' },
      { id: 4, title: 'Manage Expenses', icon: CreditCard, color: 'warning', link: '/expenses' }
    ];

    setSalesData(sampleSalesData);
    setRecentSales(sampleRecentSales);
    setLowStockProducts(sampleLowStock);
    setExpenses(sampleExpenses);
    setReports(sampleReports);
    setQuickActions(sampleQuickActions);
  }, []);

  // Stats cards data - Using available icons only
  const stats = [
    {
      title: 'Today\'s Sales',
      value: '12,540 PKR',
      icon: ShoppingBag,
      color: 'primary',
      change: '+8%',
      trend: 'up',
      description: 'From yesterday'
    },
    {
      title: 'Total Profit',
      value: '4,820 PKR',
      icon: DollarSign,
      color: 'success',
      change: '+12%',
      trend: 'up',
      description: 'From yesterday'
    },
    {
      title: 'Monthly Expenses',
      value: '395,000 PKR',
      icon: CreditCard, // Using CreditCard instead of Wallet
      color: 'warning',
      change: '+5%',
      trend: 'up',
      description: 'From last month'
    },
    {
      title: 'Products Sold',
      value: '45',
      icon: Package,
      color: 'info',
      change: '+15%',
      trend: 'up',
      description: 'Today\'s count'
    }
  ];

  // Performance metrics
  const performanceMetrics = [
    { label: 'Sales Target', value: '85%', progress: 85, color: 'primary' },
    { label: 'Inventory Turnover', value: '2.8x', progress: 70, color: 'success' },
    { label: 'Customer Satisfaction', value: '94%', progress: 94, color: 'info' },
    { label: 'Expense Control', value: '78%', progress: 78, color: 'warning' }
  ];

  // COLORS for charts
  const COLORS = ['#3498db', '#e83e8c', '#f39c12', '#27ae60', '#9b59b6'];

  const totalSales = salesData.reduce((sum, day) => sum + day.sales, 0);
  const totalProfit = salesData.reduce((sum, day) => sum + day.profit, 0);
  const totalExpenses = expenses.reduce((sum, exp) => sum + exp.amount, 0);

  const categoryData = [
    { name: 'Baby Girl', value: 65, color: '#e83e8c' },
    { name: 'Baby Boy', value: 35, color: '#3498db' }
  ];

  // Quick action handler
  const handleQuickAction = (action) => {
    console.log('Quick action:', action.title);
    // Navigate to respective page
    if (action.title === 'New Sale') {
      handleNewSale();
    }
  };

  // Professional New Sale Function
  const handleNewSale = () => {
    // Create a professional sales modal or redirect to sales page
    console.log('Opening professional sales interface...');
    
    // You can implement a modal here or navigate to sales page
    // For now, we'll show an alert
    alert('Opening Professional Sales Interface...\n\nFeatures:\n• Product Selection Grid\n• Customer Management\n• Discount & Tax Calculation\n• Payment Processing\n• Invoice Generation');
    
    // In real implementation, you would:
    // 1. Open a sales modal
    // 2. Or navigate to /sales page
    // 3. Or open a sales grid component
  };

  // Download report
  const handleDownloadReport = (reportId) => {
    console.log('Downloading report:', reportId);
    // Implement download logic
  };

  // Refresh dashboard data
  const handleRefresh = () => {
    console.log('Refreshing dashboard data...');
    // Implement refresh logic
    window.location.reload();
  };

  return (
    <div className="dashboard-page fade-in">
      {/* Header */}
      <div className="dashboard-header">
        <div className="header-content">
          <div className="header-title">
            <Activity size={32} className="header-icon" />
            <div>
              <h1>Dashboard Overview</h1>
              <p className="header-subtitle">
                Welcome back! Here's what's happening with your store today.
              </p>
            </div>
          </div>
          <div className="header-actions">
            <button className="btn btn-outline" onClick={handleRefresh}>
              <RefreshCw size={16} className="me-2" />
              Refresh Data
            </button>
            <button className="btn btn-primary-custom" onClick={handleNewSale}>
              <ShoppingCart size={16} className="me-2" />
              New Sale
            </button>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="stats-grid">
        {stats.map((stat, index) => {
          const IconComponent = stat.icon;
          return (
            <div key={index} className={`stat-card ${stat.color}`}>
              <div className="stat-icon">
                <IconComponent size={24} />
              </div>
              <div className="stat-content">
                <h3 className="stat-value">{stat.value}</h3>
                <p className="stat-title">{stat.title}</p>
                <div className="stat-change">
                  <span className={`trend ${stat.trend}`}>
                    {stat.trend === 'up' ? <ArrowUp size={14} /> : <ArrowDown size={14} />}
                    {stat.change}
                  </span>
                  <span className="stat-description">{stat.description}</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Quick Actions */}
      <div className="quick-actions-section">
        <h3 className="section-title">Quick Actions</h3>
        <div className="quick-actions-grid">
          {quickActions.map((action) => {
            const IconComponent = action.icon;
            return (
              <button
                key={action.id}
                className={`quick-action-btn ${action.color}`}
                onClick={() => handleQuickAction(action)}
              >
                <div className="action-icon">
                  <IconComponent size={20} />
                </div>
                <span className="action-title">{action.title}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Charts Row */}
      <div className="charts-row">
        {/* Sales & Profit Chart */}
        <div className="chart-card main-chart">
          <div className="chart-header">
            <div>
              <h3>Sales & Profit Analytics</h3>
              <p>Weekly performance overview</p>
            </div>
            <div className="chart-actions">
              <select className="period-select">
                <option>Last 7 Days</option>
                <option>Last 30 Days</option>
                <option>Last 3 Months</option>
              </select>
            </div>
          </div>
          <div className="chart-container">
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={salesData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="day" stroke="#6c757d" />
                <YAxis stroke="#6c757d" />
                <Tooltip 
                  formatter={(value) => [`${value} PKR`, 'Amount']}
                  labelFormatter={(label) => `Day: ${label}`}
                />
                <Area 
                  type="monotone" 
                  dataKey="sales" 
                  stackId="1"
                  stroke="#3498db" 
                  fill="url(#colorSales)" 
                  fillOpacity={0.6}
                />
                <Area 
                  type="monotone" 
                  dataKey="profit" 
                  stackId="2"
                  stroke="#27ae60" 
                  fill="url(#colorProfit)" 
                  fillOpacity={0.6}
                />
                <defs>
                  <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3498db" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#3498db" stopOpacity={0.1}/>
                  </linearGradient>
                  <linearGradient id="colorProfit" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#27ae60" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#27ae60" stopOpacity={0.1}/>
                  </linearGradient>
                </defs>
              </AreaChart>
            </ResponsiveContainer>
          </div>
          <div className="chart-footer">
            <div className="chart-stats">
              <div className="chart-stat">
                <span className="stat-label">Total Sales</span>
                <span className="stat-value">{totalSales.toLocaleString()} PKR</span>
              </div>
              <div className="chart-stat">
                <span className="stat-label">Total Profit</span>
                <span className="stat-value">{totalProfit.toLocaleString()} PKR</span>
              </div>
              <div className="chart-stat">
                <span className="stat-label">Total Expenses</span>
                <span className="stat-value">{totalExpenses.toLocaleString()} PKR</span>
              </div>
            </div>
          </div>
        </div>

        {/* Category Distribution & Performance */}
        <div className="side-charts">
          {/* Category Distribution */}
          <div className="chart-card">
            <div className="chart-header">
              <h3>Category Distribution</h3>
              <p>Sales by product category</p>
            </div>
            <div className="chart-container">
              <ResponsiveContainer width="100%" height={200}>
                <RechartsPieChart>
                  <Pie
                    data={categoryData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {categoryData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(value) => [`${value}%`, 'Percentage']} />
                </RechartsPieChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Performance Metrics */}
          <div className="chart-card">
            <div className="chart-header">
              <h3>Performance Metrics</h3>
              <p>Key performance indicators</p>
            </div>
            <div className="performance-metrics">
              {performanceMetrics.map((metric, index) => (
                <div key={index} className="performance-metric">
                  <div className="metric-header">
                    <span className="metric-label">{metric.label}</span>
                    <span className="metric-value">{metric.value}</span>
                  </div>
                  <div className="progress-bar">
                    <div 
                      className={`progress-fill ${metric.color}`}
                      style={{ width: `${metric.progress}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Row - Multiple Sections */}
      <div className="bottom-row">
        {/* Recent Sales */}
        <div className="activity-card">
          <div className="card-header">
            <h3>Recent Sales</h3>
            <span className="badge">{recentSales.length} transactions</span>
          </div>
          <div className="activity-list">
            {recentSales.map((sale) => (
              <div key={sale.id} className="activity-item">
                <div className="activity-icon">
                  <ShoppingCart size={16} />
                </div>
                <div className="activity-content">
                  <div className="activity-title">
                    Sale to {sale.customer}
                  </div>
                  <div className="activity-details">
                    {sale.items} items • {sale.amount} PKR
                  </div>
                </div>
                <div className="activity-meta">
                  <span className="activity-time">{sale.time}</span>
                  <span className={`status-badge ${sale.status}`}>
                    {sale.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
          <div className="card-footer">
            <button className="view-all-btn" onClick={handleNewSale}>
              Create New Sale
            </button>
          </div>
        </div>

        {/* Expenses */}
        <div className="activity-card">
          <div className="card-header">
            <h3>Recent Expenses</h3>
            <span className="badge bg-warning">{expenses.length} items</span>
          </div>
          <div className="activity-list">
            {expenses.map((expense) => (
              <div key={expense.id} className="activity-item">
                <div className="activity-icon">
                  <CreditCard size={16} /> {/* Using CreditCard instead of Wallet */}
                </div>
                <div className="activity-content">
                  <div className="activity-title">
                    {expense.category}
                  </div>
                  <div className="activity-details">
                    {expense.amount.toLocaleString()} PKR
                  </div>
                </div>
                <div className="activity-meta">
                  <span className="activity-time">
                    {new Date(expense.date).toLocaleDateString()}
                  </span>
                  <span className={`status-badge ${expense.status}`}>
                    {expense.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
          <div className="card-footer">
            <button className="view-all-btn">
              Manage Expenses
            </button>
          </div>
        </div>

        {/* Reports */}
        <div className="activity-card">
          <div className="card-header">
            <h3>Recent Reports</h3>
            <span className="badge bg-info">{reports.length} reports</span>
          </div>
          <div className="activity-list">
            {reports.map((report) => (
              <div key={report.id} className="activity-item">
                <div className="activity-icon">
                  <FileText size={16} />
                </div>
                <div className="activity-content">
                  <div className="activity-title">
                    {report.title}
                  </div>
                  <div className="activity-details">
                    {report.type} • {report.downloads} downloads
                  </div>
                </div>
                <div className="activity-meta">
                  <span className="activity-time">
                    {new Date(report.date).toLocaleDateString()}
                  </span>
                  <button 
                    className="btn-icon download"
                    onClick={() => handleDownloadReport(report.id)}
                    title="Download Report"
                  >
                    <Download size={14} />
                  </button>
                </div>
              </div>
            ))}
          </div>
          <div className="card-footer">
            <button className="view-all-btn">
              View All Reports
            </button>
          </div>
        </div>
      </div>

      {/* Additional Row - Low Stock & System Status */}
      <div className="additional-row">
        {/* Low Stock Alert */}
        <div className="alert-card">
          <div className="card-header">
            <h3>Low Stock Alert</h3>
            <span className="badge bg-danger">{lowStockProducts.length} items</span>
          </div>
          <div className="alert-list">
            {lowStockProducts.map((product) => (
              <div key={product.id} className="alert-item">
                <div className="alert-icon">
                  <AlertTriangle size={16} />
                </div>
                <div className="alert-content">
                  <div className="alert-title">
                    {product.name}
                  </div>
                  <div className="alert-details">
                    Stock: {product.stock} • Min: {product.minStock} • {product.category}
                  </div>
                </div>
                <div className="alert-status">
                  <span className="stock-badge low">Low Stock</span>
                </div>
              </div>
            ))}
          </div>
          <div className="card-footer">
            <button className="view-all-btn">
              Manage Inventory
            </button>
          </div>
        </div>

        {/* System Status */}
        <div className="status-card">
          <div className="card-header">
            <h3>System Status</h3>
            <div className="status-indicator online">
              <div className="status-dot"></div>
              Online
            </div>
          </div>
          <div className="status-list">
            <div className="status-item">
              <CheckCircle size={16} className="text-success" />
              <span>Sales Module</span>
              <span className="status-badge success">Active</span>
            </div>
            <div className="status-item">
              <CheckCircle size={16} className="text-success" />
              <span>Inventory Management</span>
              <span className="status-badge success">Active</span>
            </div>
            <div className="status-item">
              <CheckCircle size={16} className="text-success" />
              <span>Reporting System</span>
              <span className="status-badge success">Active</span>
            </div>
            <div className="status-item">
              <CheckCircle size={16} className="text-success" />
              <span>User Management</span>
              <span className="status-badge success">Active</span>
            </div>
          </div>
          <div className="card-footer">
            <div className="system-stats">
              <div className="system-stat">
                <span>Uptime</span>
                <span className="stat-value">99.9%</span>
              </div>
              <div className="system-stat">
                <span>Response Time</span>
                <span className="stat-value">120ms</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Welcome Message for Empty State */}
      {salesData.length === 0 && (
        <div className="welcome-message">
          <div className="welcome-content">
            <Activity size={64} className="welcome-icon" />
            <h2>Welcome to Junaid Garments Dashboard!</h2>
            <p>Start by adding products and making sales to see your analytics here.</p>
            <div className="welcome-actions">
              <button className="btn btn-primary-custom" onClick={handleNewSale}>
                <ShoppingBag size={16} className="me-2" />
                Make Your First Sale
              </button>
              <button className="btn btn-outline-primary">
                <Package size={16} className="me-2" />
                Add Products
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;