import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { FaPaw, FaBars, FaTimes, FaShieldAlt, FaSignOutAlt, FaUser } from 'react-icons/fa';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const [isOpen, setIsOpen]         = useState(false);
  const [dropdownOpen, setDropdown] = useState(false);
  const location  = useLocation();
  const navigate  = useNavigate();
  const { user, isLoggedIn, isAdmin, logout } = useAuth();

  const navLinks = [
    { path: '/',         label: 'Home' },
    { path: '/animals',  label: 'Find a Friend' },
    { path: '/volunteer',label: 'Volunteer' },
    { path: '/about',    label: 'About Us' }
  ];

  const isActive = (path) => location.pathname === path;

  const handleLogout = () => {
    logout();
    setDropdown(false);
    navigate('/login');
  };

  return (
    <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2 group">
            <div className="bg-gradient-to-br from-primary-500 to-primary-700 p-2 rounded-full transform group-hover:rotate-12 transition-transform duration-300">
              <FaPaw className="text-white text-2xl" />
            </div>
            <span className="font-heading text-2xl font-bold bg-gradient-to-r from-primary-600 to-primary-400 bg-clip-text text-transparent">
              Compassionate Hub
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-6">
            {navLinks.map((link) => (
              <Link key={link.path} to={link.path}
                className={`font-medium transition-all duration-300 relative ${isActive(link.path) ? 'text-primary-600' : 'text-gray-700 hover:text-primary-500'}`}>
                {link.label}
                {isActive(link.path) && <span className="absolute -bottom-1 left-0 w-full h-0.5 bg-primary-600 rounded-full"></span>}
              </Link>
            ))}

            {isLoggedIn ? (
              <div className="relative">
                <button onClick={() => setDropdown(!dropdownOpen)}
                  className="flex items-center gap-2 bg-gray-100 hover:bg-gray-200 px-4 py-2 rounded-full transition-colors">
                  <div className="w-7 h-7 bg-primary-500 rounded-full flex items-center justify-center text-white font-bold text-sm">
                    {user?.name?.charAt(0).toUpperCase()}
                  </div>
                  <span className="font-medium text-gray-700 text-sm">{user?.name?.split(' ')[0]}</span>
                </button>

                {dropdownOpen && (
                  <div className="absolute right-0 mt-2 w-52 bg-white rounded-2xl shadow-xl border py-2 z-50">
                    <div className="px-4 py-2 border-b">
                      <p className="font-semibold text-gray-800 text-sm">{user?.name}</p>
                      <p className="text-xs text-gray-500 truncate">{user?.email}</p>
                    </div>
                    {isAdmin && (
                      <Link to="/admin" onClick={() => setDropdown(false)}
                        className="flex items-center gap-2 px-4 py-2 text-sm text-primary-600 hover:bg-primary-50 transition-colors">
                        <FaShieldAlt className="text-xs"/> Admin Panel
                      </Link>
                    )}
                    <Link to="/profile" onClick={() => setDropdown(false)}
                      className="flex items-center gap-2 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors">
                      <FaUser className="text-xs"/> My Profile
                    </Link>
                    <button onClick={handleLogout}
                      className="flex items-center gap-2 w-full px-4 py-2 text-sm text-red-600 hover:bg-red-50 transition-colors">
                      <FaSignOutAlt className="text-xs"/> Sign Out
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <div className="flex items-center gap-3">
                <Link to="/login" className="font-medium text-gray-700 hover:text-primary-600 transition-colors">Sign In</Link>
                <Link to="/register" className="btn-primary py-2 px-5 text-sm">Register</Link>
              </div>
            )}
          </div>

          {/* Mobile Toggle */}
          <button onClick={() => setIsOpen(!isOpen)} className="md:hidden text-gray-700 hover:text-primary-600 transition-colors">
            {isOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden py-4 space-y-2 animate-fadeInUp border-t">
            {navLinks.map((link) => (
              <Link key={link.path} to={link.path} onClick={() => setIsOpen(false)}
                className={`block py-2 px-4 rounded-lg transition-all ${isActive(link.path) ? 'bg-primary-50 text-primary-600 font-semibold' : 'text-gray-700 hover:bg-gray-50'}`}>
                {link.label}
              </Link>
            ))}
            {isLoggedIn ? (
              <>
                {isAdmin && (
                  <Link to="/admin" onClick={() => setIsOpen(false)} className="block py-2 px-4 rounded-lg text-primary-600 font-semibold hover:bg-primary-50">
                    🛡️ Admin Panel
                  </Link>
                )}
                <button onClick={() => { handleLogout(); setIsOpen(false); }}
                  className="block w-full text-left py-2 px-4 rounded-lg text-red-600 hover:bg-red-50">
                  Sign Out
                </button>
              </>
            ) : (
              <div className="flex gap-2 pt-2">
                <Link to="/login"    onClick={() => setIsOpen(false)} className="flex-1 text-center py-2 px-4 border border-primary-500 text-primary-600 rounded-full font-medium">Sign In</Link>
                <Link to="/register" onClick={() => setIsOpen(false)} className="flex-1 text-center btn-primary">Register</Link>
              </div>
            )}
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
