import React, { useState, useEffect } from 'react';
import Header from './Header/Header';
import Sidebar from './Sidebar/Sidebar';
import './Layout.css';

const Layout = ({ children, onLogout }) => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [isMobile, setIsMobile] = useState(false);

  // Check if mobile device
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 768);
      if (window.innerWidth <= 768) {
        setSidebarOpen(false);
      }
    };

    checkMobile();
    window.addEventListener('resize', checkMobile);
    
    return () => {
      window.removeEventListener('resize', checkMobile);
    };
  }, []);

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  const closeSidebar = () => {
    if (isMobile) {
      setSidebarOpen(false);
    }
  };

  const handleLogout = () => {
    onLogout();
  };

  return (
    <div className="layout-container">
      <div className={`sidebar-overlay ${sidebarOpen && isMobile ? 'active' : ''}`} 
           onClick={closeSidebar} />
      
      <Sidebar isOpen={sidebarOpen} isMobile={isMobile} onClose={closeSidebar} />
      
      <div className={`main-content ${sidebarOpen ? '' : 'collapsed'} ${isMobile ? 'mobile' : ''}`}>
        <Header onToggleSidebar={toggleSidebar} sidebarOpen={sidebarOpen} isMobile={isMobile} onLogout={handleLogout} />
        <main className="content-area" onClick={closeSidebar}>
          {children}
        </main>
      </div>
    </div>
  );
};

export default Layout;