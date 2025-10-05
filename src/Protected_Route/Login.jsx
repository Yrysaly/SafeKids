import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./App.css";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  function handleSubmit(e) {
    e.preventDefault();

    if (email.trim() && password.trim()) {
      localStorage.setItem("auth", true);
      navigate("/dashboard");
    } else {
      alert("Email мен пароль енгізу керек!");
    }
  }

  return (
    <div className="login-page">
      <div className="login-card">
        <h2 className="login-title">Қош келдің!</h2>
        <form onSubmit={handleSubmit} className="login-form">
          <input
            type="email"
            placeholder="Email енгізіңіз"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <input
            type="password"
            placeholder="Пароль енгізіңіз"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <button type="submit">Кіру</button>
        </form>
      </div>
    </div>
  );
}