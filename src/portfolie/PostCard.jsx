import React from "react";

function PostCard({ post }) {
  return (
    <article className="postcard">
      <h3>{post.author}</h3>
      <p>{post.text}</p>
      {post.image && <img src={post.image} alt="post" className="post-img" />}
    </article>
  );
}

export default PostCard;