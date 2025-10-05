import { Link, useNavigate } from "react-router-dom";
import "./App.css";

export default function Navbar() {
  const navigate = useNavigate();

  function handleLogout() {
    localStorage.removeItem("auth"); 
    navigate("/login"); 
  }

  return (
    <nav>
      <Link to="/">Home</Link>
      <Link to="/about">About</Link>
      <Link to="/dashboard">Dashboard</Link>
      <Link to="/profile">Profile</Link>
      <Link to="/dynamic/1">Dynamic</Link>

      <button className="logout-btn" onClick={handleLogout}>
        Шығу
      </button>
    </nav>
  );
}