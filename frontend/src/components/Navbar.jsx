import { Link, useNavigate } from 'react-router-dom';
import { useContext, useState } from 'react';
import { AuthContext } from '../context/AuthContext';

export default function Navbar() {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavigation = (path) => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    navigate(path);
    setMobileMenuOpen(false);
  };

  const handleLogout = () => {
    logout();
    navigate('/');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <nav className="bg-gradient-to-r from-secondary to-blue-900 text-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <button
            onClick={() => handleNavigation('/')}
            className="flex items-center space-x-2 cursor-pointer hover:opacity-80 transition-opacity"
          >
            <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center font-bold">
              🚗
            </div>
            <span className="text-xl font-bold">CarWash</span>
          </button>

          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-8">
            <button
              onClick={() => handleNavigation('/')}
              className="hover:text-primary transition-colors cursor-pointer"
            >
              Beranda
            </button>
            <button
              onClick={() => handleNavigation('/services')}
              className="hover:text-primary transition-colors cursor-pointer"
            >
              Layanan
            </button>
            <button
              onClick={() => handleNavigation('/booking')}
              className="hover:text-primary transition-colors cursor-pointer"
            >
              Pesan
            </button>
            <button
              onClick={() => handleNavigation('/contact')}
              className="hover:text-primary transition-colors cursor-pointer"
            >
              Kontak
            </button>
          </div>

          {/* Auth Buttons / User Menu */}
          <div className="hidden md:flex items-center space-x-4">
            {user ? (
              <>
                {user.role === 'admin' && (
                  <button
                    onClick={() => handleNavigation('/dashboard')}
                    className="bg-primary px-4 py-2 rounded-full hover:bg-orange-600 transition-colors cursor-pointer"
                  >
                    Dashboard
                  </button>
                )}
                <button
                  onClick={handleLogout}
                  className="border border-white px-4 py-2 rounded hover:bg-white hover:text-secondary transition-colors"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <button
                  onClick={() => handleNavigation('/login')}
                  className="border border-white px-4 py-2 rounded hover:bg-white hover:text-secondary transition-colors cursor-pointer"
                >
                  Masuk
                </button>
                <button
                  onClick={() => handleNavigation('/booking')}
                  className="bg-primary px-4 py-2 rounded-full hover:bg-orange-600 transition-colors cursor-pointer"
                >
                  Daftar
                </button>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-white"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden pb-4 border-t border-blue-700">
            <button
              onClick={() => handleNavigation('/')}
              className="block w-full text-left py-2 text-white hover:text-primary cursor-pointer"
            >
              Beranda
            </button>
            <button
              onClick={() => handleNavigation('/services')}
              className="block w-full text-left py-2 text-white hover:text-primary cursor-pointer"
            >
              Layanan
            </button>
            <button
              onClick={() => handleNavigation('/booking')}
              className="block w-full text-left py-2 text-white hover:text-primary cursor-pointer"
            >
              Pesan
            </button>
            <button
              onClick={() => handleNavigation('/contact')}
              className="block w-full text-left py-2 text-white hover:text-primary cursor-pointer"
            >
              Kontak
            </button>
            {user ? (
              <>
                {user.role === 'admin' && (
                  <button
                    onClick={() => handleNavigation('/dashboard')}
                    className="block w-full text-left py-2 text-primary font-semibold cursor-pointer"
                  >
                    Dashboard
                  </button>
                )}
                <button
                  onClick={handleLogout}
                  className="block w-full text-left py-2 text-white hover:text-primary"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <button
                  onClick={() => handleNavigation('/login')}
                  className="block w-full text-left py-2 text-white hover:text-primary cursor-pointer"
                >
                  Masuk
                </button>
                <button
                  onClick={() => handleNavigation('/booking')}
                  className="block w-full text-left py-2 text-white hover:text-primary cursor-pointer"
                >
                  Daftar
                </button>
              </>
            )}
          </div>
        )}
      </div>
    </nav>
  );
}
