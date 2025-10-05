import React from "react";
import { Link } from "react-router-dom";
import logo from "./logo.png"; 

export default function Header() {
  return (
    <header className="site-header">
      <div className="container header-inner">
        <div className="brand">
          <img src={logo} alt="SafeKids Logo" className="logo" />
          <span className="brand-title">SafeKids Net</span>
        </div>

        <nav className="nav">
          <Link to="/">Үй</Link>
          <Link to="/product">Өнім</Link>
          <Link to="/features">Функциялар</Link>
          <Link to="/about">Біз туралы</Link>
          <Link to="/contact">Байланыс</Link>
        </nav>

        <div className="header-cta">
          <button className="btn primary">Тегін сынақ</button>
        </div>
      </div>
    </header>
  );
}