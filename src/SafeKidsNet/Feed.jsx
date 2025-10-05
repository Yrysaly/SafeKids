import React from 'react';
import { filterText } from './filterContent';

function Feed() {
  const posts = [
    { id: 1, text: 'Сәлем достар!' },
    { id: 2, text: 'Бұл боқ сөз бар пост' },
  ];

  return (
    <div>
      <h2>Лента</h2>
      {posts.map(post => (
        <div key={post.id} className="card">
          {filterText(post.text)}
        </div>
      ))}
    </div>
  );
}

export default Feed;
