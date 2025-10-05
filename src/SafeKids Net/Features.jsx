import React from "react";

export default function Features() {
  return (
    <section className="container page">
      <h2>Негізгі мүмкіндіктер</h2>
      <ul className="feature-list">
        <li><strong>Қара сөздер сүзгісі:</strong> мәтінді автоматты түрде тазарту.</li>
        <li><strong>Сурет модерациясы:</strong> қауіпті кескіндерді анықтау (болашақта AI).</li>
        <li><strong>Пайдаланушы ролдері:</strong> ата-ана, модератор, бала.</li>
        <li><strong>Жылдам есептер:</strong> модераторға тапсыру (report).</li>
      </ul>
    </section>
  );
}