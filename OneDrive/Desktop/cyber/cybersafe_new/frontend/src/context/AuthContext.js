import React, { createContext, useContext, useState, useEffect } from 'react';
import axios from 'axios';

const AuthContext = createContext();

export const API = axios.create({
  baseURL: process.env.REACT_APP_API_URL
    ? `${process.env.REACT_APP_API_URL}/api`
    : '/api'
});
API.interceptors.request.use(config => {
  const token = localStorage.getItem('cs_token') || localStorage.getItem('cs_admin_token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('cs_token');
    const userData = localStorage.getItem('cs_user');
    const adminToken = localStorage.getItem('cs_admin_token');
    if (token && userData) { try { setUser(JSON.parse(userData)); } catch(e){} }
    if (adminToken) setIsAdmin(true);
    setLoading(false);
  }, []);

  const login = (token, userData) => {
    localStorage.setItem('cs_token', token);
    localStorage.setItem('cs_user', JSON.stringify(userData));
    setUser(userData);
  };
  const adminLogin = (token) => {
    localStorage.setItem('cs_admin_token', token);
    setIsAdmin(true);
  };
  const logout = () => {
    localStorage.removeItem('cs_token');
    localStorage.removeItem('cs_user');
    setUser(null);
  };
  const adminLogout = () => {
    localStorage.removeItem('cs_admin_token');
    setIsAdmin(false);
  };

  return (
    <AuthContext.Provider value={{ user, isAdmin, loading, login, logout, adminLogin, adminLogout, API }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
