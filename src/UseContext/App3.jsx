import React, { useState } from 'react';
import ThemeContext from './ThemeContext';
import LanguageContext from './LanguageContext';
import Child from './Child';
import Child2 from './Child2';

function App3() {
  const [theme, setTheme] = useState('light');
  const [language, setLanguage] = useState('kk'); 

  function changeTheme() {
    if (theme === 'light') {
      setTheme('dark');
      document.body.style.backgroundColor = 'black';
      document.body.style.color = 'white';
    } else {
      setTheme('light');
      document.body.style.backgroundColor = 'white';
      document.body.style.color = 'black';
    }
  }

  return (
    <div>
      <ThemeContext.Provider value={theme}>
        <LanguageContext.Provider value={{ language, setLanguage }}>
          <Child />
          <Child2 />
        </LanguageContext.Provider>
      </ThemeContext.Provider>
      <button onClick={changeTheme}>{theme}</button>
    </div>
  );
}

export default App3;
