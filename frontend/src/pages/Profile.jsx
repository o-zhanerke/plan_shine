// src/pages/Profile.jsx
import React, { useState, useEffect } from 'react';
import api from '../utils/api';
import { useAuth } from '../context/AuthContext.jsx';

export default function Profile() {
  const { token, logout } = useAuth();
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!token) return;
    api.get('/profile')
      .then(res => setProfile(res.data))
      .catch(() => {
        // например, токен устарел
        logout();
      })
      .finally(() => setLoading(false));
  }, [token]);

  if (loading) return <div className="container">Загрузка...</div>;
  if (!profile) return <div className="container">Нет данных профиля</div>;

  return (
    <div className="container">
      <h2>Профиль</h2>
      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginTop: '1rem' }}>
        {profile.avatar_url ? (
          <img
            src={`http://localhost:5000${profile.avatar_url}`}
            alt="Avatar"
            style={{ width: '100px', height: '100px', borderRadius: '50%', objectFit: 'cover' }}
          />
        ) : (
          <div style={{ width: '100px', height: '100px', borderRadius: '50%', backgroundColor: '#ccc' }} />
        )}
        <div>
          <p><strong>Имя:</strong> {profile.name}</p>
          <p><strong>Email:</strong> {profile.email}</p>
        </div>
      </div>
    </div>
  );
}
