import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Register() {
  const [form, setForm] = useState({ name: '', email: '', password: '', avatar: null });
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleChange = ({ target }) => {
    const { name, value, files } = target;
    setForm(prev => ({ ...prev, [name]: name === 'avatar' ? files[0] : value }));
  };

  const handleSubmit = async e => {
    e.preventDefault();
    const data = new FormData(); Object.entries(form).forEach(([k,v]) => data.append(k, v));
    await register(data);
    navigate('/login');
  };

  return (
    <div className="container">
      <form onSubmit={handleSubmit} className="form">
        <h2 style={{ textAlign: 'center' }}>Register</h2>
        <input name="name" type="text" placeholder="Name" className="input" value={form.name} onChange={handleChange} />
        <input name="email" type="email" placeholder="Email" className="input" value={form.email} onChange={handleChange} />
        <input name="password" type="password" placeholder="Password" className="input" value={form.password} onChange={handleChange} />
        <input name="avatar" type="file" className="input" onChange={handleChange} />
        <p onClick={() => navigate('/login')}>else you have an account login</p>
        <button type="submit" className="button">Register</button>
      </form>
    </div>
  )
}
