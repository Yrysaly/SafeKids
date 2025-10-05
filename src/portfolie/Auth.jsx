import React, { useState } from "react";
import './App.css'; // Стиль файлы

function Auth({ setUser }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  function login(e) {
    e.preventDefault();
    setUser({ name, email });
  }

  return (
    <div>
      {/* 🌌 Видео фон */}
      <video className="video-bg" autoPlay muted loop>
        <source src="/your-video.mp4" type="video/mp4" />
      </video>
      <div className="bg-overlay"></div>

      {/* 🔝 Навигация */}
      <nav className="navbar">
        <div className="logo">SafeKids Net</div>
        <div>
          <a href="/">Home</a>
          <a href="/profile">Profile</a>
          <a href="/login">Login</a>
        </div>
      </nav>

      {/* 🪪 Кіру формасы */}
      <div className="card">
        <h2>Кіру / Тіркелу</h2>
        <p>Өзіңіздің мәліметтеріңізді енгізіңіз</p>

        <form onSubmit={login}>
          <input
            type="text"
            placeholder="Атыңыз"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <button type="submit">Кіру</button>
        </form>
      </div>
    </div>
  );
}

export default Auth;
