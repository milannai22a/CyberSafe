import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider, useAuth } from './context/AuthContext';

import Navbar from './components/Navbar';
import Footer from './components/Footer';

import HomePage from './pages/HomePage';
import RegisterPage from './pages/RegisterPage';
import LoginPage from './pages/LoginPage';
import AlexPage from './pages/AlexPage';
import AwarenessPage from './pages/AwarenessPage';
import ProfilePage from './pages/ProfilePage';
import AdminLoginPage from './pages/AdminLoginPage';
import AdminDashboard from './pages/AdminDashboard';

const ProtectedRoute = ({ children }) => {
  const { user, loading } = useAuth();
  if (loading) return <div style={{display:'flex',alignItems:'center',justifyContent:'center',height:'100vh'}}><div className="spinner" style={{width:40,height:40}}/></div>;
  return user ? children : <Navigate to="/login" replace />;
};

const AdminRoute = ({ children }) => {
  const { isAdmin, loading } = useAuth();
  if (loading) return <div style={{display:'flex',alignItems:'center',justifyContent:'center',height:'100vh'}}><div className="spinner" style={{width:40,height:40}}/></div>;
  return isAdmin ? children : <Navigate to="/admin/login" replace />;
};

const AppLayout = ({ children, noNav }) => (
  <>
    {!noNav && <Navbar />}
    {children}
    {!noNav && <Footer />}
  </>
);

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<AppLayout><HomePage /></AppLayout>} />
      <Route path="/register" element={<AppLayout noNav><RegisterPage /></AppLayout>} />
      <Route path="/login" element={<AppLayout noNav><LoginPage /></AppLayout>} />
      <Route path="/admin/login" element={<AppLayout noNav><AdminLoginPage /></AppLayout>} />
      <Route path="/alex" element={<AppLayout><ProtectedRoute><AlexPage /></ProtectedRoute></AppLayout>} />
      <Route path="/awareness" element={<AppLayout><AwarenessPage /></AppLayout>} />
      <Route path="/profile" element={<AppLayout><ProtectedRoute><ProfilePage /></ProtectedRoute></AppLayout>} />
      <Route path="/admin" element={<AdminRoute><AdminDashboard /></AdminRoute>} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <Router>
        <Toaster
          position="top-right"
          toastOptions={{
            style: { background: '#0d1f3c', color: '#e8f0fe', border: '1px solid rgba(0,212,255,0.3)', fontFamily: 'DM Sans' },
            success: { iconTheme: { primary: '#00ff88', secondary: '#050a14' } },
            error: { iconTheme: { primary: '#ff4757', secondary: '#050a14' } },
          }}
        />
        <AppRoutes />
      </Router>
    </AuthProvider>
  );
}
