import React, { createContext, useState, useContext } from 'react';
import api from '../services/api';
import { useEffect } from 'react';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
  const stored = localStorage.getItem('user');
  return stored ? JSON.parse(stored) : null;
});
  const [token, setToken] = useState(localStorage.getItem('token'));
  useEffect(() => {
  if (token) {
    api.defaults.headers.common['Authorization'] = `Bearer ${token}`;
  }
}, [token]);

  const login = async (email, password) => {
    try {
      const response = await api.post('/login', { email, password });
      const { user: userData, token: authToken } = response.data;
      api.defaults.headers.common['Authorization'] = `Bearer ${authToken}`;
      localStorage.setItem('token', authToken);
      localStorage.setItem('user', JSON.stringify(userData));
      setUser(userData);
      setToken(authToken);

      return userData;
    } catch (error) {
      throw error.response?.data?.message || 'Login failed';
    }
  };

  const register = async (name, email, password, password_confirmation) => {
  try {
    const response = await api.post('/register', {
      name,
      email,
      password,
      password_confirmation,
    });

    const { user: userData, token: authToken } = response.data;

    api.defaults.headers.common['Authorization'] = `Bearer ${authToken}`;

    localStorage.setItem('token', authToken);
    localStorage.setItem('user', JSON.stringify(userData));
    setUser(userData);
    setToken(authToken);

    return userData;

  } catch (error) {
    throw error.response?.data?.message || 'Register failed';
  }
};

  const logout = async () => {
  try {
    await api.post('/logout');
  } catch (e) {
    console.error('Logout API failed', e);
  }

  delete api.defaults.headers.common['Authorization'];

  localStorage.removeItem('token');
  localStorage.removeItem('user');
  setUser(null);
  setToken(null);
};

  return (
    <AuthContext.Provider value={{ user, token, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
