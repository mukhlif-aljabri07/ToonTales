import React from 'react';
import { useLocation, Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import {
  FaShoppingCart,
  FaSignOutAlt,
  FaPaintBrush
} from 'react-icons/fa';
import logo from '../../assets/images/logo.png';
import './Header.css';

const Header = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { currentUser, logout } = useAuth();

  const isLoggedIn = !!currentUser;

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const handleCartClick = () => {
    navigate('/cart');
  };

  // Check active route
  const isActive = (path) => {
    if (path === '/') return location.pathname === '/';
    return location.pathname.startsWith(path);
  };

  return (
    <header className="header">
      <div className="header-container">

        {/* LEFT: LOGO */}
        <div className="header-left">
          <Link to="/" className="logo-link">
            <img
              src={logo}
              alt="Logo"
              className="header-logo"
            />
          </Link>
        </div>

        {/* CENTER: NAVIGATION */}
        {isLoggedIn && (
          <nav className="header-center">
            <Link
              to="/"
              className={`nav-link ${isActive('/') ? 'active' : ''}`}
            >
              <span>Home</span>
            </Link>

            <Link
              to="/books"
              className={`nav-link ${isActive('/books') ? 'active' : ''}`}
            >
              <span>Books</span>
            </Link>

            <Link
              to="/generate"
              className={`nav-link ${isActive('/generate') ? 'active' : ''}`}
            >
              <span>Generate Story</span>
            </Link>

            {/* ✅ NEW DRAW STORY PAGE */}
            <Link
              to="/draw-your-story"
              className={`nav-link ${isActive('/draw-your-story') ? 'active' : ''}`}
            >
              <span>Draw Your Story</span>
            </Link>

            <Link
              to="/interactive"
              className={`nav-link ${isActive('/interactive') ? 'active' : ''}`}
            >
              <span>Interactive Stories</span>
            </Link>
          </nav>
        )}

        {/* RIGHT: CART + USER */}
        <div className="header-right">
          {isLoggedIn ? (
            <>
              {/* CART */}
              <button
                className="cart-button"
                onClick={handleCartClick}
                aria-label="Shopping Cart"
              >
                <FaShoppingCart className="cart-icon" />
                <span className="cart-count">0</span>
              </button>

              {/* USER */}
              <div className="user-profile">
                <div className="user-avatar">
                  {currentUser?.email?.charAt(0).toUpperCase() || 'U'}
                </div>
              </div>

              {/* LOGOUT */}
              <button
                className="logout-button"
                onClick={handleLogout}
              >
                <FaSignOutAlt className="logout-icon" />
                <span className="logout-text">Logout</span>
              </button>
            </>
          ) : (
            <div className="auth-buttons">
              <button
                className="login-button"
                onClick={() => navigate('/login')}
              >
                Login
              </button>
              <button
                className="signup-button"
                onClick={() => navigate('/register')}
              >
                Sign Up
              </button>
            </div>
          )}
        </div>

      </div>
    </header>
  );
};

export default Header;
