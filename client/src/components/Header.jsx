import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useState } from 'react';

const Header = () => {
  const { user, logout, isAuthenticated, isAdmin } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  const isActive = (path) => location.pathname === path || location.pathname.startsWith(path + '/');

  const navLinks = [
    { path: '/', label: 'Home' },
    { path: '/perfumes', label: 'Products' },
  ];

  return (
    <header className="sticky top-0 z-50 bg-[#FAF7F2] shadow-sm">
      <nav className="py-4">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex justify-between items-center">
            {/* Brand Logo */}
            <Link to="/" className="flex items-center gap-2 text-[#2A2A5F] no-underline">
              <span className="text-2xl font-bold font-heading tracking-wide">AR-SHAKIR</span>
            </Link>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`text-sm font-medium transition-colors relative pb-1 ${
                    isActive(link.path) && !location.pathname.startsWith('/admin')
                      ? 'text-[#2A2A5F] after:absolute after:bottom-0 after:left-0 after:w-full after:h-0.5 after:bg-[#2A2A5F]'
                      : 'text-gray-600 hover:text-[#2A2A5F]'
                  }`}
                >
                  {link.label}
                </Link>
              ))}

              {isAdmin && (
                <Link
                  to="/admin"
                  className={`text-sm font-medium transition-colors ${
                    location.pathname.startsWith('/admin')
                      ? 'text-[#E5A347]'
                      : 'text-gray-600 hover:text-[#E5A347]'
                  }`}
                >
                  Admin
                </Link>
              )}
            </div>

            {/* Right Section - User */}
            <div className="hidden md:flex items-center gap-4">
              {isAuthenticated ? (
                <div className="flex items-center gap-3">
                  <Link
                    to="/profile"
                    className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-gray-100 transition-colors"
                  >
                    <div className="w-8 h-8 bg-[#E5A347]/20 rounded-full flex items-center justify-center">
                      <span className="text-[#E5A347] font-semibold text-sm">
                        {user?.name?.charAt(0)?.toUpperCase() || 'U'}
                      </span>
                    </div>
                    <span className="text-sm font-medium text-[#2A2A5F]">{user?.name}</span>
                  </Link>
                  <button
                    onClick={handleLogout}
                    className="text-sm font-medium text-gray-500 hover:text-red-500 transition-colors"
                  >
                    Logout
                  </button>
                </div>
              ) : (
                <div className="flex items-center gap-3">
                  <Link
                    to="/login"
                    className="text-sm font-medium text-gray-600 hover:text-[#2A2A5F] transition-colors"
                  >
                    Login
                  </Link>
                  <Link
                    to="/register"
                    className="text-sm font-medium px-4 py-2 bg-[#E5A347] text-white rounded-lg hover:bg-[#d4923d] transition-colors"
                  >
                    Register
                  </Link>
                </div>
              )}
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden text-[#2A2A5F] p-2"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {mobileMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div className="md:hidden mt-4 pt-4 border-t border-gray-200">
              <div className="flex flex-col gap-2">
                {navLinks.map((link) => (
                  <Link
                    key={link.path}
                    to={link.path}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`px-4 py-3 rounded-lg transition-colors ${
                      isActive(link.path)
                        ? 'bg-white text-[#2A2A5F] font-medium shadow-sm'
                        : 'text-gray-600 hover:bg-gray-50'
                    }`}
                  >
                    {link.label}
                  </Link>
                ))}

                {isAdmin && (
                  <>
                    <div className="text-gray-400 text-xs uppercase px-4 pt-4 pb-2">Admin</div>
                    <Link
                      to="/admin"
                      onClick={() => setMobileMenuOpen(false)}
                      className="px-4 py-3 rounded-lg text-[#E5A347] hover:bg-amber-50"
                    >
                      Dashboard
                    </Link>
                    <Link
                      to="/admin/brands"
                      onClick={() => setMobileMenuOpen(false)}
                      className="px-4 py-3 rounded-lg text-gray-600 hover:bg-gray-50"
                    >
                      Manage Brands
                    </Link>
                    <Link
                      to="/admin/perfumes"
                      onClick={() => setMobileMenuOpen(false)}
                      className="px-4 py-3 rounded-lg text-gray-600 hover:bg-gray-50"
                    >
                      Manage Perfumes
                    </Link>
                    <Link
                      to="/admin/members"
                      onClick={() => setMobileMenuOpen(false)}
                      className="px-4 py-3 rounded-lg text-gray-600 hover:bg-gray-50"
                    >
                      Members
                    </Link>
                  </>
                )}

                <div className="border-t border-gray-200 mt-2 pt-4">
                  {isAuthenticated ? (
                    <>
                      <Link
                        to="/profile"
                        onClick={() => setMobileMenuOpen(false)}
                        className="flex items-center gap-3 px-4 py-3 text-gray-600"
                      >
                        <div className="w-8 h-8 bg-[#E5A347]/20 rounded-full flex items-center justify-center text-[#E5A347] font-medium">
                          {user?.name?.charAt(0) || 'U'}
                        </div>
                        <div>
                          <div className="font-medium text-[#2A2A5F]">{user?.name}</div>
                          <div className="text-xs text-gray-400">{isAdmin ? 'Admin' : 'Member'}</div>
                        </div>
                      </Link>
                      <button
                        onClick={() => { handleLogout(); setMobileMenuOpen(false); }}
                        className="w-full text-left px-4 py-3 text-red-500 hover:bg-red-50 rounded-lg"
                      >
                        Logout
                      </button>
                    </>
                  ) : (
                    <div className="flex gap-2 px-4">
                      <Link
                        to="/login"
                        onClick={() => setMobileMenuOpen(false)}
                        className="flex-1 text-center py-3 border border-[#2A2A5F] text-[#2A2A5F] rounded-lg font-medium"
                      >
                        Login
                      </Link>
                      <Link
                        to="/register"
                        onClick={() => setMobileMenuOpen(false)}
                        className="flex-1 text-center py-3 bg-[#E5A347] text-white rounded-lg font-medium"
                      >
                        Register
                      </Link>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </nav>
    </header>
  );
};

export default Header;
