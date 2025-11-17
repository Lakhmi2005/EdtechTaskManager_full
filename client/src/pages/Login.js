import React, { useState, useContext } from 'react';
import API from '../api';
import { AuthContext } from '../authContext';
import { useNavigate } from 'react-router-dom';

export default function Login(){
  const [email,setEmail]=useState('');
  const [password,setPassword]=useState('');
  const { login } = useContext(AuthContext);
  const nav = useNavigate();
  const [msg, setMsg] = useState('');

  const submit = async (e) => {
    e.preventDefault();
    try {
      const { data } = await API.post('/auth/login', { email, password });
      if (data.success) {
        login(data.token, data.user);
        setMsg('Logged in');
        nav('/');
      } else setMsg(data.message || 'Login failed');
    } catch (err) {
      setMsg(err.response?.data?.message || err.message);
    }
  };

  return (
    <div className="form">
      <h2>Login</h2>
      <form onSubmit={submit}>
        <input placeholder="email" value={email} onChange={e=>setEmail(e.target.value)} />
        <input placeholder="password" type="password" value={password} onChange={e=>setPassword(e.target.value)} />
        <button>Login</button>
      </form>
      {msg && <p>{msg}</p>}
    </div>
  );
}
