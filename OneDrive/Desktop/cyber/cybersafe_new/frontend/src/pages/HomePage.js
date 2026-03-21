import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const stats = [
  { label: 'Cases Resolved', value: '2,847', icon: '✅', color: '#00ff88' },
  { label: 'Active Users', value: '15,230', icon: '👥', color: '#00d4ff' },
  { label: 'Avg Resolution', value: '4.2 Days', icon: '⚡', color: '#ffa502' },
  { label: 'Success Rate', value: '94.7%', icon: '🎯', color: '#7c4dff' },
];

const services = [
  { icon: '🤖', title: 'Alex AI Investigator', desc: 'Our intelligent AI agent listens to your case, verifies it\'s a cyber crime, and prepares a professional NCC complaint report automatically.' , color: '#00d4ff' },
  { icon: '📋', title: 'Automated NCC Reports', desc: 'Alex generates properly formatted complaints for the National Cyber Crime Portal and submits them after admin approval.' , color: '#7c4dff' },
  { icon: '📡', title: 'Real-Time Tracking', desc: 'Track your complaint status from submission to resolution. Get notified at every step of the process.' , color: '#00ff88' },
  { icon: '🔐', title: 'Aadhaar Verification', desc: 'Secure identity verification using Aadhaar ensures only legitimate victims access the platform.' , color: '#ffa502' },
  { icon: '⚖️', title: 'Legal Guidance', desc: 'Get step-by-step guidance on immediate protective actions, legal remedies, and recovery steps.' , color: '#ff4757' },
  { icon: '🛡️', title: 'Admin Oversight', desc: 'Every report is reviewed by our authorities before submission to ensure accuracy and completeness.' , color: '#00d4ff' },
];

const crimeTypes = [
  { icon: '💸', label: 'UPI/Banking Fraud', desc: 'Unauthorized transactions, fake payment requests' },
  { icon: '🎭', label: 'Identity Theft', desc: 'Aadhaar, PAN, account misuse' },
  { icon: '🎣', label: 'Phishing Attacks', desc: 'Fake websites, emails, calls' },
  { icon: '😈', label: 'Cyberbullying', desc: 'Online harassment, threats, abuse' },
  { icon: '📸', label: 'Sextortion', desc: 'Blackmail with intimate images' },
  { icon: '💻', label: 'Hacking', desc: 'Unauthorized access to accounts/devices' },
  { icon: '🔒', label: 'Ransomware', desc: 'Files encrypted, ransom demanded' },
  { icon: '📱', label: 'OTP Fraud', desc: 'Social engineering to steal OTPs' },
];

const awarenesstips = [
  { icon: '🔑', tip: 'Never share OTP or PIN with anyone, not even bank officials.' },
  { icon: '🔗', tip: 'Verify URLs before entering credentials. Look for HTTPS.' },
  { icon: '📲', tip: 'Enable two-factor authentication on all accounts.' },
  { icon: '💳', tip: 'Set transaction limits and enable SMS/email alerts.' },
  { icon: '🤔', tip: 'If it sounds too good to be true, it\'s a scam.' },
  { icon: '📞', tip: 'No government official will ever ask for money on call.' },
];

function AnimatedCounter({ target, duration = 2000 }) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    const num = parseInt(target.replace(/[^0-9]/g, ''));
    const step = num / (duration / 16);
    let current = 0;
    const timer = setInterval(() => {
      current += step;
      if (current >= num) { setCount(num); clearInterval(timer); }
      else setCount(Math.floor(current));
    }, 16);
    return () => clearInterval(timer);
  }, [target, duration]);
  return <>{target.includes(',') ? count.toLocaleString() : count}{target.includes('%') ? '%' : target.includes('Days') ? ' Days' : ''}</>;
}

