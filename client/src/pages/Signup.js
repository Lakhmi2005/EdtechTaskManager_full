import React, { useState, useEffect } from 'react';
import API from '../api';
import { useNavigate } from 'react-router-dom';

export default function Signup(){
  const [email,setEmail]=useState('');
  const [password,setPassword]=useState('');
  const [role,setRole]=useState('student');
  const [teacherId,setTeacherId]=useState('');
  const [teachers, setTeachers] = useState([]);
  const [msg,setMsg]=useState('');
  const nav = useNavigate();

  useEffect(()=> {
    const fetchTeachers = async () => {
      try {
        const res = await API.get('/public/teachers');
        setTeachers(res.data.teachers || []);
      } catch (e) {
        setTeachers([]);
      }
    };
    fetchTeachers();
  },[]);

  const submit = async (e) => {
    e.preventDefault();
    try {
      await API.post('/auth/signup', { email, password, role, teacherId: role==='student' ? teacherId : undefined });
      setMsg('Signup successful — please login');
      nav('/login');
    } catch (err) {
      setMsg(err.response?.data?.message || err.message);
    }
  };

  return (
    <div className="form">
      <h2>Signup</h2>
      <form onSubmit={submit}>
        <input placeholder="email" value={email} onChange={e=>setEmail(e.target.value)} />
        <input placeholder="password" type="password" value={password} onChange={e=>setPassword(e.target.value)} />
        <select value={role} onChange={e=>setRole(e.target.value)}>
          <option value="student">Student</option>
          <option value="teacher">Teacher</option>
        </select>
        {role === 'student' && (
          <>
            <p>Enter teacher ID (or choose from list)</p>
            <input placeholder="teacherId" value={teacherId} onChange={e=>setTeacherId(e.target.value)} />
            {teachers.length>0 && (
              <select onChange={e=>setTeacherId(e.target.value)} value={teacherId}>
                <option value="">— choose teacher —</option>
                {teachers.map(t=> <option key={t._id} value={t._id}>{t.email}</option>)}
              </select>
            )}
          </>
        )}
        <button>Signup</button>
      </form>
      {msg && <p>{msg}</p>}
    </div>
  );
}
