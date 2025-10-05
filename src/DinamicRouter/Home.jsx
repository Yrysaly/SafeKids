import React from 'react';
import { Link } from 'react-router-dom';

function Home() {
  return (
    <div>
      <h1>Басты бет</h1>
      <Link to="/posts">Менің посттарым</Link>
    </div>
  );
}

export default Home;
