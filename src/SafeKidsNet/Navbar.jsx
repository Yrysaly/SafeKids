import React from 'react';
import { Link } from 'react-router-dom';

function Navbar() {
  return (
    <div className="navbar">
      <Link to="/">Home</Link>
      <Link to="/feed">Feed</Link>
      <Link to="/profile">Profile</Link>
      <Link to="/parents">Parents</Link>
      <Link to="/login">Login</Link>
    </div>
  );
}

export default Navbar;
