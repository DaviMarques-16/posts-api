import axios from "axios";

const api = axios.create({
  baseURL: 'http://localhost:8000/api',
    headers: {  
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  },
});
//withCredentials: true -> só se for necessário enviar cookies junto com a requisição

//Adiciona o token a cada requisição, se disponível
//O config é o objeto de configuração da requisição e contém todas as informações dela.
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;
