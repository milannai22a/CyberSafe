import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { API, useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';

export default function AdminLoginPage() {
  const { adminLogin } = useAuth();
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [otp, setOtp] = useState('');
  const [form, setForm] = useState({ email: '', password: '' });
  const [showPass, setShowPass] = useState(false);

  const handleAdminLogin = async (e) => {
    e.preventDefault();
    if (!form.email || !form.password) return toast.error('Email and password required');
    setLoading(true);
    try {
      await API.post('/auth/admin/login', form);
      toast.success('OTP sent to admin email');
      setStep(2);
    } catch (e) {
      toast.error(e.response?.data?.message || 'Invalid admin credentials');
    }
    setLoading(false);
  };

  const handleVerifyOtp = async (e) => {
    e.preventDefault();
    if (otp.length !== 6) return toast.error('Enter 6-digit OTP');
    setLoading(true);
    try {
      const res = await API.post('/auth/admin/verify-otp', { otp });
      adminLogin(res.data.token);
      toast.success('Admin access granted!');
      navigate('/admin');
    } catch (e) {
      toast.error(e.response?.data?.message || 'Invalid OTP');
    }
    setLoading(false);
  };

  return (
    <div style={{ minHeight:'100vh', display:'flex', alignItems:'center', justifyContent:'center', padding:24, background:'var(--bg-primary)', position:'relative', overflow:'hidden' }}>
      <div style={{ position:'absolute', top:'20%', left:'15%', width:300, height:300, borderRadius:'50%', background:'radial-gradient(circle,rgba(255,71,87,0.05) 0%,transparent 70%)' }} />
      <div style={{ position:'absolute', bottom:'15%', right:'10%', width:350, height:350, borderRadius:'50%', background:'radial-gradient(circle,rgba(255,165,2,0.04) 0%,transparent 70%)' }} />

      <div style={{ maxWidth:420, width:'100%', position:'relative', zIndex:2 }}>
        <div style={{ textAlign:'center', marginBottom:36 }}>
          <Link to="/" style={{ display:'inline-flex', alignItems:'center', gap:10, textDecoration:'none', marginBottom:28 }}>
            <div style={{ width:40, height:40, borderRadius:10, background:'linear-gradient(135deg,#ff4757,#ffa502)', display:'flex', alignItems:'center', justifyContent:'center', fontSize:20 }}>🛡️</div>
            <span style={{ fontFamily:'Syne', fontWeight:800, fontSize:20, color:'#ff4757' }}>CyberSafe Admin</span>
          </Link>
          <h1 style={{ fontFamily:'Syne', fontSize:28, marginBottom:6 }}>Authority <span style={{ color:'#ff4757' }}>Access</span></h1>
          <p style={{ color:'#8899bb', fontSize:13 }}>Restricted — authorized personnel only</p>
        </div>

        <div className="card" style={{ borderColor:'rgba(255,71,87,0.2)', padding:32 }}>
          <div style={{ background:'rgba(255,71,87,0.07)', border:'1px solid rgba(255,71,87,0.2)', borderRadius:8, padding:'10px 14px', marginBottom:24, display:'flex', gap:8, alignItems:'center' }}>
            <span>⚠️</span>
            <span style={{ fontSize:12, color:'#ff9999' }}>Unauthorized access attempts are logged and reported.</span>
          </div>

          {step === 1 ? (
            <form onSubmit={handleAdminLogin}>
              <div className="form-group">
                <label className="form-label">Admin Email</label>
                <input value={form.email} onChange={e => setForm({...form, email:e.target.value})} type="email" className="form-input" placeholder="admin@cybersafe.in" autoComplete="off" />
              </div>
              <div className="form-group">
                <label className="form-label">Admin Password</label>
                <div style={{ position:'relative' }}>
                  <input value={form.password} onChange={e => setForm({...form, password:e.target.value})} type={showPass ? 'text' : 'password'} className="form-input" placeholder="Admin password" autoComplete="current-password" />
                  <button type="button" onClick={() => setShowPass(!showPass)} style={{ position:'absolute', right:12, top:'50%', transform:'translateY(-50%)', background:'none', border:'none', cursor:'pointer', color:'#8899bb', fontSize:16 }}>
                    {showPass ? '🙈' : '👁️'}
                  </button>
                </div>
              </div>
              <button type="submit" className="btn" style={{ width:'100%', background:'linear-gradient(135deg,#ff4757,#ffa502)', color:'#fff', boxShadow:'0 4px 20px rgba(255,71,87,0.25)' }} disabled={loading}>
                {loading ? <><span className="spinner" /> Verifying...</> : '🔐 Request Access'}
              </button>
            </form>
          ) : (
            <form onSubmit={handleVerifyOtp}>
              <div style={{ textAlign:'center', marginBottom:24 }}>
                <div style={{ fontSize:44, marginBottom:10 }}>📧</div>
                <p style={{ color:'#8899bb', fontSize:13 }}>OTP sent to admin email. Enter below to confirm identity.</p>
              </div>
              <div className="form-group">
                <label className="form-label">Admin OTP</label>
                <input value={otp} onChange={e => setOtp(e.target.value.replace(/\D/g,'').slice(0,6))} className="form-input" placeholder="000000" maxLength={6} style={{ fontSize:28, letterSpacing:12, textAlign:'center', fontFamily:'Syne', fontWeight:700 }} autoFocus />
              </div>
              <button type="submit" className="btn" style={{ width:'100%', marginBottom:10, background:'linear-gradient(135deg,#ff4757,#ffa502)', color:'#fff' }} disabled={loading || otp.length < 6}>
                {loading ? <><span className="spinner" /> Granting Access...</> : '✅ Enter Admin Panel'}
              </button>
              <button type="button" onClick={() => setStep(1)} className="btn btn-outline" style={{ width:'100%' }}>← Back</button>
            </form>
          )}
        </div>

        <p style={{ textAlign:'center', marginTop:20, fontSize:13, color:'#8899bb' }}>
          Not an admin? <Link to="/login" style={{ color:'#00d4ff' }}>User Login</Link>
        </p>
      </div>
    </div>
  );
}
