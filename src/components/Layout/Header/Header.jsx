import React, { useState, useEffect, useRef } from 'react';
import { 
  Bell, 
  User, 
  Settings, 
  HelpCircle, 
  LogOut,
  Menu,
  Search
} from 'react-feather';
import './Header.css';

const Header = ({ onToggleSidebar, sidebarOpen, isMobile, onLogout }) => {
  const [showUserDropdown, setShowUserDropdown] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [notifications, setNotifications] = useState([
    { id: 1, message: 'New sale recorded', time: '5 min ago', read: false },
    { id: 2, message: 'Low stock alert', time: '1 hour ago', read: false },
    { id: 3, message: 'Daily sales target achieved', time: '2 hours ago', read: true }
  ]);

  const userDropdownRef = useRef(null);
  const notificationsRef = useRef(null);

  // Get current user from localStorage
  const currentUser = JSON.parse(localStorage.getItem('currentUser') || '{}');

  const user = {
    name: currentUser.name || 'Junaid Ahmed',
    role: currentUser.role || 'Admin',
    email: currentUser.email || 'junaid@garments.com'
  };

  // Close dropdowns when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (userDropdownRef.current && !userDropdownRef.current.contains(event.target)) {
        setShowUserDropdown(false);
      }
      if (notificationsRef.current && !notificationsRef.current.contains(event.target)) {
        setShowNotifications(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const handleLogout = () => {
    console.log('Logging out...');
    setShowUserDropdown(false);
    onLogout();
  };

  const handleNotificationClick = (id) => {
    setNotifications(notifications.map(notification =>
      notification.id === id ? { ...notification, read: true } : notification
    ));
  };

  const unreadNotifications = notifications.filter(notification => !notification.read);

  return (
    <header className="app-header">
      <div className="header-left">
        <button 
          className="sidebar-toggle"
          onClick={onToggleSidebar}
          aria-label="Toggle sidebar"
        >
          <Menu size={20} />
        </button>
        
        {!isMobile && (
          <div className="search-container">
            <Search size={18} className="search-icon" />
            <input 
              type="text" 
              placeholder="Search products, sales, reports..." 
              className="search-input"
            />
          </div>
        )}
      </div>

      <div className="header-right">
        {/* Notifications */}
        <div className="notification-dropdown" ref={notificationsRef}>
          <button 
            className="icon-btn"
            onClick={() => setShowNotifications(!showNotifications)}
            aria-label="Notifications"
          >
            <Bell size={20} />
            {unreadNotifications.length > 0 && (
              <span className="notification-badge">{unreadNotifications.length}</span>
            )}
          </button>
          
          {showNotifications && (
            <div className="notification-dropdown-content">
              <div className="notification-header">
                <h6>Notifications</h6>
                {unreadNotifications.length > 0 && (
                  <span className="badge bg-primary">{unreadNotifications.length} New</span>
                )}
              </div>
              
              <div className="notification-list">
                {notifications.length > 0 ? (
                  notifications.map((notification) => (
                    <div 
                      key={notification.id} 
                      className={`notification-item ${notification.read ? 'read' : 'unread'}`}
                      onClick={() => handleNotificationClick(notification.id)}
                    >
                      <div className="notification-message">
                        {notification.message}
                      </div>
                      <div className="notification-time">
                        {notification.time}
                      </div>
                      {!notification.read && <div className="notification-dot"></div>}
                    </div>
                  ))
                ) : (
                  <div className="notification-empty">
                    No notifications
                  </div>
                )}
              </div>
              
              <div className="notification-footer">
                <button className="view-all-btn">View All Notifications</button>
              </div>
            </div>
          )}
        </div>

        {/* User Profile Dropdown */}
        <div className="user-dropdown" ref={userDropdownRef}>
          <button 
            className="user-profile-btn"
            onClick={() => setShowUserDropdown(!showUserDropdown)}
            aria-label="User menu"
          >
            <div className="user-avatar">
              <User size={18} />
            </div>
            {!isMobile && (
              <div className="user-info">
                <span className="user-name">{user.name.split(' ')[0]}</span>
                <span className="user-role">{user.role}</span>
              </div>
            )}
          </button>

          {showUserDropdown && (
            <div className="user-dropdown-content">
              <div className="dropdown-header">
                <div className="user-avatar-large">
                  <User size={24} />
                </div>
                <div className="user-details">
                  <div className="user-name">{user.name}</div>
                  <div className="user-email">{user.email}</div>
                  <div className="user-role-badge">{user.role}</div>
                </div>
              </div>
              
              <div className="dropdown-divider"></div>
              
              <button className="dropdown-item">
                <User size={16} />
                <span>My Profile</span>
              </button>
              
              <button className="dropdown-item">
                <Settings size={16} />
                <span>Settings</span>
              </button>
              
              <button className="dropdown-item">
                <HelpCircle size={16} />
                <span>Help & Support</span>
              </button>
              
              <div className="dropdown-divider"></div>
              
              <button className="dropdown-item logout-btn" onClick={handleLogout}>
                <LogOut size={16} />
                <span>Logout</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;