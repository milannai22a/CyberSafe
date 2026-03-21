import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { API, useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';

export default function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ uniqueId: '', password: '' });
  const [otp, setOtp] = useState('');
  const [userId, setUserId] = useState('');
  const [showPass, setShowPass] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    if (!form.uniqueId || !form.password) return toast.error('All fields required');
    setLoading(true);
    try {
      const res = await API.post('/auth/login', form);
      setUserId(res.data.userId);
      toast.success('OTP sent to your registered email!');
      setStep(2);
    } catch (e) {
      toast.error(e.response?.data?.message || 'Invalid credentials');
    }
    setLoading(false);
  };

  const handleVerifyOtp = async (e) => {
    e.preventDefault();
    if (otp.length !== 6) return toast.error('Enter 6-digit OTP');
    setLoading(true);
    try {
      const res = await API.post('/auth/login/verify-otp', { userId, otp });
      login(res.data.token, res.data.user);
      toast.success(`Welcome back, ${res.data.user.username}! 🛡️`);
      navigate('/');
    } catch (e) {
      toast.error(e.response?.data?.message || 'Invalid OTP');
    }
    setLoading(false);
  };

  return (
    <div style={{ minHeight:'100vh', display:'flex', alignItems:'stretch', background:'var(--bg-primary)' }}>
      {/* Left — Form */}
      <div style={{ flex:1, display:'flex', flexDirection:'column', justifyContent:'center', alignItems:'center', padding:48 }} className="login-panel">
        <div style={{ maxWidth:400, width:'100%' }}>
          <Link to="/" style={{ display:'inline-flex', alignItems:'center', gap:10, textDecoration:'none', marginBottom:40 }}>
            <div style={{ width:38, height:38, borderRadius:9, background:'linear-gradient(135deg,#00d4ff,#7c4dff)', display:'flex', alignItems:'center', justifyContent:'center', fontSize:18 }}>🛡️</div>
            <span style={{ fontFamily:'Syne', fontWeight:800, fontSize:20, color:'#00d4ff' }}>CyberSafe</span>
          </Link>

          <h1 style={{ fontFamily:'Syne', fontSize:30, fontWeight:800, marginBottom:8 }}>Welcome Back</h1>
          <p style={{ color:'#8899bb', marginBottom:36, fontSize:14 }}>Login to access your dashboard and Alex AI</p>

          {step === 1 ? (
            <form onSubmit={handleLogin}>
              <div className="form-group">
                <label className="form-label">Unique ID</label>
                <input value={form.uniqueId} onChange={e => setForm({...form, uniqueId:e.target.value})} className="form-input" placeholder="CS12345678ABCD" autoComplete="off" />
                <p className="form-hint">Sent to your email during registration</p>
              </div>
              <div className="form-group">
                <label className="form-label">Password</label>
                <div style={{ position:'relative' }}>
                  <input value={form.password} onChange={e => setForm({...form, password:e.target.value})} type={showPass ? 'text' : 'password'} className="form-input" placeholder="Your password" autoComplete="current-password" />
                  <button type="button" onClick={() => setShowPass(!showPass)} style={{ position:'absolute', right:12, top:'50%', transform:'translateY(-50%)', background:'none', border:'none', cursor:'pointer', color:'#8899bb', fontSize:16 }}>
                    {showPass ? '🙈' : '👁️'}
                  </button>
                </div>
              </div>
              <button type="submit" className="btn btn-primary" style={{ width:'100%', marginTop:8 }} disabled={loading}>
                {loading ? <><span className="spinner" /> Verifying...</> : 'Continue →'}
              </button>
            </form>
          ) : (
            <form onSubmit={handleVerifyOtp}>
              <div style={{ background:'rgba(0,212,255,0.05)', border:'1px solid rgba(0,212,255,0.2)', borderRadius:10, padding:'14px 18px', marginBottom:24 }}>
                <p style={{ color:'#8899bb', fontSize:13, margin:0 }}>📧 A 6-digit OTP has been sent to your registered email. Enter it below.</p>
              </div>
              <div className="form-group">
                <label className="form-label">Email OTP</label>
                <input value={otp} onChange={e => setOtp(e.target.value.replace(/\D/g,'').slice(0,6))} className="form-input" placeholder="000000" maxLength={6} style={{ fontSize:28, letterSpacing:12, textAlign:'center', fontFamily:'Syne', fontWeight:700 }} autoFocus />
              </div>
              <button type="submit" className="btn btn-primary" style={{ width:'100%', marginBottom:10 }} disabled={loading || otp.length < 6}>
                {loading ? <><span className="spinner" /> Verifying...</> : '🔓 Login'}
              </button>
              <button type="button" onClick={() => setStep(1)} className="btn btn-outline" style={{ width:'100%' }}>← Back</button>
            </form>
          )}

          <p style={{ textAlign:'center', marginTop:24, color:'#8899bb', fontSize:14 }}>
            New here? <Link to="/register" style={{ color:'#00d4ff', fontWeight:600 }}>Create Account</Link>
          </p>
          <p style={{ textAlign:'center', marginTop:8, color:'#8899bb', fontSize:14 }}>
            Authority? <Link to="/admin/login" style={{ color:'#ffa502', fontWeight:600 }}>Admin Login</Link>
          </p>
        </div>
      </div>

      {/* Right — Info */}
      <div style={{ flex:1, display:'flex', flexDirection:'column', justifyContent:'center', alignItems:'center', padding:48, borderLeft:'1px solid rgba(0,212,255,0.08)', position:'relative', overflow:'hidden' }} className="login-info">
        <div style={{ position:'absolute', top:'20%', right:'10%', width:280, height:280, borderRadius:'50%', background:'radial-gradient(circle,rgba(0,212,255,0.07) 0%,transparent 70%)' }} />
        <div style={{ maxWidth:380, position:'relative', zIndex:2 }}>
          <div style={{ fontSize:72, marginBottom:28, textAlign:'center' }}>🤖</div>
          <h2 style={{ fontFamily:'Syne', fontSize:26, marginBottom:14, textAlign:'center' }}>Meet <span style={{ color:'#00d4ff' }}>Alex</span></h2>
          <p style={{ color:'#8899bb', textAlign:'center', fontSize:15, lineHeight:1.7, marginBottom:32 }}>Your AI cyber crime investigator. Get your complaint filed professionally and track it to justice.</p>
          {[
            { icon:'🔍', text:'Analyzes your cyber crime instantly' },
            { icon:'📋', text:'Generates professional NCC reports' },
            { icon:'⚡', text:'Submits complaints automatically' },
            { icon:'📡', text:'Tracks your case in real-time' },
          ].map((f,i) => (
            <div key={i} style={{ display:'flex', gap:12, alignItems:'center', marginBottom:12, padding:'10px 14px', background:'rgba(0,212,255,0.04)', border:'1px solid rgba(0,212,255,0.1)', borderRadius:10 }}>
              <span style={{ fontSize:18 }}>{f.icon}</span>
              <span style={{ color:'#8899bb', fontSize:13 }}>{f.text}</span>
            </div>
          ))}
        </div>
      </div>

      <style>{`@media(max-width:768px){ .login-info{display:none!important;} }`}</style>
    </div>
  );
}
