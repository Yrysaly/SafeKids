import React, { useState } from "react";

function Moderator({ blacklist, setBlacklist }) {
  const [word, setWord] = useState("");

  function addWord(e) {
    e.preventDefault();
    if (!word.trim()) return;
    setBlacklist([...blacklist, word.trim()]);
    setWord("");
  }

  return (
    <section>
      <h2>Модератор панелі</h2>
      <ul>
        {blacklist.map((w, i) => (
          <li key={i}>{w}</li>
        ))}
      </ul>
      <form onSubmit={addWord}>
        <input
          placeholder="Жаңа тыйым салынған сөз"
          value={word}
          onChange={(e) => setWord(e.target.value)}
        />
        <button className="btn">Қосу</button>
      </form>
    </section>
  );
}

export default Moderator;