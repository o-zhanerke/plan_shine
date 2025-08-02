import { useState,useEffect } from 'react';
import api from '../utils/api';

export default function Tips() {
  const [tips,setTips]=useState([]);
  useEffect(()=>{api.get('/tips').then(res=>setTips(res.data));},[]);
  return (
    <div className="container">
      <h2>Кеңестер</h2>
      <ul>
        {tips.map(t=> <li key={t.id} className="list-item">{t.text}</li>)}
      </ul>
    </div>
  )
}
