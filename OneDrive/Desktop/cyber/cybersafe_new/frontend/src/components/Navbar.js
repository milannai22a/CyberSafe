import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';

export default function Navbar() {
  const { user, logout } = useAuth();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => setMenuOpen(false), [location]);

  const handleLogout = () => {
    logout();
    toast.success('Logged out successfully');
    navigate('/');
  };

  const navLinks = [
    { to: '/', label: 'Home' },
    { to: '/alex', label: '🤖 Alex AI', protected: true },
    { to: '/awareness', label: 'Awareness' },
    { to: '/profile', label: 'My Account', protected: true },
  ];

  return (
    <nav style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 1000,
      background: scrolled ? 'rgba(5,10,20,0.95)' : 'transparent',
      backdropFilter: scrolled ? 'blur(20px)' : 'none',
      borderBottom: scrolled ? '1px solid rgba(0,212,255,0.15)' : 'none',
      transition: 'all 0.3s ease',
      padding: '0 24px',
    }}>
      <div style={{ maxWidth: 1200, margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 72 }}>
        {/* Logo */}
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: 10, textDecoration: 'none' }}>
          <div style={{
            width: 36, height: 36, borderRadius: 8,
            background: 'linear-gradient(135deg, #00d4ff, #7c4dff)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 18, boxShadow: '0 0 15px rgba(0,212,255,0.4)',
          }}>🛡️</div>
          <div>
            <div style={{ fontFamily: 'Syne', fontWeight: 800, fontSize: 18, color: '#00d4ff', lineHeight: 1 }}>CyberSafe</div>
            <div style={{ fontSize: 10, color: '#8899bb', lineHeight: 1, letterSpacing: '0.5px' }}>AI CRIME SUPPORT</div>
          </div>
        </Link>

        {/* Desktop Nav */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }} className="nav-desktop">
          {navLinks.filter(l => !l.protected || user).map(link => (
            <Link key={link.to} to={link.to} style={{
              padding: '8px 16px', borderRadius: 8, fontSize: 14, fontWeight: 500,
              color: location.pathname === link.to ? '#00d4ff' : '#8899bb',
              background: location.pathname === link.to ? 'rgba(0,212,255,0.1)' : 'transparent',
              textDecoration: 'none', transition: 'all 0.2s',
              border: location.pathname === link.to ? '1px solid rgba(0,212,255,0.3)' : '1px solid transparent',
            }}
            onMouseEnter={e => { if(location.pathname !== link.to) e.target.style.color='#00d4ff'; }}
            onMouseLeave={e => { if(location.pathname !== link.to) e.target.style.color='#8899bb'; }}
            >{link.label}</Link>
          ))}
          {user ? (
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginLeft: 8 }}>
              <div style={{ padding: '6px 14px', borderRadius: 20, background: 'rgba(0,212,255,0.1)', border: '1px solid rgba(0,212,255,0.3)', fontSize: 13, color: '#00d4ff', fontFamily: 'Syne', fontWeight: 600 }}>
                👤 {user.username}
              </div>
              <button onClick={handleLogout} className="btn btn-outline btn-sm">Logout</button>
            </div>
          ) : (
            <div style={{ display: 'flex', gap: 8, marginLeft: 8 }}>
              <Link to="/login" className="btn btn-outline btn-sm">Login</Link>
              <Link to="/register" className="btn btn-primary btn-sm">Register</Link>
            </div>
          )}
        </div>

        {/* Mobile hamburger */}
        <button onClick={() => setMenuOpen(!menuOpen)} style={{ display: 'none', background: 'none', border: 'none', cursor: 'pointer', color: '#00d4ff', fontSize: 24 }} className="nav-mobile-btn">
          {menuOpen ? '✕' : '☰'}
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div style={{ background: 'rgba(5,10,20,0.98)', borderTop: '1px solid rgba(0,212,255,0.15)', padding: '16px 24px 24px' }}>
          {navLinks.filter(l => !l.protected || user).map(link => (
            <Link key={link.to} to={link.to} style={{ display: 'block', padding: '12px 0', color: location.pathname === link.to ? '#00d4ff' : '#e8f0fe', textDecoration: 'none', fontSize: 16, borderBottom: '1px solid rgba(0,212,255,0.08)' }}>{link.label}</Link>
          ))}
          <div style={{ marginTop: 16, display: 'flex', gap: 10 }}>
            {user ? <button onClick={handleLogout} className="btn btn-outline btn-sm">Logout</button>
              : <><Link to="/login" className="btn btn-outline btn-sm">Login</Link><Link to="/register" className="btn btn-primary btn-sm">Register</Link></>}
          </div>
        </div>
      )}

      <style>{`
        @media(max-width:768px){
          .nav-desktop{display:none!important;}
          .nav-mobile-btn{display:block!important;}
        }
      `}</style>
    </nav>
  );
}
