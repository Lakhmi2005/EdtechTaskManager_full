import React, { useContext, useEffect, useState } from 'react';
import API from '../api';
import { AuthContext } from '../authContext';
import TaskList from '../components/TaskList';
import TaskForm from '../components/TaskForm';
import { useNavigate } from 'react-router-dom';

export default function Dashboard(){
  const { user, logout } = useContext(AuthContext);
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState('');
  const nav = useNavigate();
  const [msg, setMsg] = useState('');

  useEffect(() => {
    if (!user) {
      setMsg('Please login to manage tasks.');
      return;
    }
    fetchTasks();
  }, [user]);

  const fetchTasks = async () => {
    try {
      const res = await API.get('/tasks');
      if (res.data.success) setTasks(res.data.tasks);
    } catch (err) {
      setMsg(err.response?.data?.message || err.message);
    }
  };

  const onCreate = async (payload) => {
    try {
      payload.userId = user.id;
      const res = await API.post('/tasks', payload);
      if (res.data.success) {
        setTasks(prev => [res.data.task, ...prev]);
      }
    } catch (e) { setMsg(e.response?.data?.message || e.message); }
  };

  const onUpdate = async (id, payload) => {
    try {
      const res = await API.put(`/tasks/${id}`, payload);
      if (res.data.success) {
        setTasks(prev => prev.map(t => t._id === id ? res.data.task : t));
      }
    } catch (e) { setMsg(e.response?.data?.message || e.message); }
  };

  const onDelete = async (id) => {
    try {
      const res = await API.delete(`/tasks/${id}`);
      if (res.data.success) {
        setTasks(prev => prev.filter(t => t._id !== id));
      }
    } catch (e) { setMsg(e.response?.data?.message || e.message); }
  };

  const filtered = filter ? tasks.filter(t => t.progress === filter) : tasks;

  return (
    <div className="dashboard">
      <h2>Dashboard</h2>
      <div>
        {user ? (
          <div>
            <p>Logged in as <strong>{user.email}</strong> ({user.role})</p>
            {user.role === 'student' && <p>Assigned Teacher: {user.teacherId || 'N/A'}</p>}
            <button onClick={() => { logout(); nav('/login'); }}>Logout</button>
          </div>
        ) : (<p>Please login</p>)}
      </div>

      <div className="controls">
        <label>Filter by progress:
          <select value={filter} onChange={e=>setFilter(e.target.value)}>
            <option value="">All</option>
            <option value="not-started">Not started</option>
            <option value="in-progress">In progress</option>
            <option value="completed">Completed</option>
          </select>
        </label>
      </div>

      {user && <TaskForm onCreate={onCreate} userId={user.id}/>}

      <TaskList tasks={filtered} onUpdate={onUpdate} onDelete={onDelete} currentUserId={user?.id} />
      {msg && <p>{msg}</p>}
    </div>
  );
}
