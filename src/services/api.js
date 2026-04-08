const API_BASE_URL = process.env.REACT_APP_API_BASE_URL || 'http://localhost:5000/api';

// Common fetch function
const apiRequest = async (endpoint, options = {}) => {
  try {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
      ...options,
    });

    const data = await response.json();
    
    if (!response.ok) {
      throw new Error(data.message || 'Something went wrong');
    }
    
    return data;
  } catch (error) {
    console.error('API Error:', error);
    throw error;
  }
};

// Inventory APIs
export const inventoryAPI = {
  // Get all products
  getProducts: (filters = {}) => {
    const params = new URLSearchParams(filters).toString();
    return apiRequest(`/inventory?${params}`);
  },
  
  // Get inventory stats
  getInventoryStats: () => apiRequest('/inventory/stats'),
  
  // Add new product
  addProduct: (productData) => 
    apiRequest('/inventory', {
      method: 'POST',
      body: JSON.stringify(productData),
    }),
  
  // Update product
  updateProduct: (id, productData) =>
    apiRequest(`/inventory/${id}`, {
      method: 'PUT',
      body: JSON.stringify(productData),
    }),
  
  // Delete product
  deleteProduct: (id) =>
    apiRequest(`/inventory/${id}`, {
      method: 'DELETE',
    }),
};

// Sales APIs
export const salesAPI = {
  // Get all sales
  getSales: (filters = {}) => {
    const params = new URLSearchParams(filters).toString();
    return apiRequest(`/sales?${params}`);
  },
  
  // Get recent sales
  getRecentSales: () => apiRequest('/sales/recent'),
  
  // Get sales stats
  getSalesStats: (period = 'month') => 
    apiRequest(`/sales/stats?period=${period}`),
  
  // Create new sale
  createSale: (saleData) =>
    apiRequest('/sales', {
      method: 'POST',
      body: JSON.stringify(saleData),
    }),
  
  // Create sample sale (testing)
  createSampleSale: () =>
    apiRequest('/sales/test/create-sample', {
      method: 'POST',
    }),
};

// Expenses APIs
export const expensesAPI = {
  // Get all expenses
  getExpenses: (filters = {}) => {
    const params = new URLSearchParams(filters).toString();
    return apiRequest(`/expenses?${params}`);
  },
  
  // Get expense stats
  getExpenseStats: () => apiRequest('/expenses/stats'),
  
  // Add new expense
  addExpense: (expenseData) =>
    apiRequest('/expenses', {
      method: 'POST',
      body: JSON.stringify(expenseData),
    }),
  
  // Update expense
  updateExpense: (id, expenseData) =>
    apiRequest(`/expenses/${id}`, {
      method: 'PUT',
      body: JSON.stringify(expenseData),
    }),
  
  // Delete expense
  deleteExpense: (id) =>
    apiRequest(`/expenses/${id}`, {
      method: 'DELETE',
    }),
};

// Reports APIs
export const reportsAPI = {
  // Get sales reports
  getSalesReports: (filters = {}) => {
    const params = new URLSearchParams(filters).toString();
    return apiRequest(`/reports/sales?${params}`);
  },
  
  // Get dashboard data
  getDashboardData: () => apiRequest('/dashboard/summary'),
  
  // Get quick stats
  getQuickStats: () => apiRequest('/dashboard/quick-stats'),
  
  // Export CSV
  exportCSV: (filters = {}) => {
    const params = new URLSearchParams(filters).toString();
    return apiRequest(`/reports/export/csv?${params}`);
  },
};

export default apiRequest;