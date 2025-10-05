
import { useState } from "react";

export default function Settings() {
  const [username, setUsername] = useState("Елжан");
  const [password, setPassword] = useState("");
  const [theme, setTheme] = useState("light");
  const [lang, setLang] = useState("kk");
  const [parentControl, setParentControl] = useState(true);
  const [filterLevel, setFilterLevel] = useState("medium");

  return (
    <div className="settings-page">
      <h2>⚙️ Баптаулар</h2>

      {/* 1. Профиль */}
      <div className="setting-item">
        <label>Аты:</label>
        <input 
          type="text" 
          value={username} 
          onChange={(e) => setUsername(e.target.value)} 
        />
      </div>

      <div className="setting-item">
        <label>Пароль:</label>
        <input 
          type="password" 
          placeholder="Жаңа пароль" 
          value={password} 
          onChange={(e) => setPassword(e.target.value)} 
        />
      </div>

      {/* 2. Қауіпсіздік */}
      <div className="setting-item">
        <label>Контент сүзгісі:</label>
        <select value={filterLevel} onChange={(e) => setFilterLevel(e.target.value)}>
          <option value="strict">Қатаң</option>
          <option value="medium">Орташа</option>
          <option value="light">Жеңіл</option>
        </select>
      </div>

      {/* 3. Ата-ана бақылауы */}
      <div className="setting-item">
        <label>
          <input
            type="checkbox"
            checked={parentControl}
            onChange={() => setParentControl(!parentControl)}
          />
          Ата-ана бақылауы
        </label>
      </div>

      {/* 4. Тақырып */}
      <div className="setting-item">
        <label>Тақырып:</label>
        <select value={theme} onChange={(e) => setTheme(e.target.value)}>
          <option value="light">Ашық</option>
          <option value="dark">Қараңғы</option>
        </select>
      </div>

      {/* 5. Тіл */}
      <div className="setting-item">
        <label>Тіл:</label>
        <select value={lang} onChange={(e) => setLang(e.target.value)}>
          <option value="kk">Қазақша</option>
          <option value="ru">Орысша</option>
          <option value="en">Ағылшынша</option>
        </select>
      </div>

      <button className="btn-save">💾 Сақтау</button>
    </div>
  );
}