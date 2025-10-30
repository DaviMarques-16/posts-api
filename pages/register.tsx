import { useState } from 'react';
import api from '../lib/api';
import { useRouter } from 'next/router';

export default function Register() {
    const [form, setForm] = useState({ name:'', email:'', password:''});
    const router = useRouter();

    //lidando com as mudanças no formulário
    //
    const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value});
}