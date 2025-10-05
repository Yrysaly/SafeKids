import React, { useContext } from 'react';
import ThemeContext from './ThemeContext';
import LanguageContext from './LanguageContext';
import translations from './translations';

function Child() {
  const theme = useContext(ThemeContext);
  const { language, setLanguage } = useContext(LanguageContext);

  const t = translations[language]; 

  const handleChange = (e) => {
    setLanguage(e.target.value);
  };

  return (
    <div>
      <p>{t.theme}: {theme}</p>
      <p>{t.language}: {language}</p>

      <label>{t.chooseLanguage}: </label>
      <select value={language} onChange={handleChange}>
        <option value="kk">Қазақша</option>
        <option value="ru">Русский</option>
        <option value="en">English</option>
      </select>
    </div>
  );
}

export default Child;
