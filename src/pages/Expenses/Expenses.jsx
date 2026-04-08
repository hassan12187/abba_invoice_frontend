import React, { useState, useEffect } from 'react';
import { 
  DollarSign, 
  Plus, 
  Edit, 
  Trash2, 
  Filter,
  Calendar,
  Download,
  PieChart,
  AlertCircle,
  TrendingUp,
  TrendingDown
} from 'react-feather';
import { Modal, Button, Badge, Alert } from 'react-bootstrap';
import {
  PieChart as RePieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid
} from 'recharts';
import './Expenses.css';

const Expenses = () => {
  const [expenses, setExpenses] = useState([]);
  const [filteredExpenses, setFilteredExpenses] = useState([]);
  const [showExpenseModal, setShowExpenseModal] = useState(false);
  const [editingExpense, setEditingExpense] = useState(null);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [expenseToDelete, setExpenseToDelete] = useState(null);
  const [filters, setFilters] = useState({
    category: 'All',
    month: new Date().toISOString().slice(0, 7), // Current month YYYY-MM
    search: ''
  });

  // Expense categories
  const expenseCategories = [
    'Rent',
    'Utilities',
    'Salaries',
    'Inventory',
    'Marketing',
    'Maintenance',
    'Transport',
    'Other'
  ];

  // Expense form state
  const [expenseForm, setExpenseForm] = useState({
    title: '',
    category: 'Rent',
    amount: '',
    date: new Date().toISOString().split('T')[0],
    description: '',
    paymentMethod: 'Cash'
  });

  // Load expenses from localStorage
  useEffect(() => {
    const savedExpenses = JSON.parse(localStorage.getItem('expenses') || '[]');
    setExpenses(savedExpenses);
  }, []);

  // Filter expenses whenever filters change
  useEffect(() => {
    let filtered = expenses;

    // Category filter
    if (filters.category !== 'All') {
      filtered = filtered.filter(expense => expense.category === filters.category);
    }

    // Month filter
    if (filters.month) {
      filtered = filtered.filter(expense => 
        expense.date.startsWith(filters.month)
      );
    }

    // Search filter
    if (filters.search) {
      filtered = filtered.filter(expense =>
        expense.title.toLowerCase().includes(filters.search.toLowerCase()) ||
        expense.description.toLowerCase().includes(filters.search.toLowerCase())
      );
    }

    setFilteredExpenses(filtered);
  }, [expenses, filters]);

  // Reset form when modal opens/closes
  useEffect(() => {
    if (!showExpenseModal) {
      setEditingExpense(null);
      setExpenseForm({
        title: '',
        category: 'Rent',
        amount: '',
        date: new Date().toISOString().split('T')[0],
        description: '',
        paymentMethod: 'Cash'
      });
    }
  }, [showExpenseModal]);

  // Handle form input changes
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setExpenseForm(prev => ({
      ...prev,
      [name]: value
    }));
  };

  // Add or Update expense
  const saveExpense = () => {
    // Validation
    if (!expenseForm.title || !expenseForm.amount || !expenseForm.date) {
      alert('Please fill all required fields!');
      return;
    }

    let updatedExpenses;

    if (editingExpense) {
      // Update existing expense
      updatedExpenses = expenses.map(expense =>
        expense.id === editingExpense.id
          ? { ...expense, ...expenseForm, amount: parseFloat(expenseForm.amount) }
          : expense
      );
    } else {
      // Add new expense
      const newExpense = {
        id: Date.now(),
        ...expenseForm,
        amount: parseFloat(expenseForm.amount),
        createdAt: new Date().toISOString()
      };
      updatedExpenses = [...expenses, newExpense];
    }

    setExpenses(updatedExpenses);
    localStorage.setItem('expenses', JSON.stringify(updatedExpenses));
    setShowExpenseModal(false);
  };

  // Edit expense
  const editExpense = (expense) => {
    setEditingExpense(expense);
    setExpenseForm({
      title: expense.title,
      category: expense.category,
      amount: expense.amount,
      date: expense.date,
      description: expense.description || '',
      paymentMethod: expense.paymentMethod || 'Cash'
    });
    setShowExpenseModal(true);
  };

  // Delete expense
  const deleteExpense = (expenseId) => {
    const updatedExpenses = expenses.filter(expense => expense.id !== expenseId);
    setExpenses(updatedExpenses);
    localStorage.setItem('expenses', JSON.stringify(updatedExpenses));
    setShowDeleteConfirm(false);
    setExpenseToDelete(null);
  };

  // Open delete confirmation
  const confirmDelete = (expense) => {
    setExpenseToDelete(expense);
    setShowDeleteConfirm(true);
  };

  // Calculate expense statistics
  const calculateStats = () => {
    const currentMonth = new Date().toISOString().slice(0, 7);
    const lastMonth = new Date(new Date().setMonth(new Date().getMonth() - 1)).toISOString().slice(0, 7);

    const currentMonthExpenses = expenses.filter(expense => 
      expense.date.startsWith(currentMonth)
    );
    const lastMonthExpenses = expenses.filter(expense => 
      expense.date.startsWith(lastMonth)
    );

    const totalCurrent = currentMonthExpenses.reduce((sum, exp) => sum + exp.amount, 0);
    const totalLast = lastMonthExpenses.reduce((sum, exp) => sum + exp.amount, 0);

    const change = totalLast > 0 ? ((totalCurrent - totalLast) / totalLast) * 100 : 0;

    // Category breakdown
    const categoryBreakdown = expenseCategories.map(category => {
      const categoryTotal = currentMonthExpenses
        .filter(exp => exp.category === category)
        .reduce((sum, exp) => sum + exp.amount, 0);
      return {
        name: category,
        value: categoryTotal,
        percentage: totalCurrent > 0 ? (categoryTotal / totalCurrent) * 100 : 0
      };
    }).filter(item => item.value > 0);

    // Recent expenses (last 5)
    const recentExpenses = [...expenses]
      .sort((a, b) => new Date(b.date) - new Date(a.date))
      .slice(0, 5);

    return {
      totalCurrent,
      totalLast,
      change,
      categoryBreakdown,
      recentExpenses,
      totalExpenses: expenses.length,
      monthlyAverage: expenses.length > 0 ? 
        expenses.reduce((sum, exp) => sum + exp.amount, 0) / 
        (new Date(expenses[expenses.length - 1].date).getMonth() - new Date(expenses[0].date).getMonth() + 1) : 0
    };
  };

  const stats = calculateStats();

  // COLORS for charts
  const COLORS = ['#3498db', '#e74c3c', '#f39c12', '#27ae60', '#9b59b6', '#1abc9c', '#34495e', '#e83e8c'];

  // Payment methods
  const paymentMethods = ['Cash', 'Bank Transfer', 'Credit Card', 'EasyPaisa', 'JazzCash'];

  return (
    <div className="expenses-page fade-in">
      {/* Header */}
      <div className="expenses-header">
        <div className="header-content">
          <div className="header-title">
            <DollarSign size={32} className="header-icon" />
            <div>
              <h1>Expenses Management</h1>
              <p className="header-subtitle">
                Track and manage your business expenses
              </p>
            </div>
          </div>
          <button 
            className="btn btn-primary btn-add-expense"
            onClick={() => setShowExpenseModal(true)}
          >
            <Plus size={20} className="btn-icon" />
            Add New Expense
          </button>
        </div>
      </div>

      {/* Expense Stats */}
      <div className="expense-stats">
        <div className="stat-card total-expenses">
          <DollarSign size={24} />
          <div className="stat-info">
            <span className="stat-label">This Month</span>
            <span className="stat-value">PKR {stats.totalCurrent.toLocaleString()}</span>
            <div className={`stat-change ${stats.change >= 0 ? 'increase' : 'decrease'}`}>
              {stats.change >= 0 ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
              {Math.abs(stats.change).toFixed(1)}% from last month
            </div>
          </div>
        </div>
        <div className="stat-card total-count">
          <DollarSign size={24} />
          <div className="stat-info">
            <span className="stat-label">Total Expenses</span>
            <span className="stat-value">{stats.totalExpenses}</span>
            <span className="stat-description">All time records</span>
          </div>
        </div>
        <div className="stat-card monthly-average">
          <DollarSign size={24} />
          <div className="stat-info">
            <span className="stat-label">Monthly Average</span>
            <span className="stat-value">PKR {stats.monthlyAverage.toLocaleString('en-PK', { maximumFractionDigits: 0 })}</span>
            <span className="stat-description">Average per month</span>
          </div>
        </div>
        <div className="stat-card categories-count">
          <PieChart size={24} />
          <div className="stat-info">
            <span className="stat-label">Categories Used</span>
            <span className="stat-value">{stats.categoryBreakdown.length}</span>
            <span className="stat-description">Active categories</span>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="filters-section">
        <div className="section-card">
          <div className="filters-header">
            <Filter size={20} className="section-icon" />
            <h3>Filter Expenses</h3>
          </div>
          <div className="filters-content">
            <div className="filter-group">
              <label>Category</label>
              <select 
                className="form-control form-control-custom"
                value={filters.category}
                onChange={(e) => setFilters(prev => ({ ...prev, category: e.target.value }))}
              >
                <option value="All">All Categories</option>
                {expenseCategories.map(category => (
                  <option key={category} value={category}>{category}</option>
                ))}
              </select>
            </div>
            <div className="filter-group">
              <label>Month</label>
              <input
                type="month"
                className="form-control form-control-custom"
                value={filters.month}
                onChange={(e) => setFilters(prev => ({ ...prev, month: e.target.value }))}
              />
            </div>
            <div className="filter-group">
              <label>Search</label>
              <input
                type="text"
                className="form-control form-control-custom"
                placeholder="Search by title or description..."
                value={filters.search}
                onChange={(e) => setFilters(prev => ({ ...prev, search: e.target.value }))}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Charts and Expenses List */}
      <div className="content-row">
        {/* Expenses List */}
        <div className="expenses-list-section">
          <div className="section-card">
            <div className="section-header">
              <DollarSign size={20} className="section-icon" />
              <h3>Expenses List</h3>
              <Badge bg="primary" className="expenses-count">
                {filteredExpenses.length} expense{filteredExpenses.length !== 1 ? 's' : ''}
              </Badge>
            </div>

            <div className="expenses-content">
              {filteredExpenses.length === 0 ? (
                <div className="empty-expenses">
                  <DollarSign size={64} className="empty-icon" />
                  <h4>No expenses found</h4>
                  <p>
                    {expenses.length === 0 
                      ? 'Add your first expense to start tracking' 
                      : 'Try adjusting your filters'
                    }
                  </p>
                  {expenses.length === 0 && (
                    <button 
                      className="btn btn-primary btn-lg"
                      onClick={() => setShowExpenseModal(true)}
                    >
                      <Plus size={20} className="btn-icon" />
                      Add First Expense
                    </button>
                  )}
                </div>
              ) : (
                <div className="expenses-table">
                  {filteredExpenses.map((expense) => (
                    <div key={expense.id} className="expense-item">
                      <div className="expense-main">
                        <div className="expense-info">
                          <h5 className="expense-title">{expense.title}</h5>
                          <div className="expense-details">
                            <Badge bg="secondary" className="category-badge">
                              {expense.category}
                            </Badge>
                            <span className="expense-date">
                              {new Date(expense.date).toLocaleDateString('en-PK')}
                            </span>
                            <span className="payment-method">
                              {expense.paymentMethod}
                            </span>
                          </div>
                          {expense.description && (
                            <p className="expense-description">{expense.description}</p>
                          )}
                        </div>
                        <div className="expense-amount">
                          <span className="amount">PKR {expense.amount.toLocaleString()}</span>
                        </div>
                      </div>
                      <div className="expense-actions">
                        <button
                          className="btn btn-outline-primary btn-sm"
                          onClick={() => editExpense(expense)}
                        >
                          <Edit size={14} />
                        </button>
                        <button
                          className="btn btn-outline-danger btn-sm"
                          onClick={() => confirmDelete(expense)}
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Total for filtered expenses */}
            {filteredExpenses.length > 0 && (
              <div className="expenses-total">
                <div className="total-row">
                  <span>Total Filtered Expenses:</span>
                  <strong>PKR {filteredExpenses.reduce((sum, exp) => sum + exp.amount, 0).toLocaleString()}</strong>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Charts Sidebar */}
        <div className="charts-sidebar">
          {/* Category Distribution */}
          <div className="chart-card">
            <div className="chart-header">
              <PieChart size={18} className="chart-icon" />
              <h4>Expenses by Category</h4>
            </div>
            <div className="chart-container">
              {stats.categoryBreakdown.length > 0 ? (
                <ResponsiveContainer width="100%" height={200}>
                  <RePieChart>
                    <Pie
                      data={stats.categoryBreakdown}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ name, percentage }) => `${name} (${percentage.toFixed(0)}%)`}
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {stats.categoryBreakdown.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip formatter={(value) => [`PKR ${value.toLocaleString()}`, 'Amount']} />
                  </RePieChart>
                </ResponsiveContainer>
              ) : (
                <div className="chart-empty">
                  <PieChart size={32} className="empty-icon" />
                  <p>No expense data</p>
                </div>
              )}
            </div>
          </div>

          {/* Recent Expenses */}
          <div className="recent-expenses-card">
            <div className="card-header">
              <Calendar size={18} className="card-icon" />
              <h4>Recent Expenses</h4>
            </div>
            <div className="recent-list">
              {stats.recentExpenses.map((expense) => (
                <div key={expense.id} className="recent-item">
                  <div className="recent-info">
                    <span className="recent-title">{expense.title}</span>
                    <span className="recent-category">{expense.category}</span>
                  </div>
                  <div className="recent-amount">
                    PKR {expense.amount.toLocaleString()}
                  </div>
                </div>
              ))}
              {stats.recentExpenses.length === 0 && (
                <div className="recent-empty">
                  <p>No recent expenses</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Add/Edit Expense Modal */}
      <Modal 
        show={showExpenseModal} 
        onHide={() => setShowExpenseModal(false)}
        size="lg"
        centered
        className="expense-modal"
      >
        <Modal.Header closeButton>
          <div className="modal-title-section">
            <DollarSign size={24} className="modal-title-icon" />
            <div>
              <Modal.Title>{editingExpense ? 'Edit Expense' : 'Add New Expense'}</Modal.Title>
              <p className="modal-subtitle">
                {editingExpense ? 'Update expense details' : 'Record a new business expense'}
              </p>
            </div>
          </div>
        </Modal.Header>
        <Modal.Body>
          <div className="expense-form">
            <div className="form-row">
              <div className="form-group">
                <label>Expense Title *</label>
                <input
                  type="text"
                  name="title"
                  className="form-control form-control-custom"
                  placeholder="e.g., Shop Rent, Electricity Bill, etc."
                  value={expenseForm.title}
                  onChange={handleInputChange}
                />
              </div>
              <div className="form-group">
                <label>Category *</label>
                <select
                  name="category"
                  className="form-control form-control-custom"
                  value={expenseForm.category}
                  onChange={handleInputChange}
                >
                  {expenseCategories.map(category => (
                    <option key={category} value={category}>{category}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Amount (PKR) *</label>
                <input
                  type="number"
                  name="amount"
                  className="form-control form-control-custom"
                  placeholder="0.00"
                  value={expenseForm.amount}
                  onChange={handleInputChange}
                />
              </div>
              <div className="form-group">
                <label>Date *</label>
                <input
                  type="date"
                  name="date"
                  className="form-control form-control-custom"
                  value={expenseForm.date}
                  onChange={handleInputChange}
                />
              </div>
              <div className="form-group">
                <label>Payment Method</label>
                <select
                  name="paymentMethod"
                  className="form-control form-control-custom"
                  value={expenseForm.paymentMethod}
                  onChange={handleInputChange}
                >
                  {paymentMethods.map(method => (
                    <option key={method} value={method}>{method}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="form-row">
              <div className="form-group full-width">
                <label>Description (Optional)</label>
                <textarea
                  name="description"
                  className="form-control form-control-custom"
                  placeholder="Add any additional details about this expense..."
                  rows="3"
                  value={expenseForm.description}
                  onChange={handleInputChange}
                />
              </div>
            </div>
          </div>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowExpenseModal(false)}>
            Cancel
          </Button>
          <Button variant="primary" onClick={saveExpense}>
            {editingExpense ? 'Update Expense' : 'Add Expense'}
          </Button>
        </Modal.Footer>
      </Modal>

      {/* Delete Confirmation Modal */}
      <Modal 
        show={showDeleteConfirm} 
        onHide={() => setShowDeleteConfirm(false)}
        centered
        className="delete-modal"
      >
        <Modal.Header closeButton>
          <Modal.Title>
            <AlertCircle size={20} className="me-2 text-danger" />
            Confirm Delete
          </Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Alert variant="danger">
            <strong>Are you sure you want to delete this expense?</strong>
            <br />
            {expenseToDelete && (
              <>
                <strong>Expense:</strong> {expenseToDelete.title}
                <br />
                <strong>Amount:</strong> PKR {expenseToDelete.amount.toLocaleString()}
                <br />
                <strong>Category:</strong> {expenseToDelete.category}
                <br />
                <strong>Date:</strong> {new Date(expenseToDelete.date).toLocaleDateString('en-PK')}
              </>
            )}
            <br />
            <br />
            This action cannot be undone.
          </Alert>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowDeleteConfirm(false)}>
            Cancel
          </Button>
          <Button variant="danger" onClick={() => deleteExpense(expenseToDelete?.id)}>
            <Trash2 size={16} className="me-2" />
            Delete Expense
          </Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
};

export default Expenses;