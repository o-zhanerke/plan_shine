import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async e => {
    e.preventDefault();
    await login(email, password);
    navigate('/todo');
  };

  return (
    <div className="container">
      <form onSubmit={handleSubmit} className="form">
        <h2 style={{ textAlign: 'center' }}>Login</h2>
        <input type="email" placeholder="Email" className="input" value={email} onChange={e => setEmail(e.target.value)} />
        <input type="password" placeholder="Password" className="input" value={password} onChange={e => setPassword(e.target.value)} />
        <p onClick={() => navigate('/register')}>else you don't have an account Register</p>
        <button type="submit" className="button">Login</button>
      </form>
    </div>
  );
}
