import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Header from "./Header";
import Footer from "./Footer";
import Home from "./Home";
import Product from "./Product";
import Features from "./Features";
import About from "./About";
import Contact from "./Contact";
import SafeKids from "./SafeKids";
import  Pricing from './Pricing'; 
import './App.css';
<img src="/images/secure-kids-illustration.png" alt="SafeKids banner" className="main-image" />

export default function App() {
  return (
    <Router>
      <div className="app">
        <Header />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/product" element={<Product />} />
            <Route path="/features" element={<Features />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/safe" element={<SafeKids />} /> {/* 👈 */}
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
} 