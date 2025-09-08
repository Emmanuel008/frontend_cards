import React from 'react';

function Navbar({ onLoginClick }) {
  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div className="navbar-brand">My App</div>
        <button className="btn btn-login" onClick={onLoginClick}>Login</button>
      </div>
    </nav>
  );
}

export default Navbar;


