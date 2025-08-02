// src/pages/TodoList.jsx

import { useState, useEffect } from 'react';
import api from '../utils/api';

export default function TodoList() {
  const [tasks, setTasks] = useState([]);
  const [text, setText] = useState('');

  // Правильно — /tasks, а не /
  const fetchTasks = async () => {
    try {
      const res = await api.get('/tasks');
      setTasks(res.data);
    } catch (err) {
      console.error('Ошибка при загрузке задач:', err);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const addTask = async () => {
    if (!text) return;
    await api.post('/tasks', { text });
    setText('');
    fetchTasks();
  };

  const toggleTask = async (id, done) => {
    await api.patch(`/tasks/${id}`, { done: !done });
    fetchTasks();
  };

  const deleteTask = async (id) => {
    await api.delete(`/tasks/${id}`);
    fetchTasks();
  };

  return (
    <div className="container">
      <h2>ToDo List</h2>
      <div style={{ display: 'flex', margin: '1rem 0' }}>
        <input
          type="text"
          value={text}
          onChange={e => setText(e.target.value)}
          placeholder="Новая задача"
          className="input"
        />
        <button onClick={addTask} className="button" style={{ marginLeft: '0.5rem' }}>
          Add
        </button>
      </div>
      <ul>
        {tasks.map(t => (
          <li key={t.id} className="list-item">
            <span style={t.done ? { textDecoration: 'line-through', color: '#888' } : {}}>
              {t.text}
            </span>
            <div>
              <button
                onClick={() => toggleTask(t.id, t.done)}
                style={{ background: 'none', border: 'none', color: '#1e3a8a', cursor: 'pointer', marginRight: '0.5rem' }}
              >
                {t.done ? 'Undo' : 'Done'}
              </button>
              <button
                onClick={() => deleteTask(t.id)}
                style={{ background: 'none', border: 'none', color: '#e53e3e', cursor: 'pointer' }}
              >
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
