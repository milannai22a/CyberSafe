import React from 'react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer style={{ background: 'rgba(5,10,20,0.98)', borderTop: '1px solid rgba(0,212,255,0.1)', padding: '60px 24px 32px', marginTop: 80 }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(200px,1fr))', gap: 40, marginBottom: 48 }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
              <div style={{ width: 36, height: 36, borderRadius: 8, background: 'linear-gradient(135deg,#00d4ff,#7c4dff)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18 }}>🛡️</div>
              <span style={{ fontFamily: 'Syne', fontWeight: 800, fontSize: 20, color: '#00d4ff' }}>CyberSafe</span>
            </div>
            <p style={{ color: '#8899bb', fontSize: 14, lineHeight: 1.7 }}>India's AI-powered cyber crime support platform. We help victims get justice through technology.</p>
            <div style={{ marginTop: 16, display: 'flex', gap: 10 }}>
              {['🇮🇳 Made in India', '🤖 Alex AI'].map(tag => (
                <span key={tag} style={{ padding: '4px 10px', borderRadius: 20, background: 'rgba(0,212,255,0.1)', border: '1px solid rgba(0,212,255,0.2)', fontSize: 11, color: '#00d4ff', fontFamily: 'Syne', fontWeight: 600 }}>{tag}</span>
              ))}
            </div>
          </div>
          <div>
            <h4 style={{ fontFamily: 'Syne', color: '#e8f0fe', marginBottom: 16, fontSize: 14, letterSpacing: '1px', textTransform: 'uppercase' }}>Quick Links</h4>
            {[['/', 'Home'], ['/alex', 'Alex Investigator'], ['/awareness', 'Cyber Awareness'], ['/profile', 'My Account']].map(([to, label]) => (
              <Link key={to} to={to} style={{ display: 'block', color: '#8899bb', textDecoration: 'none', padding: '6px 0', fontSize: 14, transition: 'color 0.2s' }}
                onMouseEnter={e => e.target.style.color='#00d4ff'} onMouseLeave={e => e.target.style.color='#8899bb'}
              >{label}</Link>
            ))}
          </div>
          <div>
            <h4 style={{ fontFamily: 'Syne', color: '#e8f0fe', marginBottom: 16, fontSize: 14, letterSpacing: '1px', textTransform: 'uppercase' }}>Helplines</h4>
            {[['🚨 Cyber Crime Helpline', '1930'], ['📞 NCC Portal', 'cybercrime.gov.in'], ['🆘 Women Helpline', '1091'], ['👮 Police', '100']].map(([label, val]) => (
              <div key={label} style={{ marginBottom: 10 }}>
                <div style={{ fontSize: 12, color: '#8899bb' }}>{label}</div>
                <div style={{ fontSize: 16, fontFamily: 'Syne', fontWeight: 700, color: '#00ff88' }}>{val}</div>
              </div>
            ))}
          </div>
          <div>
            <h4 style={{ fontFamily: 'Syne', color: '#e8f0fe', marginBottom: 16, fontSize: 14, letterSpacing: '1px', textTransform: 'uppercase' }}>Emergency Steps</h4>
            {['Call 1930 immediately', 'Block your bank accounts', 'Take screenshots of evidence', 'File complaint on cybercrime.gov.in', 'Contact CyberSafe for help'].map((step, i) => (
              <div key={i} style={{ display: 'flex', gap: 10, marginBottom: 10, alignItems: 'flex-start' }}>
                <span style={{ color: '#ff4757', fontFamily: 'Syne', fontWeight: 700, fontSize: 12, minWidth: 20 }}>{i + 1}.</span>
                <span style={{ color: '#8899bb', fontSize: 13 }}>{step}</span>
              </div>
            ))}
          </div>
        </div>
        <div style={{ borderTop: '1px solid rgba(0,212,255,0.1)', paddingTop: 24, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 16 }}>
          <p style={{ color: '#445577', fontSize: 13 }}>© 2024 CyberSafe Platform. All rights reserved. | AI-Powered Justice.</p>
          <div style={{ display: 'flex', gap: 16 }}>
            {['Privacy Policy', 'Terms of Service', 'Contact'].map(link => (
              <span key={link} style={{ color: '#445577', fontSize: 13, cursor: 'pointer' }}>{link}</span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
