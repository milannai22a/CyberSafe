import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { API, useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';

export default function ProfilePage() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [tab, setTab] = useState('profile');
  const [loading, setLoading] = useState(false);
  const [cases, setCases] = useState([]);
  const [profile, setProfile] = useState(null);
  const [form, setForm] = useState({ username: '', newPassword: '', confirmPassword: '', email: '', phone: '', alternatePhone: '', otp: '' });
  const [otpSent, setOtpSent] = useState(false);
  const [caseQuery, setCaseQuery] = useState('');
  const [caseResult, setCaseResult] = useState(null);
  const [feedback, setFeedback] = useState({ rating: 5, message: '', category: 'general' });

  useEffect(() => { fetchProfile(); fetchCases(); }, []);

  const fetchProfile = async () => {
    try { const res = await API.get('/user/profile'); setProfile(res.data); } catch (e) {}
  };
  const fetchCases = async () => {
    try { const res = await API.get('/cases/my'); setCases(res.data); } catch (e) {}
  };

  const requestOtp = async () => {
    setLoading(true);
    try { await API.post('/user/request-update-otp'); toast.success('OTP sent to your email'); setOtpSent(true); } catch (e) { toast.error('Failed to send OTP'); }
    setLoading(false);
  };

  const updateProfile = async () => {
    if (!form.otp) return toast.error('Enter the OTP first');
    if (form.newPassword && form.newPassword !== form.confirmPassword) return toast.error('Passwords do not match');
    if (form.newPassword && !/(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9]).{8,}/.test(form.newPassword)) return toast.error('Password too weak');
    setLoading(true);
    try {
      await API.put('/user/profile', { username: form.username || undefined, newPassword: form.newPassword || undefined, email: form.email || undefined, phone: form.phone || undefined, alternatePhone: form.alternatePhone || undefined, otp: form.otp });
      toast.success('Profile updated!');
      setOtpSent(false); setForm({ username:'', newPassword:'', confirmPassword:'', email:'', phone:'', alternatePhone:'', otp:'' });
      fetchProfile();
    } catch (e) { toast.error(e.response?.data?.message || 'Update failed'); }
    setLoading(false);
  };

  const checkCaseStatus = async () => {
    if (!caseQuery.trim()) return toast.error('Enter your Unique ID');
    setLoading(true);
    try { const res = await API.get(`/user/case-status/${caseQuery}`); setCaseResult(res.data); } catch (e) { toast.error('Failed to fetch status'); }
    setLoading(false);
  };

  const submitFeedback = async () => {
    if (!feedback.message.trim()) return toast.error('Please write your feedback');
    setLoading(true);
    try { await API.post('/user/feedback', feedback); toast.success('Feedback submitted! Thank you 🙏'); setFeedback({ rating: 5, message: '', category: 'general' }); } catch (e) { toast.error('Failed to submit'); }
    setLoading(false);
  };

  const handleLogout = () => { logout(); toast.success('Logged out'); navigate('/'); };

  const statusColor = { draft:'#445577', pending_approval:'#ffa502', approved:'#00d4ff', submitted:'#00d4ff', under_review:'#7c4dff', resolved:'#00ff88', rejected:'#ff4757' };

  const tabs = [
    { id: 'profile', label: '👤 Profile' },
    { id: 'edit', label: '✏️ Edit Account' },
    { id: 'cases', label: '📋 My Cases' },
    { id: 'track', label: '🔍 Track Case' },
    { id: 'feedback', label: '💬 Feedback' },
  ];

  return (
    <div className="page">
      <div className="container" style={{ maxWidth: 900 }}>
        <div className="page-header">
          <h1>My <span className="text-cyan">Account</span></h1>
          <p>Manage your CyberSafe account and track your cases</p>
        </div>

        {/* Tabs */}
        <div style={{ display: 'flex', gap: 8, marginBottom: 40, flexWrap: 'wrap', borderBottom: '1px solid rgba(0,212,255,0.1)', paddingBottom: 0 }}>
          {tabs.map(t => (
            <button key={t.id} onClick={() => setTab(t.id)} style={{ padding: '12px 20px', background: 'none', border: 'none', cursor: 'pointer', fontFamily: 'Syne', fontWeight: 600, fontSize: 14, color: tab === t.id ? '#00d4ff' : '#8899bb', borderBottom: `2px solid ${tab === t.id ? '#00d4ff' : 'transparent'}`, transition: 'all 0.2s', marginBottom: '-1px' }}>
              {t.label}
            </button>
          ))}
        </div>

        {/* Profile Tab */}
        {tab === 'profile' && profile && (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(300px,1fr))', gap: 24 }}>
            <div className="card">
              <div style={{ textAlign: 'center', marginBottom: 24 }}>
                <div style={{ width: 80, height: 80, borderRadius: '50%', background: 'linear-gradient(135deg,#00d4ff,#7c4dff)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 36, margin: '0 auto 16px', boxShadow: '0 0 30px rgba(0,212,255,0.4)' }}>👤</div>
                <h2 style={{ fontFamily: 'Syne', fontSize: 22 }}>{profile.fullName}</h2>
                <p style={{ color: '#8899bb' }}>@{profile.username}</p>
              </div>
              <div style={{ space: 12 }}>
                {[['📧 Email', profile.email], ['📱 Phone', profile.phone], ['🏙️ Location', `${profile.city}, ${profile.state}`]].map(([label, val]) => (
                  <div key={label} style={{ display: 'flex', justifyContent: 'space-between', padding: '12px 0', borderBottom: '1px solid rgba(0,212,255,0.08)' }}>
                    <span style={{ color: '#8899bb', fontSize: 14 }}>{label}</span>
                    <span style={{ fontSize: 14, fontWeight: 500 }}>{val}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="card">
              <h3 style={{ fontFamily: 'Syne', marginBottom: 20, color: '#00d4ff' }}>🆔 Your Cyber Crime ID</h3>
              <div style={{ background: 'rgba(0,212,255,0.05)', border: '2px dashed rgba(0,212,255,0.3)', borderRadius: 12, padding: '20px', textAlign: 'center', marginBottom: 24 }}>
                <div style={{ fontSize: 11, color: '#8899bb', marginBottom: 8, fontFamily: 'Syne', letterSpacing: '1px' }}>UNIQUE IDENTIFIER</div>
                <div style={{ fontFamily: 'Syne', fontWeight: 800, fontSize: 22, color: '#00ff88', letterSpacing: 2 }}>{profile.uniqueId}</div>
                <div style={{ fontSize: 12, color: '#8899bb', marginTop: 8 }}>Keep this ID safe for tracking your case</div>
              </div>
              <div style={{ marginBottom: 20 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
                  <span style={{ color: '#8899bb', fontSize: 14 }}>Total Cases</span>
                  <span style={{ fontFamily: 'Syne', fontWeight: 700, color: '#00d4ff' }}>{cases.length}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ color: '#8899bb', fontSize: 14 }}>Resolved</span>
                  <span style={{ fontFamily: 'Syne', fontWeight: 700, color: '#00ff88' }}>{cases.filter(c => c.status === 'resolved').length}</span>
                </div>
              </div>
              <button onClick={handleLogout} className="btn btn-danger" style={{ width: '100%' }}>Logout</button>
            </div>
          </div>
        )}

        {/* Edit Account Tab */}
        {tab === 'edit' && (
          <div className="card" style={{ maxWidth: 560 }}>
            <h3 style={{ fontFamily: 'Syne', fontSize: 20, marginBottom: 24, color: '#00d4ff' }}>✏️ Update Account Details</h3>
            <div className="form-group">
              <label className="form-label">New Username (optional)</label>
              <input value={form.username} onChange={e => setForm({...form, username: e.target.value})} className="form-input" placeholder="Leave blank to keep current" />
            </div>
            <div className="form-group">
              <label className="form-label">New Password (optional)</label>
              <input type="password" value={form.newPassword} onChange={e => setForm({...form, newPassword: e.target.value})} className="form-input" placeholder="Leave blank to keep current" />
            </div>
            {form.newPassword && <div className="form-group">
              <label className="form-label">Confirm New Password</label>
              <input type="password" value={form.confirmPassword} onChange={e => setForm({...form, confirmPassword: e.target.value})} className="form-input" placeholder="Confirm new password" />
            </div>}
            <div className="form-group">
              <label className="form-label">Update Email (optional)</label>
              <input type="email" value={form.email} onChange={e => setForm({...form, email: e.target.value})} className="form-input" placeholder="New email address" />
            </div>
            <div className="form-group">
              <label className="form-label">Update Phone (optional)</label>
              <input value={form.phone} onChange={e => setForm({...form, phone: e.target.value})} className="form-input" placeholder="New phone number" maxLength={10} />
            </div>
            <div className="form-group">
              <label className="form-label">Alternate Phone <span style={{ color: '#445577' }}>(optional)</span></label>
              <input value={form.alternatePhone} onChange={e => setForm({...form, alternatePhone: e.target.value})} className="form-input" placeholder="Alternative contact number" maxLength={10} />
            </div>
            {!otpSent ? (
              <button onClick={requestOtp} className="btn btn-outline" style={{ width: '100%', marginBottom: 16 }} disabled={loading}>
                {loading ? <><span className="spinner" /> Sending...</> : '📧 Send Verification OTP'}
              </button>
            ) : (
              <div className="form-group">
                <label className="form-label">Verification OTP</label>
                <input value={form.otp} onChange={e => setForm({...form, otp: e.target.value.replace(/\D/g,'').slice(0,6)})} className="form-input" placeholder="Enter OTP from email" maxLength={6} style={{ fontSize: 22, letterSpacing: 8, textAlign: 'center', fontFamily: 'Syne', fontWeight: 700 }} />
              </div>
            )}
            {otpSent && <button onClick={updateProfile} className="btn btn-primary" style={{ width: '100%' }} disabled={loading}>
              {loading ? <><span className="spinner" /> Updating...</> : 'Save Changes'}
            </button>}
          </div>
        )}

        {/* Cases Tab */}
        {tab === 'cases' && (
          <div>
            <h3 style={{ fontFamily: 'Syne', fontSize: 20, marginBottom: 24, color: '#00d4ff' }}>📋 My Complaint Cases</h3>
            {cases.length === 0 ? (
              <div style={{ textAlign: 'center', padding: '60px 0', color: '#8899bb' }}>
                <div style={{ fontSize: 48, marginBottom: 16 }}>📭</div>
                <p>No cases yet. Talk to Alex to report a cyber crime.</p>
              </div>
            ) : (
              <div style={{ display: 'grid', gap: 16 }}>
                {cases.map(c => (
                  <div key={c._id} className="card" style={{ borderLeft: `3px solid ${statusColor[c.status] || '#445577'}` }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 12, marginBottom: 12 }}>
                      <div>
                        <div style={{ fontFamily: 'Syne', fontWeight: 700, fontSize: 16, marginBottom: 4 }}>{c.crimeType}</div>
                        <div style={{ fontSize: 12, color: '#8899bb' }}>ID: {c.crimeId} • {new Date(c.createdAt).toLocaleDateString()}</div>
                      </div>
                      <span className={`badge status-${c.status}`}>{c.status?.replace(/_/g,' ').toUpperCase()}</span>
                    </div>
                    {c.nccComplaintNumber && <div style={{ fontSize: 13, color: '#00d4ff' }}>NCC Ref: {c.nccComplaintNumber}</div>}
                    <div style={{ display: 'flex', gap: 16, marginTop: 8 }}>
                      <span style={{ fontSize: 13, color: '#8899bb' }}>Risk: <span className={`risk-${c.riskLevel}`}>{c.riskLevel?.toUpperCase()}</span></span>
                      {c.financialLoss > 0 && <span style={{ fontSize: 13, color: '#8899bb' }}>Loss: <span style={{ color: '#ff4757' }}>₹{c.financialLoss.toLocaleString()}</span></span>}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Track Case Tab */}
        {tab === 'track' && (
          <div className="card" style={{ maxWidth: 560 }}>
            <h3 style={{ fontFamily: 'Syne', fontSize: 20, marginBottom: 24, color: '#00d4ff' }}>🔍 Track Case by Unique ID</h3>
            <div className="form-group">
              <label className="form-label">Enter Unique Cyber Crime ID</label>
              <div style={{ display: 'flex', gap: 12 }}>
                <input value={caseQuery} onChange={e => setCaseQuery(e.target.value)} className="form-input" placeholder="CS12345678ABCD" />
                <button onClick={checkCaseStatus} className="btn btn-primary" disabled={loading} style={{ flexShrink: 0 }}>
                  {loading ? <span className="spinner" /> : 'Search'}
                </button>
              </div>
            </div>
            {caseResult !== null && (
              <div style={{ marginTop: 20 }}>
                {caseResult.length === 0 ? (
                  <div style={{ textAlign: 'center', padding: '20px 0', color: '#8899bb' }}>No cases found for this ID</div>
                ) : caseResult.map(c => (
                  <div key={c._id} style={{ background: 'rgba(0,212,255,0.05)', border: '1px solid rgba(0,212,255,0.2)', borderRadius: 12, padding: '16px 20px', marginBottom: 12 }}>
                    <div style={{ fontFamily: 'Syne', fontWeight: 700, marginBottom: 8 }}>{c.crimeType}</div>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
                      {[['Case ID', c.crimeId], ['Status', c.status], ['Filed', new Date(c.submittedAt || c.createdAt).toLocaleDateString()], ['NCC Ref', c.nccComplaintNumber || 'Pending']].map(([l, v]) => (
                        <div key={l}><div style={{ fontSize: 11, color: '#445577', marginBottom: 2 }}>{l}</div><div style={{ fontSize: 14, color: l === 'Status' ? statusColor[v] || '#e8f0fe' : '#e8f0fe' }}>{v?.replace(/_/g,' ')}</div></div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Feedback Tab */}
        {tab === 'feedback' && (
          <div className="card" style={{ maxWidth: 560 }}>
            <h3 style={{ fontFamily: 'Syne', fontSize: 20, marginBottom: 24, color: '#00d4ff' }}>💬 Share Your Feedback</h3>
            <div className="form-group">
              <label className="form-label">Rating</label>
              <div style={{ display: 'flex', gap: 8 }}>
                {[1,2,3,4,5].map(r => (
                  <button key={r} onClick={() => setFeedback({...feedback, rating: r})} style={{ width: 44, height: 44, borderRadius: 8, border: `2px solid ${r <= feedback.rating ? '#ffa502' : 'rgba(255,255,255,0.1)'}`, background: r <= feedback.rating ? 'rgba(255,165,2,0.2)' : 'transparent', fontSize: 20, cursor: 'pointer' }}>⭐</button>
                ))}
                <span style={{ display: 'flex', alignItems: 'center', marginLeft: 8, color: '#ffa502', fontFamily: 'Syne', fontWeight: 700 }}>{feedback.rating}/5</span>
              </div>
            </div>
            <div className="form-group">
              <label className="form-label">Category</label>
              <select value={feedback.category} onChange={e => setFeedback({...feedback, category: e.target.value})} className="form-input">
                {[['general','General Feedback'],['alex','Alex AI'],['service','Service Quality'],['website','Website Experience'],['complaint','Complaint Process']].map(([v,l]) => <option key={v} value={v}>{l}</option>)}
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Your Feedback</label>
              <textarea value={feedback.message} onChange={e => setFeedback({...feedback, message: e.target.value})} className="form-input" rows={5} placeholder="Share your experience with CyberSafe..." style={{ resize: 'vertical' }} />
            </div>
            <button onClick={submitFeedback} className="btn btn-primary" style={{ width: '100%' }} disabled={loading}>
              {loading ? <><span className="spinner" /> Submitting...</> : '📨 Submit Feedback'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
