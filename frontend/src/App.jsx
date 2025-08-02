// src/App.jsx
import React, { useEffect } from 'react';
import { useAuth } from './context/AuthContext.jsx';
import { useNavigate, useLocation, Routes, Route } from 'react-router-dom';

import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import Landing from './pages/Landing.jsx';
import Login from './pages/Login.jsx';
import Register from './pages/Register.jsx';
import Profile from './pages/Profile.jsx';
import TodoList from './pages/TodoList.jsx';
import Quotes from './pages/Quotes.jsx';
import Tips from './pages/Tips.jsx';
import AddQuote from './pages/AddQuote.jsx';
import ProtectedRoute from './components/ProtectedRoute.jsx';

export default function App() {
  const { token } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    // Если нет токена и текущий маршрут не /login и не /register — сразу кидаем на /login
    if (!token && !['/login', '/register'].includes(location.pathname)) {
      navigate('/login', { replace: true });
    }
  }, [token, location, navigate]);

  return (
    <>
      <Header />
      <div style={{height: "90vh !important"}} className="container">
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          {/* Все остальные — только для залогиненных */}
          <Route path="/profile" element={
            <ProtectedRoute><Profile /></ProtectedRoute>
          }/>
          <Route path="/todo" element={
            <ProtectedRoute><TodoList /></ProtectedRoute>
          }/>
          <Route path="/quotes" element={<Quotes />} />
          <Route path="/tips" element={<Tips />} />
          <Route path="/add-quote" element={
            <ProtectedRoute><AddQuote /></ProtectedRoute>
          }/>
        </Routes>
      </div>
      <Footer />
    </>
  );
}
