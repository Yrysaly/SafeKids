import React, { useState } from "react";

const blacklist = ["жаман", "теріс", "hate", "kill"];

export default function SafeKids() {
  const [role, setRole] = useState("child");
  const [posts, setPosts] = useState([]);
  const [text, setText] = useState("");
  const [image, setImage] = useState(null);
  const [reports, setReports] = useState([]);

  function filterText(input) {
    let result = input;
    blacklist.forEach((word) => {
      const re = new RegExp(word, "gi");
      result = result.replace(re, "***");
    });
    return result;
  }

  function isImageSafe(file) {
    if (!file) return true;
    return !file.name.toLowerCase().includes("bad");
  }

  function handlePost() {
    if (!text) return;
    const safeText = filterText(text);

    if (!isImageSafe(image)) {
      alert("⚠️ Сурет қауіпті! Жіберілмейді.");
      return;
    }

    setPosts([...posts, { text: safeText, image, id: Date.now() }]);
    setText("");
    setImage(null);
  }

  function handleReport(postId) {
    setReports([...reports, postId]);
    alert("✅ Репорт модераторға жіберілді!");
  }

  return (
    <div className="app">
      <header>
        <h1>SafeKids Net</h1>
        <div className="roles">
          <label>Рөлді таңда: </label>
          <select value={role} onChange={(e) => setRole(e.target.value)}>
            <option value="child">Бала</option>
            <option value="parent">Ата-ана</option>
            <option value="moderator">Модератор</option>
          </select>
        </div>
      </header>

      <main>
        {role === "child" && (
          <div className="new-post">
            <textarea
              placeholder="Жаңа пост..."
              value={text}
              onChange={(e) => setText(e.target.value)}
            />
            <input type="file" onChange={(e) => setImage(e.target.files[0])} />
            <button onClick={handlePost}>Жариялау</button>
          </div>
        )}

        <div className="feed">
          <h2>Лента</h2>
          {posts.map((post) => (
            <div key={post.id} className="post">
              <p>{post.text}</p>
              {post.image && <p>📷 {post.image.name}</p>}

              {role === "child" && (
                <button onClick={() => handleReport(post.id)}>Report 🚩</button>
              )}

              {role === "moderator" && reports.includes(post.id) && (
                <div className="moderation">
                  <p>⚠️ Бұл постқа шағым түсті!</p>
                  <button
                    onClick={() =>
                      setPosts(posts.filter((p) => p.id !== post.id))
                    }
                  >
                    Өшіру
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>

        {role === "parent" && (
          <div className="parent-panel">
            <h2>Ата-ана панелі</h2>
            <p>🕒 Экран уақытын бақылау</p>
            <p>🔒 Контент сүзгілерін қосу</p>
            <p>📊 Бала әрекеттерінің есебі</p>
          </div>
        )}
      </main>
    </div>
  );
}
