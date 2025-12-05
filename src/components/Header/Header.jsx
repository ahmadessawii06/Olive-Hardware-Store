// src/components/common/Header/Header.jsx
import React, { useState } from "react";
import "./Header.css";
import Home from "../../pages/Home/Home";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [cartCount] = useState(0);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <header className="header">
      <div className="header-container">
        {/* Logo Section */}
        <div className="header-logo">
          <div className="logo-icon">
            <svg viewBox="0 0 100 100" className="logo-svg">
              <circle
                cx="50"
                cy="50"
                r="45"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              />
              <path
                d="M30 50 Q50 30, 70 50 Q50 70, 30 50"
                fill="currentColor"
                opacity="0.3"
              />
              <circle cx="50" cy="50" r="15" fill="currentColor" />
            </svg>
          </div>
          <div className="logo-text">
            <h1 className="brand-name">OLIVE</h1>
            <p className="brand-subtitle">HARDWARE STORE</p>
          </div>
        </div>

        {/* Navigation */}
        <nav className={`nav ${isMenuOpen ? "nav-open" : ""}`}>
          <ul className="nav-list">
            <li className="nav-item">
              <a href="#home" className="nav-link">
                Home
              </a>
            </li>
            <li className="nav-item">
              <a href="#processors" className="nav-link">
                PROCESSORS
              </a>
            </li>
            <li className="nav-item">
              <a href="#graphics" className="nav-link">
                Graphics cards
              </a>
            </li>
            <li className="nav-item">
              <a href="#motherboards" className="nav-link">
                Matherboards
              </a>
            </li>
            <li className="nav-item">
              <a href="#motherboards" className="nav-link">
                Cases
              </a>
            </li>
          </ul>
        </nav>

        {/* Cart Button */}
        <div className="header-actions">
          <button className="btn-cart">
            <svg
              className="cart-icon"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
              />
            </svg>
            <span className="cart-badge">{cartCount}</span>
            <span className="cart-text">ADD TO CART</span>
          </button>

          {/* Mobile Menu Toggle */}
          <button
            className="menu-toggle"
            onClick={toggleMenu}
            aria-label="Toggle menu"
          >
            <span className="menu-icon"></span>
            <span className="menu-icon"></span>
            <span className="menu-icon"></span>
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
