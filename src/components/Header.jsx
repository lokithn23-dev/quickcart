<<<<<<< HEAD
import '../styles/Header.css';

function Header({ cartItemCount, onCartClick }) {
  return (
    <header className="header">
      <div className="header-container">
        <div className="header-content">

          <div>
            <h1 className="header-title">🛒 QuickCart</h1>
            <p className="header-subtitle">Your one-stop shop</p>
          </div>

          <button className="cart-icon-btn" onClick={onCartClick}>
            🛒
            {cartItemCount > 0 && (
              <span className="cart-badge">{cartItemCount}</span>
            )}
          </button>

        </div>
=======
import React from 'react';
import '../styles/Header.css';

function Header() {
  return (
    <header className="header">
      <div className="header-container">
        <h1 className="header-title">🛒 QuickCart</h1>
        <p className="header-subtitle">Your one-stop shop for everything</p>
>>>>>>> 8dc45515305e82967a8709d2a82fd07c55c774c4
      </div>
    </header>
  );
}

export default Header;