'use client';
import { useEffect, useState } from 'react';
import api from '@/lib/api';

export default function Posts() {
  const [posts, setPosts] = useState<any[]>([]);

  useEffect(() => {
    api.get('/posts')
      .then(res => {
        console.log('Posts recebidos:', res.data);
        // 👇 Ajuste conforme formato real da API:
        const dados = Array.isArray(res.data) ? res.data : res.data.data;
        setPosts(dados);
      })
      .catch(err => console.error('Erro ao buscar posts:', err));
  }, []);

  return (
    <div>
      <h1 className='font-bold'>Posts Públicos</h1>
      <ul>
        {posts.map(p => (
          <li key={p.id}>
            {p.conteudo}
          </li>
        ))}
      </ul>
    </div>
  );
}
