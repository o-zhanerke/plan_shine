// src/context/AuthContext.jsx
import React, { createContext, useState, useEffect, useContext } from 'react';
import api from '../utils/api';

const AuthContext = createContext();
export function useAuth() { return useContext(AuthContext); }

export default function AuthProvider({ children }) {
  const [token, setToken] = useState(localStorage.getItem('token'));
  const [user, setUser]   = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const init = async () => {
      if (token) {
        // ставим заголовок
        api.defaults.headers.common['Authorization'] = `Bearer ${token}`;
        try {
          // подгружаем профиль
          const res = await api.get('/profile');
          setUser(res.data);
        } catch {
          // если токен битый — выкидываем
          localStorage.removeItem('token');
          setToken(null);
          setUser(null);
        }
      }
      setLoading(false);
    };
    init();
  }, [token]);

  const login = async (email, password) => {
    const res = await api.post('/auth/login', { email, password });
    const tkn = res.data.token;
    localStorage.setItem('token', tkn);
    setToken(tkn);
    api.defaults.headers.common['Authorization'] = `Bearer ${tkn}`;
    setUser(res.data.user);
    return res;
  };

  const logout = () => {
    setToken(null);
    setUser(null);
    localStorage.removeItem('token');
    delete api.defaults.headers.common['Authorization'];
  };

  const register = formData =>
    api.post('/auth/register', formData, { headers: { 'Content-Type': 'multipart/form-data' } });

  if (loading) {
    return <div className="container">Загрузка...</div>;
  }

  return (
    <AuthContext.Provider value={{ token, user, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}
