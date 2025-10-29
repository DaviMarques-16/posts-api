'use client';
import { useEffect, useState } from 'react';
import api from '../lib/api';

export default function Posts() {
  const [posts, setPosts] = useState<any[]>([]);


//req get da api: atualiza o array do estado
  useEffect(() => {
    api.get('/posts')

      .then(res => {
        console.log('Posts recebidos:', res.data);
        setPosts(res.data);
      })
      .catch(err => console.error('Erro ao buscar posts:', err));
  }, []);

  return (
    <div>
      <h1>Posts Públicos</h1>
      <ul>
        {posts.map(p => (
          <li key={p.id}>
           {p.content}
          </li>
        ))}
      </ul>
    </div>
  );
}
