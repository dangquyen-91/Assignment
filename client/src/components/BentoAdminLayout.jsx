import { Link, useLocation } from 'react-router-dom';
import { useState } from 'react';

const BentoAdminLayout = ({ children }) => {
  const location = useLocation();
  const [collapsed, setCollapsed] = useState(false);

  const menuItems = [
    {
      path: '/admin',
      label: 'Dashboard',
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z" />
        </svg>
      ),
      exact: true
    },
    {
      path: '/admin/perfumes',
      label: 'Perfumes',
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
        </svg>
      )
    },
    {
      path: '/admin/brands',
      label: 'Brands',
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
        </svg>
      )
    },
    {
      path: '/admin/members',
      label: 'Members',
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
        </svg>
      )
    }
  ];

  const isActive = (path, exact = false) => {
    if (exact) return location.pathname === path;
    return location.pathname === path || location.pathname.startsWith(path + '/');
  };

  return (
    <div className="min-h-screen bg-champagne">
      <div className="flex">
        {/* Sidebar */}
        <aside
          className={`fixed left-0 top-0 h-screen z-40 transition-all duration-300 ease-in-out shadow-xl ${collapsed ? 'w-20' : 'w-72'}`}
          style={{ backgroundColor: '#2D2420', borderTopRightRadius: '1.75rem', borderBottomRightRadius: '1.75rem' }}
        >
          {/* Logo */}
          <div className="p-6 border-b border-[#4A3D36]">
            <Link to="/admin" className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: 'linear-gradient(135deg, #A47764, #D4AF37)' }}>
                <span className="text-white font-bold text-lg">A</span>
              </div>
              {!collapsed && (
                <div className="overflow-hidden">
                  <span className="text-lg font-bold text-white block">AR-SHAKIR</span>
                  <span className="text-[#D4AF37] text-xs font-medium">Admin Panel</span>
                </div>
              )}
            </Link>
          </div>

          {/* Navigation */}
          <nav className="p-4 space-y-2">
            {menuItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${collapsed ? 'justify-center' : ''}`}
                style={{
                  backgroundColor: isActive(item.path, item.exact) ? '#A47764' : 'transparent',
                  color: isActive(item.path, item.exact) ? '#FFFFFF' : '#E5DDD5',
                }}
                onMouseEnter={(e) => {
                  if (!isActive(item.path, item.exact)) {
                    e.currentTarget.style.backgroundColor = '#3D2C24';
                    e.currentTarget.style.color = '#FFFFFF';
                  }
                }}
                onMouseLeave={(e) => {
                  if (!isActive(item.path, item.exact)) {
                    e.currentTarget.style.backgroundColor = 'transparent';
                    e.currentTarget.style.color = '#E5DDD5';
                  }
                }}
                title={collapsed ? item.label : ''}
              >
                <span className="flex-shrink-0">{item.icon}</span>
                {!collapsed && <span className="font-medium">{item.label}</span>}
              </Link>
            ))}
          </nav>

          {/* Collapse Button */}
          <button
            onClick={() => setCollapsed(!collapsed)}
            className="absolute -right-3 top-24 w-6 h-6 rounded-full flex items-center justify-center text-white shadow-lg transition-colors"
            style={{ backgroundColor: '#A47764' }}
          >
            <svg className={`w-4 h-4 transition-transform ${collapsed ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>

          {/* Bottom Section */}
          <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-[#4A3D36]">
            <Link
              to="/"
              className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${collapsed ? 'justify-center' : ''}`}
              style={{ color: '#C49A8A' }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = '#3D2C24';
                e.currentTarget.style.color = '#D4AF37';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = 'transparent';
                e.currentTarget.style.color = '#C49A8A';
              }}
              title={collapsed ? 'Back to Site' : ''}
            >
              <svg className="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 17l-5-5m0 0l5-5m-5 5h12" />
              </svg>
              {!collapsed && <span className="font-medium">Back to Site</span>}
            </Link>
          </div>
        </aside>

        {/* Main Content */}
        <main className={`
          flex-1 min-h-screen transition-all duration-300
          ${collapsed ? 'ml-20' : 'ml-72'}
        `}>
          {/* Page Content */}
          <div className="p-8">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
};

export default BentoAdminLayout;
