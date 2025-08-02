import { useState,useEffect } from 'react';
import api from '../utils/api';

export default function Quotes() {
  const [quotes,setQuotes]=useState([]);
  useEffect(()=>{api.get('/quotes').then(res=>setQuotes(res.data));},[]);
  return (
    <div className="container">
      <h2>Цитаты</h2>
      <ul>
        {quotes.map(q=> <li key={q.id} className="list-item">{q.text}</li>)}
      </ul>
    </div>
  )
}
