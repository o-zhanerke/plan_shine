import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../utils/api';

export default function AddQuote() {
  const [text,setText]=useState('');
  const navigate=useNavigate();
  const submit=async()=>{ if(!text) return; await api.post('/quotes',{text}); navigate('/quotes'); };
  return (
    <div className="container">
      <div className="form">
        <h2>Свой цитат қосу</h2>
        <input type="text" placeholder="Ваш цитат" className="input" value={text} onChange={e=>setText(e.target.value)} />
        <button onClick={submit} className="button">Add</button>
      </div>
    </div>
  )
}
