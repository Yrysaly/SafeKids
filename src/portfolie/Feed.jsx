import React, { useState } from "react";
import PostCard from "./PostCard";

function Feed({ user, sanitize, parentControl }) {
  const [posts, setPosts] = useState([]);
  const [text, setText] = useState("");
  const [image, setImage] = useState(null);

  function handleSubmit(e) {
    e.preventDefault();
    if (!text.trim()) return;
    const clean = parentControl ? sanitize(text) : text;
    const newPost = {
      id: Date.now(),
      author: user ? user.name : "Қонақ",
      text: clean,
      image,
    };
    setPosts([newPost, ...posts]);
    setText("");
    setImage(null);
  }

  function handleImage(e) {
    const file = e.target.files[0];
    if (file) {
      setImage(URL.createObjectURL(file)); // mock preview
    }
  }

  return (
    <section>
      <h2>Лента</h2>
      {user && (
        <form className="composer" onSubmit={handleSubmit}>
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Жаңа пост..."
          />
          <input type="file" accept="image/*" onChange={handleImage} />
          <button className="btn">Жариялау</button>
        </form>
      )}

      <div className="posts">
        {posts.map((p) => (
          <PostCard key={p.id} post={p} />
        ))}
      </div>
    </section>
  );
}

export default Feed;