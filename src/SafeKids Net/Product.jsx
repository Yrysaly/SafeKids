import React from "react";

export default function Product() {
  return (
    <section className="container page">
      <h2>Өнім — SafeKids Net</h2>
      <p className="lead">
        Инстаграм/Фейсбук секілді алаңдарды балалар үшін қауіпсіз етіп қайта құру.
      </p>

      <div className="features-grid">
        <article>
          <h3>Parental Control</h3>
          <p>Ата-аналар сүзгіні баптауға, уақыт пен қолжетімділікті бақылауға мүмкіндігі бар.</p>
        </article>

        <article>
          <h3>Automatic Content Filter</h3>
          <p>Мәтін мен суретті автоматты сүзгілеу — blacklist және модерация арқылы.</p>
        </article>

        <article>
          <h3>Moderator Panel</h3>
          <p>Модераторлар қауіпті посттарды шұғыл алып тастай алады.</p>
        </article>
      </div>
    </section>
  );
}