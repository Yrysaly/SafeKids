import React from "react";
import { Link } from "react-router-dom";


export default function Home() {
  return (
    <section className="hero">
      <div className="container hero-inner">
        <div className="hero-content">
          <h1>SafeKids Net — балаларға арналған қауіпсіз әлеуметтік желі</h1>
          <p>
            Балаларды жарамсыз контенттен қорғап, ата-ана бақылауын және модерацияны қамтамасыз етеміз.
          </p>
          <div className="hero-actions">
            <Link to="/product" className="btn primary">Өнім туралы</Link>
            <Link to="/features" className="btn ghost">Функциялар</Link>
          </div>
        </div>

        <div className="hero-media" aria-hidden="true">
          <div className="phone-mock">
            {/* Фон сурет/скриншот қойуға болады */}
          </div>
        </div>
      </div>
    </section>
  );
}

