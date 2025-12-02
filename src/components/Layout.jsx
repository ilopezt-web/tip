import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import Navbar from './Navbar';

const Layout = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);

  return (
    <div className="flex h-screen w-full surface-50 overflow-hidden font-family">

      {/* Sidebar */}
      <div
        className={`flex-shrink-0 h-full surface-0 z-2 overflow-hidden`}
        style={{
          width: isSidebarOpen ? '15rem' : '5rem',
          transition: 'width 0.3s ease-in-out',
          borderRight: '1px solid #e5e7eb'
        }}
      >
        <Sidebar visible={isSidebarOpen} />
      </div>

      {/* Contenido principal */}
      <div className="flex flex-column flex-1 h-full min-w-0 relative z-1">
        <Navbar onToggleSidebar={toggleSidebar} isSidebarVisible={isSidebarOpen} />

        <main className="flex-1 flex flex-column overflow-y-auto p-4 md:p-5 bg-white">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default Layout;
