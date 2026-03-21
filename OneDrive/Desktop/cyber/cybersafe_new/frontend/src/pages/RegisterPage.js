import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { API } from '../context/AuthContext';
import toast from 'react-hot-toast';

export default function RegisterPage() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [tempId, setTempId] = useState('');
  const [form, setForm] = useState({ fullName: '', email: '', phone: '' });
  const [otp, setOtp] = useState('');
  const [captchaChecked, setCaptchaChecked] = useState(false);
  const [otpResends, setOtpResends] = useState(0);

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const validateStep1 = () => {
    if (!form.fullName.trim()) return 'Full name is required';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) return 'Invalid email address';
    if (!/^\d{10}$/.test(form.phone)) return 'Phone must be 10 digits';
    if (!captchaChecked) return 'Please confirm you are human';
    return null;
  };

  const handleVerifyDetails = async () => {
    const err = validateStep1();
    if (err) return toast.error(err);
    setLoading(true);
    try {
      const res = await API.post('/auth/register/verify', form);
      setTempId(res.data.tempId);
      toast.success('OTP sent to your email!');
      setStep(2);
    } catch (e) {
      toast.error(e.response?.data?.message || 'Verification failed');
    }
    setLoading(false);
  };

  const handleVerifyOtp = async () => {
    if (otp.length !== 6) return toast.error('Enter 6-digit OTP');
    setLoading(true);
    try {
      await API.post('/auth/register/verify-otp', { tempId, otp });
      toast.success('OTP verified! Creating your account...');
      // Auto complete registration
      const res = await API.post('/auth/register/complete', { tempId });
      toast.success(res.data.message);
      setStep(3);
    } catch (e) {
      toast.error(e.response?.data?.message || 'Invalid OTP');
    }
    setLoading(false);
  };

  const handleResendOtp = async () => {
    if (otpResends >= 3) return toast.error('Max resend attempts reached');
    setLoading(true);
    try {
      await API.post('/auth/register/resend-otp', { tempId });
      setOtpResends(r => r + 1);
      toast.success('New OTP sent!');
    } catch (e) {
      toast.error(e.response?.data?.message || 'Failed to resend');
    }
    setLoading(false);
  };

  const s = { minHeight:'100vh', display:'flex', alignItems:'center', justifyContent:'center', padding:'24px', background:'var(--bg-primary)' };

  return (
    <div style={s}>
      <div style={{ maxWidth:480, width:'100%' }}>
        {/* Logo */}
        <div style={{ textAlign:'center', marginBottom:32 }}>
          <Link to="/" style={{ display:'inline-flex', alignItems:'center', gap:10, textDecoration:'none', marginBottom:24 }}>
            <div style={{ width:40, height:40, borderRadius:10, background:'linear-gradient(135deg,#00d4ff,#7c4dff)', display:'flex', alignItems:'center', justifyContent:'center', fontSize:20 }}>🛡️</div>
            <span style={{ fontFamily:'Syne', fontWeight:800, fontSize:22, color:'#00d4ff' }}>CyberSafe</span>
          </Link>
          <h1 style={{ fontSize:26, fontFamily:'Syne', marginBottom:6 }}>Create Your Account</h1>
          <p style={{ color:'#8899bb', fontSize:14 }}>Secure registration in 2 simple steps</p>
        </div>

        {/* Steps indicator */}
        <div style={{ display:'flex', alignItems:'center', gap:8, marginBottom:32 }}>
          {['Your Details','OTP Verify','Done'].map((label, i) => (
            <React.Fragment key={i}>
              <div style={{ flex:1, textAlign:'center' }}>
                <div style={{ width:30, height:30, borderRadius:'50%', margin:'0 auto 6px', display:'flex', alignItems:'center', justifyContent:'center', fontSize:12, fontWeight:700, background: step > i+1 ? '#00ff88' : step === i+1 ? '#00d4ff' : 'rgba(255,255,255,0.05)', color: step >= i+1 ? '#050a14' : '#445577', border: step === i+1 ? '2px solid #00d4ff' : 'none' }}>
                  {step > i+1 ? '✓' : i+1}
                </div>
                <div style={{ fontSize:10, color: step===i+1 ? '#00d4ff' : '#445577', fontFamily:'Syne', fontWeight:600 }}>{label}</div>
              </div>
              {i < 2 && <div style={{ height:2, flex:1, background: step > i+1 ? '#00ff88' : 'rgba(255,255,255,0.08)', marginBottom:20 }} />}
            </React.Fragment>
          ))}
        </div>

        <div className="card" style={{ padding:32 }}>
          {/* Step 1 */}
          {step === 1 && (
            <div>
              <h2 style={{ fontFamily:'Syne', fontSize:18, marginBottom:24, color:'#00d4ff' }}>📋 Your Information</h2>
              <div className="form-group">
                <label className="form-label">Full Name *</label>
                <input name="fullName" value={form.fullName} onChange={handleChange} className="form-input" placeholder="Enter your full name" />
              </div>
              <div className="form-group">
                <label className="form-label">Email Address *</label>
                <input name="email" type="email" value={form.email} onChange={handleChange} className="form-input" placeholder="your@email.com" />
                <p className="form-hint">Your login credentials will be sent to this email</p>
              </div>
              <div className="form-group">
                <label className="form-label">Phone Number *</label>
                <input name="phone" value={form.phone} onChange={handleChange} className="form-input" placeholder="10-digit number" maxLength={10} />
              </div>

              {/* Human check */}
              <div onClick={() => setCaptchaChecked(!captchaChecked)} style={{ display:'flex', alignItems:'center', gap:10, margin:'16px 0 24px', padding:'14px 16px', background:'rgba(0,212,255,0.05)', border:'1px solid rgba(0,212,255,0.2)', borderRadius:10, cursor:'pointer' }}>
                <div style={{ width:20, height:20, borderRadius:4, border:'2px solid', borderColor: captchaChecked ? '#00ff88' : '#445577', background: captchaChecked ? '#00ff88' : 'transparent', display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0 }}>
                  {captchaChecked && <span style={{ color:'#050a14', fontSize:12, fontWeight:700 }}>✓</span>}
                </div>
                <span style={{ fontSize:14, color:'#8899bb' }}>I am not a robot</span>
                <span style={{ marginLeft:'auto', fontSize:20 }}>🤖</span>
              </div>

              <button onClick={handleVerifyDetails} className="btn btn-primary" style={{ width:'100%' }} disabled={loading}>
                {loading ? <><span className="spinner" /> Sending OTP...</> : 'Send OTP →'}
              </button>
            </div>
          )}

          {/* Step 2 */}
          {step === 2 && (
            <div>
              <h2 style={{ fontFamily:'Syne', fontSize:18, marginBottom:12, color:'#00d4ff' }}>🔐 Verify OTP</h2>
              <p style={{ color:'#8899bb', marginBottom:28, fontSize:14 }}>6-digit OTP sent to <strong style={{ color:'#e8f0fe' }}>{form.email}</strong></p>
              <div className="form-group">
                <label className="form-label">Enter OTP</label>
                <input value={otp} onChange={e => setOtp(e.target.value.replace(/\D/g,'').slice(0,6))} className="form-input" placeholder="000000" maxLength={6} style={{ fontSize:28, letterSpacing:12, textAlign:'center', fontFamily:'Syne', fontWeight:700 }} autoFocus />
              </div>
              <button onClick={handleVerifyOtp} className="btn btn-primary" style={{ width:'100%', marginBottom:12 }} disabled={loading || otp.length < 6}>
                {loading ? <><span className="spinner" /> Verifying...</> : '✓ Verify & Create Account'}
              </button>
              {otpResends < 3 && (
                <button onClick={handleResendOtp} className="btn btn-outline" style={{ width:'100%' }} disabled={loading}>
                  Resend OTP ({3 - otpResends} remaining)
                </button>
              )}
            </div>
          )}

          {/* Step 3: Success */}
          {step === 3 && (
            <div style={{ textAlign:'center', padding:'10px 0' }}>
              <div style={{ fontSize:60, marginBottom:16 }}>🎉</div>
              <h2 style={{ fontFamily:'Syne', fontSize:24, color:'#00ff88', marginBottom:10 }}>Account Created!</h2>
              <p style={{ color:'#8899bb', marginBottom:8, fontSize:14 }}>Your account is ready.</p>
              <div style={{ background:'rgba(0,212,255,0.05)', border:'1px solid rgba(0,212,255,0.2)', borderRadius:12, padding:'16px 20px', marginBottom:28, textAlign:'left' }}>
                {['Check your email for Unique ID, Username & Password','Use these details to login','Talk to Alex AI to report cyber crime','Track your complaint status anytime'].map((tip,i) => (
                  <div key={i} style={{ display:'flex', gap:10, marginBottom:8, fontSize:13, color:'#8899bb' }}>
                    <span style={{ color:'#00ff88' }}>✓</span> {tip}
                  </div>
                ))}
              </div>
              <Link to="/login" className="btn btn-primary" style={{ width:'100%' }}>Go to Login →</Link>
            </div>
          )}
        </div>

        <p style={{ textAlign:'center', marginTop:20, color:'#8899bb', fontSize:14 }}>
          Already have an account? <Link to="/login" style={{ color:'#00d4ff' }}>Login here</Link>
        </p>
      </div>
    </div>
  );
}
