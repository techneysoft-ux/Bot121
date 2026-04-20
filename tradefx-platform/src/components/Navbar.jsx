import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  const navLinks = [
    { path: '/', label: 'Home' },
    { path: '/about', label: 'About Us' },
    { path: '/features', label: 'Features' },
    { path: '/faq', label: 'FAQ' },
    { path: '/contact', label: 'Contact Us' },
  ];

  return (
    <nav className="relative bg-dark-surface/90 backdrop-blur-xl border-b border-accent-blue/30 sticky top-0 z-50 shadow-2xl shadow-accent-blue/20">
      <div className="absolute inset-0 bg-gradient-to-r from-accent-blue/5 via-transparent to-accent-blue/5"></div>
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <Link to="/" className="flex items-center space-x-3 group">
            <div className="relative h-16 w-40">
              <img 
                src="/bot121-logo.png" 
                alt="BOT121" 
                className="h-full w-full object-contain filter brightness-110 contrast-110"
              />
            </div>
          </Link>

          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`relative text-sm font-medium transition-all duration-300 group ${
                  isActive(link.path)
                    ? 'text-accent-blue-light'
                    : 'text-text-secondary hover:text-accent-blue'
                }`}
              >
                {link.label}
                <span className={`absolute -bottom-1 left-0 h-0.5 bg-gradient-to-r from-accent-blue to-blue-400 transition-all duration-300 ${
                  isActive(link.path) ? 'w-full' : 'w-0 group-hover:w-full'
                }`}></span>
              </Link>
            ))}
            <Link
              to="/login"
              className="relative text-sm font-medium text-accent-blue hover:text-accent-blue-light transition-all duration-300 group"
            >
              Login
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-accent-blue to-blue-400 group-hover:w-full transition-all duration-300"></span>
            </Link>
            <Link
              to="/register"
              className="btn-primary text-sm py-2.5 px-6"
            >
              Register
            </Link>
          </div>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-text-primary focus:outline-none hover:text-accent-blue transition-colors"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              {isOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden bg-dark-surface/95 backdrop-blur-xl border-t border-accent-blue/30 animate-slide-down shadow-xl">
          <div className="px-4 pt-2 pb-4 space-y-2">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className={`block py-3 px-4 text-sm font-medium rounded-lg transition-all ${
                  isActive(link.path)
                    ? 'text-accent-blue bg-accent-blue/10'
                    : 'text-text-secondary hover:text-accent-blue hover:bg-accent-blue/5'
                }`}
              >
                {link.label}
              </Link>
            ))}
            <Link
              to="/login"
              onClick={() => setIsOpen(false)}
              className="block py-3 px-4 text-sm text-accent-blue font-medium rounded-lg hover:bg-accent-blue/5 transition-all"
            >
              Login
            </Link>
            <Link
              to="/register"
              onClick={() => setIsOpen(false)}
              className="block py-3 px-4 text-center bg-gradient-to-r from-accent-blue to-blue-500 text-white rounded-lg font-medium text-sm shadow-lg shadow-accent-blue/30"
            >
              Register
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
