import React, { useState, useEffect } from 'react';
import {
  Users as UsersIcon,
  UserPlus,
  Edit,
  Trash2,
  Search,
  Filter,
  Download,
  UserCheck,
  UserX,
  Shield,
  BarChart,
  Calendar,
  Mail,
  Phone,
  MapPin,
  Activity
} from 'react-feather';
import {
  BarChart as RechartsBarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell
} from 'recharts';
import './Users.css';

const Users = () => {
  const [users, setUsers] = useState([]);
  const [filteredUsers, setFilteredUsers] = useState([]);
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [roleFilter, setRoleFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [selectedUsers, setSelectedUsers] = useState([]);
  const [bulkAction, setBulkAction] = useState('');

  // Sample user data with new names and Karachi
  const sampleUsers = [
    {
      id: 1,
      name: 'Tariq Aslam',
      email: 'tariq@garments.com',
      role: 'admin',
      status: 'active',
      phone: '+92 300 1234567',
      address: 'Karachi, Pakistan',
      joinDate: '2024-01-15',
      lastLogin: '2024-12-19 10:30 AM',
      profileImage: null
    },
    {
      id: 2,
      name: 'Osama Baloch',
      email: 'osama@garments.com',
      role: 'manager',
      status: 'active',
      phone: '+92 311 2345678',
      address: 'Karachi, Pakistan',
      joinDate: '2024-02-20',
      lastLogin: '2024-12-19 09:15 AM',
      profileImage: null
    },
    {
      id: 3,
      name: 'Muhammad Hassan',
      email: 'hassan@garments.com',
      role: 'staff',
      status: 'active',
      phone: '+92 322 3456789',
      address: 'Karachi, Pakistan',
      joinDate: '2024-03-10',
      lastLogin: '2024-12-18 03:45 PM',
      profileImage: null
    },
    {
      id: 4,
      name: 'Muhammad Reyaan',
      email: 'reyaan@garments.com',
      role: 'cashier',
      status: 'active',
      phone: '+92 333 4567890',
      address: 'Karachi, Pakistan',
      joinDate: '2024-04-05',
      lastLogin: '2024-12-19 11:20 AM',
      profileImage: null
    },
    {
      id: 5,
      name: 'Abdul Raheem Sheikh',
      email: 'raheem@garments.com',
      role: 'staff',
      status: 'active',
      phone: '+92 344 5678901',
      address: 'Karachi, Pakistan',
      joinDate: '2024-05-12',
      lastLogin: '2024-12-19 08:00 AM',
      profileImage: null
    }
  ];

  // Initialize data
  useEffect(() => {
    const savedUsers = localStorage.getItem('garmentsUsers');
    if (savedUsers) {
      setUsers(JSON.parse(savedUsers));
    } else {
      setUsers(sampleUsers);
      localStorage.setItem('garmentsUsers', JSON.stringify(sampleUsers));
    }
  }, []);

  // Filter users based on search and filters
  useEffect(() => {
    let filtered = users;

    // Search filter
    if (searchTerm) {
      filtered = filtered.filter(user =>
        user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        user.email.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Role filter
    if (roleFilter !== 'all') {
      filtered = filtered.filter(user => user.role === roleFilter);
    }

    // Status filter
    if (statusFilter !== 'all') {
      filtered = filtered.filter(user => user.status === statusFilter);
    }

    setFilteredUsers(filtered);
  }, [users, searchTerm, roleFilter, statusFilter]);

  // User statistics
  const userStats = {
    total: users.length,
    active: users.filter(user => user.status === 'active').length,
    inactive: users.filter(user => user.status === 'inactive').length,
    admin: users.filter(user => user.role === 'admin').length,
    manager: users.filter(user => user.role === 'manager').length,
    staff: users.filter(user => user.role === 'staff').length,
    cashier: users.filter(user => user.role === 'cashier').length
  };

  // Role distribution data for chart
  const roleData = [
    { name: 'Admin', value: userStats.admin, color: '#3498db' },
    { name: 'Manager', value: userStats.manager, color: '#27ae60' },
    { name: 'Staff', value: userStats.staff, color: '#f39c12' },
    { name: 'Cashier', value: userStats.cashier, color: '#e74c3c' }
  ];

  // Recent activity data with new names
  const recentActivity = [
    { id: 1, user: 'Tariq Aslam', action: 'Logged in', time: '10:30 AM' },
    { id: 2, user: 'Osama Baloch', action: 'Updated product', time: '09:45 AM' },
    { id: 3, user: 'Muhammad Hassan', action: 'Made sale', time: '09:15 AM' },
    { id: 4, user: 'Abdul Raheem Sheikh', action: 'Logged in', time: '08:00 AM' }
  ];

  // Add new user
  const handleAddUser = (userData) => {
    const newUser = {
      id: Date.now(),
      ...userData,
      joinDate: new Date().toISOString().split('T')[0],
      lastLogin: 'Never',
      profileImage: null
    };
    const updatedUsers = [...users, newUser];
    setUsers(updatedUsers);
    localStorage.setItem('garmentsUsers', JSON.stringify(updatedUsers));
    setShowAddModal(false);
  };

  // Edit user
  const handleEditUser = (userData) => {
    const updatedUsers = users.map(user =>
      user.id === selectedUser.id ? { ...user, ...userData } : user
    );
    setUsers(updatedUsers);
    localStorage.setItem('garmentsUsers', JSON.stringify(updatedUsers));
    setShowEditModal(false);
    setSelectedUser(null);
  };

  // Delete user
  const handleDeleteUser = (userId) => {
    if (window.confirm('Are you sure you want to delete this user?')) {
      const updatedUsers = users.filter(user => user.id !== userId);
      setUsers(updatedUsers);
      localStorage.setItem('garmentsUsers', JSON.stringify(updatedUsers));
    }
  };

  // Toggle user status
  const toggleUserStatus = (userId) => {
    const updatedUsers = users.map(user =>
      user.id === userId
        ? { ...user, status: user.status === 'active' ? 'inactive' : 'active' }
        : user
    );
    setUsers(updatedUsers);
    localStorage.setItem('garmentsUsers', JSON.stringify(updatedUsers));
  };

  // Bulk actions
  const handleBulkAction = () => {
    if (!bulkAction || selectedUsers.length === 0) return;

    let updatedUsers = [...users];

    if (bulkAction === 'activate') {
      updatedUsers = updatedUsers.map(user =>
        selectedUsers.includes(user.id)
          ? { ...user, status: 'active' }
          : user
      );
    } else if (bulkAction === 'deactivate') {
      updatedUsers = updatedUsers.map(user =>
        selectedUsers.includes(user.id)
          ? { ...user, status: 'inactive' }
          : user
      );
    } else if (bulkAction === 'delete') {
      if (window.confirm(`Are you sure you want to delete ${selectedUsers.length} users?`)) {
        updatedUsers = updatedUsers.filter(user => !selectedUsers.includes(user.id));
      }
    }

    setUsers(updatedUsers);
    localStorage.setItem('garmentsUsers', JSON.stringify(updatedUsers));
    setSelectedUsers([]);
    setBulkAction('');
  };

  // Select/deselect all users
  const toggleSelectAll = (checked) => {
    if (checked) {
      setSelectedUsers(filteredUsers.map(user => user.id));
    } else {
      setSelectedUsers([]);
    }
  };

  // Toggle individual user selection
  const toggleUserSelection = (userId, checked) => {
    if (checked) {
      setSelectedUsers(prev => [...prev, userId]);
    } else {
      setSelectedUsers(prev => prev.filter(id => id !== userId));
    }
  };

  // Export users data
  const exportUsers = () => {
    const dataStr = JSON.stringify(users, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'junaid-garments-users.json';
    link.click();
  };

  return (
    <div className="users-page fade-in">
      {/* Header */}
      <div className="page-header">
        <div className="header-content">
          <div className="header-title">
            <UsersIcon size={32} className="header-icon" />
            <div>
              <h1>User Management</h1>
              <p className="header-subtitle">
                Manage your team members and their permissions
              </p>
            </div>
          </div>
          <button 
            className="btn btn-primary-custom"
            onClick={() => setShowAddModal(true)}
          >
            <UserPlus size={18} className="me-2" />
            Add New User
          </button>
        </div>
      </div>

      {/* Statistics Cards */}
      <div className="stats-grid">
        <div className="stat-card primary">
          <div className="stat-icon">
            <UsersIcon size={24} />
          </div>
          <div className="stat-content">
            <h3 className="stat-value">{userStats.total}</h3>
            <p className="stat-title">Total Users</p>
          </div>
        </div>

        <div className="stat-card success">
          <div className="stat-icon">
            <UserCheck size={24} />
          </div>
          <div className="stat-content">
            <h3 className="stat-value">{userStats.active}</h3>
            <p className="stat-title">Active Users</p>
          </div>
        </div>

        <div className="stat-card warning">
          <div className="stat-icon">
            <UserX size={24} />
          </div>
          <div className="stat-content">
            <h3 className="stat-value">{userStats.inactive}</h3>
            <p className="stat-title">Inactive Users</p>
          </div>
        </div>

        <div className="stat-card info">
          <div className="stat-icon">
            <Shield size={24} />
          </div>
          <div className="stat-content">
            <h3 className="stat-value">{userStats.admin}</h3>
            <p className="stat-title">Admin Users</p>
          </div>
        </div>
      </div>

      {/* Filters and Search */}
      <div className="filters-section">
        <div className="search-box">
          <Search size={18} className="search-icon" />
          <input
            type="text"
            placeholder="Search users by name or email..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
        </div>

        <div className="filter-group">
          <div className="filter-item">
            <Filter size={16} className="me-2" />
            <select 
              value={roleFilter} 
              onChange={(e) => setRoleFilter(e.target.value)}
              className="filter-select"
            >
              <option value="all">All Roles</option>
              <option value="admin">Admin</option>
              <option value="manager">Manager</option>
              <option value="staff">Staff</option>
              <option value="cashier">Cashier</option>
            </select>
          </div>

          <div className="filter-item">
            <select 
              value={statusFilter} 
              onChange={(e) => setStatusFilter(e.target.value)}
              className="filter-select"
            >
              <option value="all">All Status</option>
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
            </select>
          </div>
        </div>

        <div className="action-buttons">
          <button className="btn btn-outline" onClick={exportUsers}>
            <Download size={16} className="me-2" />
            Export
          </button>
        </div>
      </div>

      {/* Bulk Actions */}
      {selectedUsers.length > 0 && (
        <div className="bulk-actions-bar">
          <div className="bulk-info">
            <span>{selectedUsers.length} users selected</span>
          </div>
          <div className="bulk-controls">
            <select 
              value={bulkAction} 
              onChange={(e) => setBulkAction(e.target.value)}
              className="bulk-select"
            >
              <option value="">Bulk Actions</option>
              <option value="activate">Activate</option>
              <option value="deactivate">Deactivate</option>
              <option value="delete">Delete</option>
            </select>
            <button 
              className="btn btn-primary-custom btn-sm"
              onClick={handleBulkAction}
              disabled={!bulkAction}
            >
              Apply
            </button>
          </div>
        </div>
      )}

      {/* Users Table */}
      <div className="users-table-section">
        <div className="table-container custom-table">
          <table className="users-table">
            <thead>
              <tr>
                <th>
                  <input
                    type="checkbox"
                    onChange={(e) => toggleSelectAll(e.target.checked)}
                    checked={selectedUsers.length === filteredUsers.length && filteredUsers.length > 0}
                  />
                </th>
                <th>User</th>
                <th>Role</th>
                <th>Status</th>
                <th>Contact</th>
                <th>Join Date</th>
                <th>Last Login</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredUsers.length > 0 ? (
                filteredUsers.map((user) => (
                  <tr key={user.id} className={user.status === 'inactive' ? 'inactive-user' : ''}>
                    <td>
                      <input
                        type="checkbox"
                        checked={selectedUsers.includes(user.id)}
                        onChange={(e) => toggleUserSelection(user.id, e.target.checked)}
                      />
                    </td>
                    <td>
                      <div className="user-info">
                        <div className="user-avatar">
                          {user.profileImage ? (
                            <img src={user.profileImage} alt={user.name} />
                          ) : (
                            <UsersIcon size={16} />
                          )}
                        </div>
                        <div className="user-details">
                          <div className="user-name">{user.name}</div>
                          <div className="user-email">{user.email}</div>
                        </div>
                      </div>
                    </td>
                    <td>
                      <span className={`role-badge ${user.role}`}>
                        {user.role.charAt(0).toUpperCase() + user.role.slice(1)}
                      </span>
                    </td>
                    <td>
                      <span className={`status-badge ${user.status}`}>
                        {user.status.charAt(0).toUpperCase() + user.status.slice(1)}
                      </span>
                    </td>
                    <td>
                      <div className="contact-info">
                        <div className="contact-item">
                          <Phone size={12} />
                          <span>{user.phone}</span>
                        </div>
                        <div className="contact-item">
                          <MapPin size={12} />
                          <span>{user.address}</span>
                        </div>
                      </div>
                    </td>
                    <td>
                      <div className="date-info">
                        <Calendar size={12} className="me-1" />
                        {new Date(user.joinDate).toLocaleDateString()}
                      </div>
                    </td>
                    <td>
                      <div className="last-login">
                        {user.lastLogin}
                      </div>
                    </td>
                    <td>
                      <div className="action-buttons">
                        <button
                          className="btn-icon edit"
                          onClick={() => {
                            setSelectedUser(user);
                            setShowEditModal(true);
                          }}
                          title="Edit User"
                        >
                          <Edit size={14} />
                        </button>
                        <button
                          className="btn-icon status"
                          onClick={() => toggleUserStatus(user.id)}
                          title={user.status === 'active' ? 'Deactivate' : 'Activate'}
                        >
                          {user.status === 'active' ? <UserX size={14} /> : <UserCheck size={14} />}
                        </button>
                        <button
                          className="btn-icon delete"
                          onClick={() => handleDeleteUser(user.id)}
                          title="Delete User"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="8" className="no-data">
                    <UsersIcon size={48} />
                    <p>No users found</p>
                    <button 
                      className="btn btn-primary-custom"
                      onClick={() => setShowAddModal(true)}
                    >
                      <UserPlus size={16} className="me-2" />
                      Add First User
                    </button>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Charts and Activity Section */}
      <div className="charts-activity-section">
        {/* Role Distribution Chart */}
        <div className="chart-card">
          <div className="chart-header">
            <h3>Role Distribution</h3>
            <p>User roles across the system</p>
          </div>
          <div className="chart-container">
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie
                  data={roleData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {roleData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip formatter={(value) => [`${value} users`, 'Count']} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="activity-card">
          <div className="card-header">
            <h3>Recent Activity</h3>
            <span className="badge">{recentActivity.length} activities</span>
          </div>
          <div className="activity-list">
            {recentActivity.map((activity) => (
              <div key={activity.id} className="activity-item">
                <div className="activity-icon">
                  <Activity size={16} />
                </div>
                <div className="activity-content">
                  <div className="activity-title">
                    {activity.user}
                  </div>
                  <div className="activity-details">
                    {activity.action}
                  </div>
                </div>
                <div className="activity-time">
                  {activity.time}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Add User Modal */}
      {showAddModal && (
        <AddEditUserModal
          mode="add"
          onSave={handleAddUser}
          onClose={() => setShowAddModal(false)}
        />
      )}

      {/* Edit User Modal */}
      {showEditModal && selectedUser && (
        <AddEditUserModal
          mode="edit"
          user={selectedUser}
          onSave={handleEditUser}
          onClose={() => {
            setShowEditModal(false);
            setSelectedUser(null);
          }}
        />
      )}
    </div>
  );
};

// Add/Edit User Modal Component
const AddEditUserModal = ({ mode, user, onSave, onClose }) => {
  const [formData, setFormData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: user?.phone || '',
    address: user?.address || '',
    role: user?.role || 'staff',
    status: user?.status || 'active'
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(formData);
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <div className="modal-header">
          <h3>{mode === 'add' ? 'Add New User' : 'Edit User'}</h3>
          <button className="modal-close" onClick={onClose}>×</button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="modal-body">
            <div className="form-group">
              <label>Full Name *</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="form-control-custom"
                required
              />
            </div>

            <div className="form-group">
              <label>Email Address *</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="form-control-custom"
                required
              />
            </div>

            <div className="form-group">
              <label>Phone Number</label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                className="form-control-custom"
              />
            </div>

            <div className="form-group">
              <label>Address</label>
              <textarea
                name="address"
                value={formData.address}
                onChange={handleChange}
                className="form-control-custom"
                rows="3"
              />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Role *</label>
                <select
                  name="role"
                  value={formData.role}
                  onChange={handleChange}
                  className="form-control-custom"
                  required
                >
                  <option value="admin">Admin</option>
                  <option value="manager">Manager</option>
                  <option value="staff">Staff</option>
                  <option value="cashier">Cashier</option>
                </select>
              </div>

              <div className="form-group">
                <label>Status *</label>
                <select
                  name="status"
                  value={formData.status}
                  onChange={handleChange}
                  className="form-control-custom"
                  required
                >
                  <option value="active">Active</option>
                  <option value="inactive">Inactive</option>
                </select>
              </div>
            </div>
          </div>

          <div className="modal-footer">
            <button type="button" className="btn btn-outline" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary-custom">
              {mode === 'add' ? 'Add User' : 'Update User'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Users;