'use client';
import React, { useState } from 'react';
import api from '@/lib/api';
import { useRouter } from 'next/navigation';

export default function Register() {
    const [form, setForm] = useState({ name:'', email:'', password:''});
    const router = useRouter();

    //lidando com as mudanças no formulário
    //e = objeto de evento: detalhes do evento disparado (input)
    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => 
        setForm({ ...form, [e.target.name]: e.target.value});

    async function handleSubmit(e: React.FormEvent) {
        e.preventDefault(); //impede que a página recarregue ao enviar o formulário
        try {
            const res = await api.post('/register', form);
            localStorage.setItem('token', res.data.token); //salva o token (que veio da api) no localStorage
            router.push('/posts');
        } catch (err) {
            alert("Erro ao registrar o usuário!");
        }
    };

    return (
        <div className="flex flex-col justify-center items-center min-h-screen">
            <h1 className='text-2xl font-bold'>Registrar</h1>
            <form 
            onSubmit={handleSubmit} 
            className="flex flex-col w-[60%] space-y-4 mt-4">
                <input name='name' onChange={handleChange} placeholder='Nome' />
                <input name='email' onChange={handleChange} placeholder='Email' />
                <input name='password' type='password' onChange={handleChange} placeholder='Password'/>

                <button 
                    type="submit" 
                    className="bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition">
                    Registrar
                </button>
            </form>
        </div>
    );
}