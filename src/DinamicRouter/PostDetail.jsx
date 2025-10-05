import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';

function PostDetail() {
  const { id } = useParams();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    axios.get(`https://jsonplaceholder.typicode.com/posts/${id}`)
      .then(res => {
        setData(res.data);
        setLoading(false);
      })
      .catch(err => {
        setError("Қате орын алды. Кейінірек қайталап көріңіз.");
        setLoading(false);
      });
  }, [id]);

  if (loading) return <p>Жүктелуде...</p>;
  if (error) return <p>{error}</p>;

  return (
    <div>
      <h1>{data.title}</h1>
      <p>{data.body}</p>
      <Link to="/posts">🔙 Артқа</Link>
    </div>
  );
}

export default PostDetail;
