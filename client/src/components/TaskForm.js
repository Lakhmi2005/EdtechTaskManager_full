import React, { useState } from 'react';

export default function TaskForm({ onCreate, userId }) {
  const [title,setTitle]=useState('');
  const [description,setDescription]=useState('');
  const [dueDate,setDueDate]=useState('');
  const [progress,setProgress]=useState('not-started');

  const submit = (e) => {
    e.preventDefault();
    if (!title) return alert('title required');
    onCreate({ userId, title, description, dueDate: dueDate||undefined, progress });
    setTitle(''); setDescription(''); setDueDate(''); setProgress('not-started');
  };

  return (
    <form className="task-form" onSubmit={submit}>
      <h3>Create Task</h3>
      <input placeholder="title" value={title} onChange={e=>setTitle(e.target.value)} />
      <input placeholder="description" value={description} onChange={e=>setDescription(e.target.value)} />
      <input type="date" value={dueDate} onChange={e=>setDueDate(e.target.value)} />
      <select value={progress} onChange={e=>setProgress(e.target.value)}>
        <option value="not-started">Not started</option>
        <option value="in-progress">In progress</option>
        <option value="completed">Completed</option>
      </select>
      <button>Create</button>
    </form>
  );
}
