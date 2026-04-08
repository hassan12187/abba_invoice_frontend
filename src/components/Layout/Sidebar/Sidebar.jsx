import React from 'react';
import { 
  Home, 
  Package, 
  ShoppingCart, 
  BarChart, 
  DollarSign, 
  Users, 
  Settings,
  X
} from 'react-feather';
import { Nav } from 'react-bootstrap';
import { useLocation, useNavigate } from 'react-router-dom';
import './Sidebar.css';

const Sidebar = ({ isOpen, isMobile, onClose }) => {
  const location = useLocation();
  const navigate = useNavigate();

  const menuItems = [
    { path: '/', icon: Home, label: 'Dashboard' },
    { path: '/products', icon: Package, label: 'Inventory' },
    { path: '/sales', icon: ShoppingCart, label: 'Sales' },
    { path: '/reports', icon: BarChart, label: 'Daily Reports' },
    { path: '/expenses', icon: DollarSign, label: 'Expenses' },
    { path: '/users', icon: Users, label: 'Users' },
    { path: '/settings', icon: Settings, label: 'Settings' },
  ];

  const isActive = (path) => {
    return location.pathname === path;
  };

  const handleNavClick = (path) => {
    navigate(path);
    if (isMobile) {
      onClose();
    }
  };

  return (
    <aside className={`sidebar ${isOpen ? 'open' : 'collapsed'} ${isMobile ? 'mobile' : ''}`}>
      <div className="sidebar-content">
        {/* Logo and Close Button */}
        <div className="sidebar-header">
          <div className="logo">
            <ShoppingCart size={24} />
            {isOpen && (
              <div className="logo-text">
                <span className="logo-primary">Junaid</span>
                <span className="logo-secondary">Garments</span>
              </div>
            )}
          </div>
          
          {isMobile && isOpen && (
            <button className="sidebar-close" onClick={onClose}>
              <X size={20} />
            </button>
          )}
        </div>

        {/* Navigation Menu */}
        <nav className="sidebar-nav">
          <Nav className="flex-column">
            {menuItems.map((item) => {
              const IconComponent = item.icon;
              return (
                <Nav.Link
                  key={item.path}
                  className={`nav-item ${isActive(item.path) ? 'active' : ''}`}
                  onClick={() => handleNavClick(item.path)}
                >
                  <div className="nav-icon">
                    <IconComponent size={20} />
                  </div>
                  {(isOpen || isMobile) && <span className="nav-label">{item.label}</span>}
                  
                  {/* Active indicator dot for collapsed state */}
                  {!isOpen && !isMobile && isActive(item.path) && (
                    <div className="active-dot"></div>
                  )}
                </Nav.Link>
              );
            })}
          </Nav>
        </nav>

        {/* Footer with Developer Credit */}
        <div className="sidebar-footer">
          {isOpen || isMobile ? (
            <div className="developer-credit">
              <div className="developed-by">Developed by</div>
              <div className="company-name">Engraved Labs</div>
            </div>
          ) : (
            <div className="developer-credit-collapsed">
              <span>EL</span>
            </div>
          )}
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;