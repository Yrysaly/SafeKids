import React from "react";
import { Link } from "react-router-dom";

function Header({ user, setUser, parentControl, togglePC }) {
  return (
    <header className="header">
      <h1>SafeKids Net</h1>
      <nav>
        <Link to="/">Home</Link>
        <Link to="/profile">Profile</Link>
        <Link to="/moderator">Moderator</Link>
        <Link to="/settings">Settings</Link>
        {!user ? (
          <Link to="/auth">Login</Link>
        ) : (
          <button className="btn" onClick={() => setUser(null)}>
            Logout
          </button>
        )}
      </nav>
      <button className="btn small" onClick={togglePC}>
        {parentControl ? "Parental: ON" : "Parental: OFF"}
      </button>
    </header>
  );
}

export default Header;