import React, { useState, useEffect, useRef } from 'react';
import { 
  BarChart, 
  PieChart,
  TrendingUp,
  Download,
  Filter,
  Calendar,
  DollarSign,
  ShoppingBag,
  Users,
  Package
} from 'react-feather';
import {
  BarChart as ReBarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart as RePieChart,
  Pie,
  Cell,
  LineChart,
  Line,
  Legend
} from 'recharts';
import { useReactToPrint } from 'react-to-print';
import './Reports.css';

const Reports = () => {
  const [dateRange, setDateRange] = useState({
    start: new Date(new Date().setDate(new Date().getDate() - 7)).toISOString().split('T')[0],
    end: new Date().toISOString().split('T')[0]
  });
  const [reportType, setReportType] = useState('daily');
  const [salesData, setSalesData] = useState([]);
  const [profitData, setProfitData] = useState([]);
  const [categoryData, setCategoryData] = useState([]);
  const [summary, setSummary] = useState({
    totalSales: 0,
    totalProfit: 0,
    totalItems: 0,
    totalInvoices: 0,
    avgSale: 0,
    avgProfit: 0
  });
  const [recentInvoices, setRecentInvoices] = useState([]);
  const [loading, setLoading] = useState(true);

  const reportRef = useRef();

  // Load data from localStorage
  useEffect(() => {
    loadReportData();
  }, [dateRange, reportType]);

  const loadReportData = () => {
    setLoading(true);
    
    try {
      // Get invoices from localStorage with safe parsing
      const invoices = JSON.parse(localStorage.getItem('invoices') || '[]');
      
      console.log('Loaded invoices:', invoices); // Debug log

      // Filter invoices by date range
      const filteredInvoices = invoices.filter(invoice => {
        if (!invoice || !invoice.date) return false;
        
        try {
          const invoiceDate = new Date(invoice.date.split(',')[0]);
          const startDate = new Date(dateRange.start);
          const endDate = new Date(dateRange.end);
          return invoiceDate >= startDate && invoiceDate <= endDate;
        } catch (error) {
          console.error('Error parsing invoice date:', error);
          return false;
        }
      });

      console.log('Filtered invoices:', filteredInvoices); // Debug log

      // Calculate summary with safe defaults
      const totalSales = filteredInvoices.reduce((sum, inv) => {
        if (!inv || !inv.totals) return sum;
        return sum + (inv.totals.subtotal || 0);
      }, 0);

      const totalProfit = filteredInvoices.reduce((sum, inv) => {
        if (!inv || !inv.totals) return sum;
        return sum + (inv.totals.totalProfit || 0);
      }, 0);

      const totalItems = filteredInvoices.reduce((sum, inv) => {
        if (!inv || !inv.totals) return sum;
        return sum + (inv.totals.totalItems || 0);
      }, 0);

      const totalInvoices = filteredInvoices.length;

      setSummary({
        totalSales,
        totalProfit,
        totalItems,
        totalInvoices,
        avgSale: totalInvoices > 0 ? totalSales / totalInvoices : 0,
        avgProfit: totalInvoices > 0 ? totalProfit / totalInvoices : 0
      });

      // Generate sales data for charts
      const salesByDate = {};
      filteredInvoices.forEach(invoice => {
        if (!invoice || !invoice.date) return;
        
        try {
          const date = invoice.date.split(',')[0];
          if (!salesByDate[date]) {
            salesByDate[date] = { date, sales: 0, profit: 0, invoices: 0 };
          }
          salesByDate[date].sales += (invoice.totals?.subtotal || 0);
          salesByDate[date].profit += (invoice.totals?.totalProfit || 0);
          salesByDate[date].invoices += 1;
        } catch (error) {
          console.error('Error processing invoice:', error);
        }
      });

      const chartData = Object.values(salesByDate).sort((a, b) => new Date(a.date) - new Date(b.date));
      setSalesData(chartData);

      // Generate category data
      const categorySales = {};
      filteredInvoices.forEach(invoice => {
        if (!invoice || !invoice.items) return;
        
        invoice.items.forEach(item => {
          if (!item) return;
          const category = item.category || 'Other';
          if (!categorySales[category]) {
            categorySales[category] = 0;
          }
          categorySales[category] += (item.sellingPrice || 0) * (item.quantity || 0);
        });
      });

      const categoryChartData = Object.entries(categorySales).map(([name, value]) => ({
        name,
        value: Math.round(value)
      }));
      setCategoryData(categoryChartData);

      // Profit trend data
      const profitChartData = chartData.map(day => ({
        date: new Date(day.date).toLocaleDateString('en-PK', { day: 'numeric', month: 'short' }),
        profit: day.profit,
        sales: day.sales
      }));
      setProfitData(profitChartData);

      // Recent invoices
      setRecentInvoices(filteredInvoices.slice(-5).reverse());
    } catch (error) {
      console.error('Error loading report data:', error);
      // Set default empty data
      setSalesData([]);
      setCategoryData([]);
      setProfitData([]);
      setRecentInvoices([]);
      setSummary({
        totalSales: 0,
        totalProfit: 0,
        totalItems: 0,
        totalInvoices: 0,
        avgSale: 0,
        avgProfit: 0
      });
    } finally {
      setLoading(false);
    }
  };

  // Print report
  const handlePrint = useReactToPrint({
    content: () => reportRef.current,
    documentTitle: `Junaid-Garments-Report-${dateRange.start}-to-${dateRange.end}`,
  });

  // Export to CSV
  const exportToCSV = () => {
    const headers = ['Date', 'Sales (PKR)', 'Profit (PKR)', 'Invoices Count'];
    const csvData = salesData.map(row => [
      row.date,
      row.sales,
      row.profit,
      row.invoices
    ]);

    const csvContent = [
      headers.join(','),
      ...csvData.map(row => row.join(','))
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `sales-report-${dateRange.start}-to-${dateRange.end}.csv`;
    link.click();
    window.URL.revokeObjectURL(url);
  };

  // Summary cards data
  const summaryCards = [
    {
      title: 'Total Sales',
      value: `PKR ${summary.totalSales?.toLocaleString() || '0'}`,
      icon: DollarSign,
      color: 'primary',
      description: 'Total revenue generated'
    },
    {
      title: 'Total Profit',
      value: `PKR ${summary.totalProfit?.toLocaleString() || '0'}`,
      icon: TrendingUp,
      color: 'success',
      description: 'Net profit earned'
    },
    {
      title: 'Items Sold',
      value: summary.totalItems?.toLocaleString() || '0',
      icon: Package,
      color: 'warning',
      description: 'Total products sold'
    },
    {
      title: 'Invoices',
      value: summary.totalInvoices?.toLocaleString() || '0',
      icon: ShoppingBag,
      color: 'info',
      description: 'Number of transactions'
    }
  ];

  // COLORS for charts
  const COLORS = ['#3498db', '#e83e8c', '#f39c12', '#27ae60', '#9b59b6'];

  return (
    <div className="reports-page fade-in">
      {/* Header */}
      <div className="reports-header">
        <div className="header-content">
          <div className="header-title">
            <BarChart size={32} className="header-icon" />
            <div>
              <h1>Sales Reports & Analytics</h1>
              <p className="header-subtitle">
                Analyze your sales performance and profit margins
              </p>
            </div>
          </div>
          <div className="header-actions">
            <button className="btn btn-outline-primary" onClick={exportToCSV}>
              <Download size={16} className="me-2" />
              Export CSV
            </button>
            <button className="btn btn-primary" onClick={handlePrint}>
              <Download size={16} className="me-2" />
              Print Report
            </button>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="filters-section">
        <div className="section-card">
          <div className="filters-header">
            <Filter size={20} className="section-icon" />
            <h3>Report Filters</h3>
          </div>
          <div className="filters-content">
            <div className="filter-group">
              <label>Date Range</label>
              <div className="date-inputs">
                <div className="date-input">
                  <Calendar size={16} className="date-icon" />
                  <input
                    type="date"
                    value={dateRange.start}
                    onChange={(e) => setDateRange(prev => ({ ...prev, start: e.target.value }))}
                  />
                </div>
                <span className="date-separator">to</span>
                <div className="date-input">
                  <Calendar size={16} className="date-icon" />
                  <input
                    type="date"
                    value={dateRange.end}
                    onChange={(e) => setDateRange(prev => ({ ...prev, end: e.target.value }))}
                  />
                </div>
              </div>
            </div>
            <div className="filter-group">
              <label>Report Type</label>
              <select 
                className="form-control form-control-custom"
                value={reportType}
                onChange={(e) => setReportType(e.target.value)}
              >
                <option value="daily">Daily Report</option>
                <option value="weekly">Weekly Report</option>
                <option value="monthly">Monthly Report</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {loading ? (
        <div className="loading-section">
          <div className="loading-spinner-large"></div>
          <p>Loading report data...</p>
        </div>
      ) : (
        <div className="report-content" ref={reportRef}>
          {/* Summary Cards */}
          <div className="summary-grid">
            {summaryCards.map((card, index) => {
              const IconComponent = card.icon;
              return (
                <div key={index} className={`summary-card ${card.color}`}>
                  <div className="summary-icon">
                    <IconComponent size={24} />
                  </div>
                  <div className="summary-content">
                    <h3 className="summary-value">{card.value}</h3>
                    <p className="summary-title">{card.title}</p>
                    <p className="summary-description">{card.description}</p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Charts Row */}
          <div className="charts-row">
            {/* Sales & Profit Chart */}
            <div className="chart-card">
              <div className="chart-header">
                <h3>Sales & Profit Trend</h3>
                <p>Daily performance overview</p>
              </div>
              <div className="chart-container">
                {profitData.length > 0 ? (
                  <ResponsiveContainer width="100%" height={300}>
                    <LineChart data={profitData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                      <XAxis dataKey="date" stroke="#6c757d" />
                      <YAxis stroke="#6c757d" />
                      <Tooltip 
                        formatter={(value) => [`PKR ${Number(value).toLocaleString()}`, 'Amount']}
                      />
                      <Legend />
                      <Line 
                        type="monotone" 
                        dataKey="sales" 
                        name="Sales" 
                        stroke="#3498db" 
                        strokeWidth={2}
                        dot={{ fill: '#3498db' }}
                      />
                      <Line 
                        type="monotone" 
                        dataKey="profit" 
                        name="Profit" 
                        stroke="#27ae60" 
                        strokeWidth={2}
                        dot={{ fill: '#27ae60' }}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                ) : (
                  <div className="chart-empty">
                    <BarChart size={48} className="empty-icon" />
                    <p>No sales data available</p>
                    <small>Start making sales to see analytics</small>
                  </div>
                )}
              </div>
            </div>

            {/* Category Distribution */}
            <div className="chart-card">
              <div className="chart-header">
                <h3>Sales by Category</h3>
                <p>Revenue distribution</p>
              </div>
              <div className="chart-container">
                {categoryData.length > 0 ? (
                  <ResponsiveContainer width="100%" height={300}>
                    <RePieChart>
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
                          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                      </Pie>
                      <Tooltip formatter={(value) => [`PKR ${Number(value).toLocaleString()}`, 'Sales']} />
                    </RePieChart>
                  </ResponsiveContainer>
                ) : (
                  <div className="chart-empty">
                    <PieChart size={48} className="empty-icon" />
                    <p>No category data</p>
                    <small>Add products and make sales</small>
                  </div>
                )}
              </div>
              {categoryData.length > 0 && (
                <div className="chart-footer">
                  <div className="category-legend">
                    {categoryData.map((entry, index) => (
                      <div key={entry.name} className="legend-item">
                        <div 
                          className="legend-color" 
                          style={{ backgroundColor: COLORS[index % COLORS.length] }}
                        ></div>
                        <span>{entry.name}: PKR {entry.value.toLocaleString()}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Detailed Sales Table */}
          <div className="details-section">
            <div className="section-card">
              <div className="section-header">
                <ShoppingBag size={20} className="section-icon" />
                <h3>Daily Sales Details</h3>
                <span className="badge bg-primary">
                  {salesData.length} day{salesData.length !== 1 ? 's' : ''}
                </span>
              </div>
              <div className="table-responsive">
                {salesData.length > 0 ? (
                  <table className="table sales-table">
                    <thead>
                      <tr>
                        <th>Date</th>
                        <th>Sales (PKR)</th>
                        <th>Profit (PKR)</th>
                        <th>Invoices</th>
                        <th>Avg. Sale</th>
                        <th>Profit Margin</th>
                      </tr>
                    </thead>
                    <tbody>
                      {salesData.map((day, index) => (
                        <tr key={index}>
                          <td>
                            <strong>
                              {new Date(day.date).toLocaleDateString('en-PK', { 
                                day: 'numeric', 
                                month: 'short',
                                year: 'numeric'
                              })}
                            </strong>
                          </td>
                          <td className="sales-amount">
                            {day.sales.toLocaleString()} PKR
                          </td>
                          <td className="profit-amount">
                            {day.profit.toLocaleString()} PKR
                          </td>
                          <td>
                            <span className="invoice-count">
                              {day.invoices}
                            </span>
                          </td>
                          <td>
                            {day.invoices > 0 ? (day.sales / day.invoices).toLocaleString('en-PK', {
                              minimumFractionDigits: 0,
                              maximumFractionDigits: 0
                            }) : 0} PKR
                          </td>
                          <td>
                            <span className={`profit-margin ${day.sales > 0 ? (day.profit / day.sales * 100) >= 20 ? 'high' : 'medium' : 'low'}`}>
                              {day.sales > 0 ? ((day.profit / day.sales) * 100).toFixed(1) : 0}%
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                    <tfoot>
                      <tr className="table-total">
                        <td><strong>Total</strong></td>
                        <td><strong>{summary.totalSales?.toLocaleString()} PKR</strong></td>
                        <td><strong>{summary.totalProfit?.toLocaleString()} PKR</strong></td>
                        <td><strong>{summary.totalInvoices}</strong></td>
                        <td><strong>{summary.avgSale?.toLocaleString('en-PK', { 
                          minimumFractionDigits: 0,
                          maximumFractionDigits: 0
                        })} PKR</strong></td>
                        <td>
                          <strong className={`profit-margin ${summary.totalSales > 0 ? (summary.totalProfit / summary.totalSales * 100) >= 20 ? 'high' : 'medium' : 'low'}`}>
                            {summary.totalSales > 0 ? ((summary.totalProfit / summary.totalSales) * 100).toFixed(1) : 0}%
                          </strong>
                        </td>
                      </tr>
                    </tfoot>
                  </table>
                ) : (
                  <div className="empty-state">
                    <BarChart size={48} className="empty-icon" />
                    <h4>No sales data found</h4>
                    <p>No sales records available for the selected date range</p>
                    <small>Make some sales first to generate reports</small>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Recent Invoices */}
          {recentInvoices.length > 0 && (
            <div className="recent-section">
              <div className="section-card">
                <div className="section-header">
                  <ShoppingBag size={20} className="section-icon" />
                  <h3>Recent Invoices</h3>
                  <span className="badge bg-primary">
                    {recentInvoices.length} invoice{recentInvoices.length !== 1 ? 's' : ''}
                  </span>
                </div>
                <div className="invoices-list">
                  {recentInvoices.map((invoice, index) => (
                    <div key={index} className="invoice-item">
                      <div className="invoice-info">
                        <div className="invoice-header">
                          <span className="invoice-id">{invoice.id || `INV-${index + 1}`}</span>
                          <span className="invoice-date">{invoice.date || 'Unknown Date'}</span>
                        </div>
                        <div className="invoice-details">
                          <span className="customer-name">{invoice.customer?.name || 'Walk-in Customer'}</span>
                          <span className="invoice-amount">{(invoice.totals?.subtotal || 0).toLocaleString()} PKR</span>
                        </div>
                        <div className="invoice-footer">
                          <span className="items-count">{invoice.totals?.totalItems || 0} items</span>
                          <span className="profit-amount">Profit: {(invoice.totals?.totalProfit || 0).toLocaleString()} PKR</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Report Footer */}
          <div className="report-footer">
            <div className="report-meta">
              <p>
                <strong>Report Generated:</strong> {new Date().toLocaleString('en-PK')}
              </p>
              <p>
                <strong>Date Range:</strong> {new Date(dateRange.start).toLocaleDateString('en-PK')} to {new Date(dateRange.end).toLocaleDateString('en-PK')}
              </p>
              <p className="report-note">
                Junaid Garments - Baby Garments (0-15 Years)
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Reports;