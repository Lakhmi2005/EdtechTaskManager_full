import React from 'react';

export default function TaskList({ tasks = [], onUpdate, onDelete, currentUserId }) {
  return (
    <div className="task-list">
      <h3>Tasks ({tasks.length})</h3>
      {tasks.length === 0 && <p>No tasks</p>}
      {tasks.map(t => (
        <div key={t._id} className="task-card">
          <h4>{t.title}</h4>
          <p>{t.description}</p>
          <p>Progress:
            <select value={t.progress} onChange={e => onUpdate(t._id, { progress: e.target.value })} disabled={t.userId !== currentUserId}>
              <option value="not-started">Not started</option>
              <option value="in-progress">In progress</option>
              <option value="completed">Completed</option>
            </select>
          </p>
          <p>Due: {t.dueDate ? new Date(t.dueDate).toLocaleDateString() : 'N/A'}</p>
          <p>Creator: {t.userId}</p>
          {t.userId === currentUserId && <button onClick={() => onDelete(t._id)}>Delete</button>}
        </div>
      ))}
    </div>
  );
}
