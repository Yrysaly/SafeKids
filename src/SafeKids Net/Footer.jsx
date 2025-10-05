import React from "react";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <h4>SafeKids Net</h4>
            <p>Балаларға арналған қауіпсіз әлеуметтік орта.</p>
          </div>
          <div>
            <h5>Баптаулар</h5>
            <ul>
              <li>Парент-контроль</li>
              <li>Қауіпсіздік</li>
              <li>Тілдер</li>
            </ul>
          </div>
          <div>
            <h5>Компания</h5>
            <ul>
              <li>Біз туралы</li>
              <li>Жұмыс</li>
              <li>Құпиялылық</li>
            </ul>
          </div>
        </div>
        <p className="muted">© {new Date().getFullYear()} SafeKids Net</p>
      </div>
    </footer>
  );
}