export default function HomePage() {
  const { user } = useAuth();
  const [visible, setVisible] = useState(false);
  useEffect(() => { setTimeout(() => setVisible(true), 100); }, []);

  return (
    <div className="page" style={{ paddingTop: 0 }}>
      {/* Hero Section */}
      <section style={{
        minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center',
        padding: '120px 24px 80px', position: 'relative', overflow: 'hidden',
      }}>
        {/* Animated background orbs */}
        <div style={{ position: 'absolute', top: '15%', left: '10%', width: 400, height: 400, borderRadius: '50%', background: 'radial-gradient(circle, rgba(0,212,255,0.08) 0%, transparent 70%)', animation: 'glow-pulse 4s ease-in-out infinite' }} />
        <div style={{ position: 'absolute', bottom: '20%', right: '10%', width: 500, height: 500, borderRadius: '50%', background: 'radial-gradient(circle, rgba(124,77,255,0.06) 0%, transparent 70%)', animation: 'glow-pulse 5s ease-in-out infinite reverse' }} />

        <div style={{ maxWidth: 900, margin: '0 auto', textAlign: 'center', position: 'relative', zIndex: 2, opacity: visible ? 1 : 0, transform: visible ? 'translateY(0)' : 'translateY(30px)', transition: 'all 0.8s ease' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '8px 20px', borderRadius: 30, background: 'rgba(0,212,255,0.1)', border: '1px solid rgba(0,212,255,0.3)', marginBottom: 32 }}>
            <span style={{ width: 8, height: 8, borderRadius: '50%', background: '#00ff88', display: 'inline-block', animation: 'pulse-red 1.5s infinite' }} />
            <span style={{ fontSize: 13, fontFamily: 'Syne', fontWeight: 600, color: '#00d4ff', letterSpacing: '1px' }}>INDIA'S FIRST AI CYBER CRIME PLATFORM</span>
          </div>

          <h1 style={{ fontSize: 'clamp(40px,7vw,80px)', fontWeight: 800, lineHeight: 1.1, marginBottom: 24 }}>
            Fight Cyber Crime<br />
            <span style={{ background: 'linear-gradient(135deg, #00d4ff, #7c4dff)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
              With AI Power
            </span>
          </h1>

          <p style={{ fontSize: 'clamp(16px,2.5vw,20px)', color: '#8899bb', maxWidth: 680, margin: '0 auto 40px', lineHeight: 1.7 }}>
            Meet <strong style={{ color: '#00d4ff' }}>Alex</strong>, your AI investigator. Report cyber crimes, get professional complaint reports generated, and track your case to justice — all in one secure platform.
          </p>

          <div style={{ display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap', marginBottom: 64 }}>
            {user ? (
              <Link to="/alex" className="btn btn-primary btn-lg">
                🤖 Talk to Alex Now
              </Link>
            ) : (
              <>
                <Link to="/register" className="btn btn-primary btn-lg">
                  🛡️ Get Protection Now
                </Link>
                <Link to="/login" className="btn btn-outline btn-lg">
                  Sign In
                </Link>
              </>
            )}
            <a href="tel:1930" className="btn btn-lg" style={{ background: 'rgba(255,71,87,0.15)', color: '#ff4757', border: '1.5px solid rgba(255,71,87,0.4)' }}>
              🚨 Call 1930 Now
            </a>
          </div>

          {/* Trust indicators */}
          <div style={{ display: 'flex', justifyContent: 'center', gap: 32, flexWrap: 'wrap' }}>
            {['🔐 Aadhaar Verified', '🏛️ NCC Integrated', '⚡ AI-Powered', '🔒 256-bit Encrypted'].map(item => (
              <div key={item} style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 13, color: '#8899bb' }}>
                {item}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section style={{ padding: '40px 24px 80px' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(200px,1fr))', gap: 24 }}>
            {stats.map((s, i) => (
              <div key={i} className="card" style={{ textAlign: 'center', animationDelay: `${i * 0.1}s` }}>
                <div style={{ fontSize: 36, marginBottom: 8 }}>{s.icon}</div>
                <div style={{ fontSize: 'clamp(28px,4vw,42px)', fontFamily: 'Syne', fontWeight: 800, color: s.color, marginBottom: 6 }}>
                  <AnimatedCounter target={s.value} />
                </div>
                <div style={{ fontSize: 14, color: '#8899bb' }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section style={{ padding: '80px 24px', background: 'rgba(0,212,255,0.02)' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          <div className="page-header" style={{ textAlign: 'center', marginBottom: 60 }}>
            <span className="badge badge-cyan" style={{ marginBottom: 16 }}>OUR SERVICES</span>
            <h2 style={{ fontSize: 'clamp(28px,4vw,48px)', marginBottom: 16 }}>How CyberSafe <span className="text-cyan">Protects You</span></h2>
            <p style={{ color: '#8899bb', maxWidth: 600, margin: '0 auto' }}>A complete ecosystem to fight cyber crime — from detection to resolution</p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(320px,1fr))', gap: 24 }}>
            {services.map((s, i) => (
              <div key={i} className="card" style={{ borderLeft: `3px solid ${s.color}`, transition: 'all 0.3s' }}>
                <div style={{ fontSize: 36, marginBottom: 16 }}>{s.icon}</div>
                <h3 style={{ fontFamily: 'Syne', fontSize: 18, marginBottom: 10, color: s.color }}>{s.title}</h3>
                <p style={{ color: '#8899bb', fontSize: 15, lineHeight: 1.7 }}>{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Crime Types We Handle */}
      <section style={{ padding: '80px 24px' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: 60 }}>
            <span className="badge badge-red" style={{ marginBottom: 16 }}>CYBER CRIMES WE HANDLE</span>
            <h2 style={{ fontSize: 'clamp(28px,4vw,48px)', marginBottom: 16 }}>What Types of <span className="text-cyan">Cyber Crime?</span></h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(240px,1fr))', gap: 20 }}>
            {crimeTypes.map((c, i) => (
              <div key={i} style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 16, padding: '20px 24px', display: 'flex', gap: 16, alignItems: 'flex-start', transition: 'all 0.3s', cursor: 'default' }}
                onMouseEnter={e => e.currentTarget.style.borderColor='rgba(0,212,255,0.4)'}
                onMouseLeave={e => e.currentTarget.style.borderColor='rgba(0,212,255,0.15)'}
              >
                <span style={{ fontSize: 28, flexShrink: 0 }}>{c.icon}</span>
                <div>
                  <div style={{ fontFamily: 'Syne', fontWeight: 700, marginBottom: 4, color: '#e8f0fe' }}>{c.label}</div>
                  <div style={{ fontSize: 13, color: '#8899bb' }}>{c.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section style={{ padding: '80px 24px', background: 'rgba(124,77,255,0.03)' }}>
        <div style={{ maxWidth: 1000, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: 60 }}>
            <span className="badge badge-purple" style={{ marginBottom: 16 }}>PROCESS</span>
            <h2 style={{ fontSize: 'clamp(28px,4vw,48px)', marginBottom: 16 }}>How It <span className="text-cyan">Works</span></h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(200px,1fr))', gap: 20 }}>
            {[
              { step: '01', icon: '📝', title: 'Register', desc: 'Create your account with Aadhaar verification' },
              { step: '02', icon: '🤖', title: 'Talk to Alex', desc: 'Describe your cyber crime to our AI investigator' },
              { step: '03', icon: '📋', title: 'Report Generated', desc: 'Alex creates a professional NCC complaint report' },
              { step: '04', icon: '✅', title: 'Admin Review', desc: 'Our team reviews and approves the report' },
              { step: '05', icon: '🏛️', title: 'NCC Submitted', desc: 'Complaint filed on National Cyber Crime Portal' },
              { step: '06', icon: '⚖️', title: 'Get Justice', desc: 'Track progress and receive updates until resolved' },
            ].map((s, i) => (
              <div key={i} style={{ textAlign: 'center', padding: 24 }}>
                <div style={{ width: 56, height: 56, borderRadius: '50%', background: 'rgba(0,212,255,0.1)', border: '2px solid rgba(0,212,255,0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px', fontSize: 24 }}>{s.icon}</div>
                <div style={{ fontSize: 11, color: '#00d4ff', fontFamily: 'Syne', fontWeight: 700, letterSpacing: '2px', marginBottom: 8 }}>STEP {s.step}</div>
                <div style={{ fontFamily: 'Syne', fontWeight: 700, marginBottom: 8, fontSize: 16 }}>{s.title}</div>
                <div style={{ fontSize: 13, color: '#8899bb' }}>{s.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Quick Awareness */}
      <section style={{ padding: '80px 24px' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: 48 }}>
            <span className="badge badge-green" style={{ marginBottom: 16 }}>QUICK TIPS</span>
            <h2 style={{ fontSize: 'clamp(28px,4vw,40px)', marginBottom: 16 }}>Stay <span className="text-green">Cyber Safe</span></h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(300px,1fr))', gap: 16 }}>
            {awarenesstips.map((t, i) => (
              <div key={i} style={{ display: 'flex', gap: 16, padding: '18px 20px', background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 12 }}>
                <span style={{ fontSize: 24, flexShrink: 0 }}>{t.icon}</span>
                <p style={{ color: '#8899bb', fontSize: 14, lineHeight: 1.6, margin: 0 }}>{t.tip}</p>
              </div>
            ))}
          </div>
          <div style={{ textAlign: 'center', marginTop: 40 }}>
            <Link to="/awareness" className="btn btn-outline">View Full Awareness Guide →</Link>
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section style={{ padding: '80px 24px' }}>
        <div style={{ maxWidth: 900, margin: '0 auto' }}>
          <div style={{ background: 'linear-gradient(135deg, rgba(0,212,255,0.1) 0%, rgba(124,77,255,0.1) 100%)', border: '1px solid rgba(0,212,255,0.3)', borderRadius: 24, padding: '60px 40px', textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
            <div style={{ position: 'absolute', top: -50, right: -50, width: 200, height: 200, borderRadius: '50%', background: 'radial-gradient(circle, rgba(0,212,255,0.1) 0%, transparent 70%)' }} />
            <h2 style={{ fontSize: 'clamp(26px,4vw,42px)', marginBottom: 20 }}>
              Victim of a Cyber Crime?<br />
              <span className="text-cyan">Act Now — Every Minute Counts</span>
            </h2>
            <p style={{ color: '#8899bb', fontSize: 16, marginBottom: 40, maxWidth: 500, margin: '0 auto 40px' }}>
              The faster you report, the better your chances of recovering your money and getting justice.
            </p>
            <div style={{ display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap' }}>
              {!user && <Link to="/register" className="btn btn-primary btn-lg">Register & Report Now</Link>}
              {user && <Link to="/alex" className="btn btn-primary btn-lg">🤖 Start with Alex</Link>}
              <a href="tel:1930" className="btn btn-lg" style={{ background: 'rgba(255,71,87,0.15)', color: '#ff4757', border: '1.5px solid rgba(255,71,87,0.4)' }}>📞 Call Helpline 1930</a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
