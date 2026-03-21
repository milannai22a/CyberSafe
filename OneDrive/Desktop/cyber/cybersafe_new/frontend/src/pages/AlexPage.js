import React, { useState, useRef, useEffect } from 'react';
import { API } from '../context/AuthContext';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';

const WELCOME_MSG = `Hello! I'm **Alex**, your AI Cyber Crime Investigator at CyberSafe. 🛡️

I'm here to help you if you've been a victim of a cyber crime. I'll listen to your case, analyze it, and help you file a proper complaint with the National Cyber Crime (NCC) Portal.

**I can help with:**
• Online financial fraud (UPI, banking, investment scams)
• Identity theft and Aadhaar/PAN misuse
• Phishing, vishing, and smishing attacks
• Cyberbullying and online harassment
• Sextortion and morphed images
• Account hacking and unauthorized access
• Ransomware and malware attacks
• OTP fraud and social engineering

⚠️ **Important:** I only handle **digital/cyber crimes**. For physical crimes, please contact your local police.

**Please tell me what happened.** You can also attach evidence files (screenshots, documents) using the 📎 button below.`;

function formatMessage(text) {
  return text
    .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*(.*?)\*/g, '<em>$1</em>')
    .replace(/\n/g, '<br/>');
}

export default function AlexPage() {
  const { user } = useAuth();
  const [messages, setMessages] = useState([{ role: 'assistant', content: WELCOME_MSG, time: new Date() }]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [sessionId, setSessionId] = useState(null);
  const [reportGenerated, setReportGenerated] = useState(false);
  const [attachments, setAttachments] = useState([]);
  const bottomRef = useRef(null);
  const inputRef = useRef(null);
  const fileRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleFileChange = (e) => {
    const files = Array.from(e.target.files);
    const maxSize = 5 * 1024 * 1024; // 5MB
    const valid = files.filter(f => {
      if (f.size > maxSize) { toast.error(`${f.name} is too large (max 5MB)`); return false; }
      return true;
    });
    setAttachments(prev => [...prev, ...valid].slice(0, 5));
    toast.success(`${valid.length} file(s) attached!`);
    e.target.value = '';
  };

  const removeAttachment = (idx) => {
    setAttachments(prev => prev.filter((_, i) => i !== idx));
  };

  const sendMessage = async () => {
    const msg = input.trim();
    if (!msg && attachments.length === 0) return;
    if (loading) return;

    const attachmentNames = attachments.map(f => f.name);
    const displayMsg = msg + (attachmentNames.length > 0 ? `\n\n📎 Evidence attached: ${attachmentNames.join(', ')}` : '');

    setInput('');
    setAttachments([]);
    setMessages(prev => [...prev, {
      role: 'user',
      content: displayMsg,
      time: new Date(),
      attachments: attachmentNames
    }]);
    setLoading(true);

    try {
      const fullMsg = msg + (attachmentNames.length > 0
        ? `\n\n[EVIDENCE ATTACHED BY VICTIM: ${attachmentNames.join(', ')}. Please note these files as evidence in the complaint report.]`
        : '');

      const res = await API.post('/alex/chat', { message: fullMsg, sessionId });
      setSessionId(res.data.sessionId);
      setMessages(prev => [...prev, {
        role: 'assistant',
        content: res.data.reply,
        time: new Date()
      }]);
      if (res.data.reportGenerated && !reportGenerated) {
        setReportGenerated(true);
        toast.success('📋 Report generated and sent to admin for approval!', { duration: 5000 });
      }
    } catch (e) {
      toast.error(e.response?.data?.message || 'Alex is temporarily unavailable');
      setMessages(prev => [...prev, {
        role: 'assistant',
        content: 'I apologize, I\'m experiencing a technical issue. Please try again in a moment.',
        time: new Date()
      }]);
    }
    setLoading(false);
    inputRef.current?.focus();
  };

  const handleKeyDown = e => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  const quickPrompts = [
    'I lost money via UPI fraud',
    'My social media was hacked',
    'Someone is blackmailing me',
    'I clicked a phishing link',
    'My bank account was accessed',
    'I was scammed in online job',
  ];

  return (
    <div style={{
      paddingTop: 72,
      height: '100vh',
      display: 'flex',
      flexDirection: 'column',
      overflow: 'hidden',
      background: 'var(--bg-primary)'
    }}>
      {/* Header */}
      <div style={{
        padding: '12px 24px',
        background: 'rgba(5,10,20,0.98)',
        backdropFilter: 'blur(20px)',
        borderBottom: '1px solid rgba(0,212,255,0.15)',
        flexShrink: 0,
        zIndex: 10
      }}>
        <div style={{ maxWidth: 860, margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div style={{
              width: 44, height: 44, borderRadius: '50%',
              background: 'linear-gradient(135deg,#00d4ff,#7c4dff)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 20, boxShadow: '0 0 16px rgba(0,212,255,0.35)', flexShrink: 0
            }}>🤖</div>
            <div>
              <div style={{ fontFamily: 'Syne', fontWeight: 800, fontSize: 16 }}>Alex — AI Investigator</div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 12, color: '#8899bb' }}>
                <span style={{ width: 7, height: 7, borderRadius: '50%', background: '#00ff88', display: 'inline-block' }} />
                Online • Secure & Confidential
              </div>
            </div>
          </div>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            <div style={{ padding: '5px 12px', borderRadius: 20, background: 'rgba(0,255,136,0.08)', border: '1px solid rgba(0,255,136,0.25)', fontSize: 11, color: '#00ff88', fontFamily: 'Syne', fontWeight: 600 }}>
              🔒 Encrypted
            </div>
            {user && (
              <div style={{ padding: '5px 12px', borderRadius: 20, background: 'rgba(0,212,255,0.08)', border: '1px solid rgba(0,212,255,0.25)', fontSize: 11, color: '#00d4ff', fontFamily: 'Syne', fontWeight: 600 }}>
                {user.uniqueId}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Chat Messages */}
      <div style={{
        flex: 1,
        overflowY: 'auto',
        padding: '20px 24px',
        maxWidth: 860,
        margin: '0 auto',
        width: '100%',
        boxSizing: 'border-box'
      }}>
        {messages.map((msg, i) => (
          <div key={i} style={{
            marginBottom: 20,
            display: 'flex',
            gap: 12,
            flexDirection: msg.role === 'user' ? 'row-reverse' : 'row',
            alignItems: 'flex-start'
          }}>
            <div style={{
              width: 36, height: 36, borderRadius: '50%', flexShrink: 0,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 16,
              background: msg.role === 'user'
                ? 'linear-gradient(135deg,#7c4dff,#00d4ff)'
                : 'linear-gradient(135deg,#00d4ff,#7c4dff)',
            }}>
              {msg.role === 'user' ? '👤' : '🤖'}
            </div>
            <div style={{ maxWidth: '78%' }}>
              <div style={{
                fontSize: 11, color: '#445577', marginBottom: 5,
                textAlign: msg.role === 'user' ? 'right' : 'left',
                fontFamily: 'Syne'
              }}>
                {msg.role === 'user' ? (user?.username || 'You') : 'Alex AI'} • {msg.time?.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </div>
              <div style={{
                background: msg.role === 'user'
                  ? 'linear-gradient(135deg,rgba(124,77,255,0.18),rgba(0,212,255,0.08))'
                  : 'var(--bg-card)',
                border: `1px solid ${msg.role === 'user' ? 'rgba(124,77,255,0.35)' : 'rgba(0,212,255,0.12)'}`,
                borderRadius: msg.role === 'user' ? '16px 4px 16px 16px' : '4px 16px 16px 16px',
                padding: '12px 16px',
                fontSize: 14,
                lineHeight: 1.75,
                color: '#e8f0fe',
                wordBreak: 'break-word'
              }}
                dangerouslySetInnerHTML={{ __html: formatMessage(msg.content) }}
              />
              {/* Show attachments */}
              {msg.attachments && msg.attachments.length > 0 && (
                <div style={{ marginTop: 8, display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: msg.role === 'user' ? 'flex-end' : 'flex-start' }}>
                  {msg.attachments.map((name, j) => (
                    <div key={j} style={{
                      padding: '4px 10px', borderRadius: 8,
                      background: 'rgba(0,212,255,0.08)',
                      border: '1px solid rgba(0,212,255,0.2)',
                      fontSize: 11, color: '#00d4ff'
                    }}>
                      📎 {name}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        ))}

        {/* Loading */}
        {loading && (
          <div style={{ display: 'flex', gap: 12, alignItems: 'flex-start', marginBottom: 20 }}>
            <div style={{
              width: 36, height: 36, borderRadius: '50%', flexShrink: 0,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 16, background: 'linear-gradient(135deg,#00d4ff,#7c4dff)'
            }}>🤖</div>
            <div style={{
              background: 'var(--bg-card)',
              border: '1px solid rgba(0,212,255,0.12)',
              borderRadius: '4px 16px 16px 16px',
              padding: '14px 18px',
              display: 'flex', gap: 5, alignItems: 'center'
            }}>
              {[0,1,2].map(i => (
                <div key={i} style={{
                  width: 7, height: 7, borderRadius: '50%',
                  background: '#00d4ff',
                  animation: `pulse-red 1s infinite ${i * 0.2}s`
                }} />
              ))}
              <span style={{ marginLeft: 8, color: '#8899bb', fontSize: 13 }}>Alex is analyzing...</span>
            </div>
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      {/* Quick prompts */}
      {messages.length <= 2 && !loading && (
        <div style={{ padding: '0 24px 12px', maxWidth: 860, margin: '0 auto', width: '100%', boxSizing: 'border-box' }}>
          <p style={{ fontSize: 11, color: '#445577', marginBottom: 8, fontFamily: 'Syne', letterSpacing: '0.5px' }}>QUICK START:</p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 7 }}>
            {quickPrompts.map((p, i) => (
              <button key={i} onClick={() => setInput(p)} style={{
                padding: '6px 12px', borderRadius: 20,
                background: 'rgba(0,212,255,0.05)',
                border: '1px solid rgba(0,212,255,0.18)',
                color: '#8899bb', fontSize: 12,
                cursor: 'pointer', transition: 'all 0.2s',
                fontFamily: 'DM Sans'
              }}
                onMouseEnter={e => { e.target.style.background = 'rgba(0,212,255,0.12)'; e.target.style.color = '#00d4ff'; }}
                onMouseLeave={e => { e.target.style.background = 'rgba(0,212,255,0.05)'; e.target.style.color = '#8899bb'; }}
              >{p}</button>
            ))}
          </div>
        </div>
      )}

      {/* Report generated banner */}
      {reportGenerated && (
        <div style={{
          margin: '0 24px 10px', maxWidth: 860,
          marginLeft: 'auto', marginRight: 'auto',
          padding: '10px 18px',
          background: 'rgba(0,255,136,0.08)',
          border: '1px solid rgba(0,255,136,0.25)',
          borderRadius: 10,
          display: 'flex', alignItems: 'center', gap: 10
        }}>
          <span style={{ fontSize: 18 }}>✅</span>
          <span style={{ color: '#00ff88', fontSize: 13 }}>
            Report submitted to admin for approval. You'll be notified by email when reviewed.
          </span>
        </div>
      )}

      {/* Attachments preview */}
      {attachments.length > 0 && (
        <div style={{
          padding: '0 24px 8px',
          maxWidth: 860, margin: '0 auto',
          width: '100%', boxSizing: 'border-box'
        }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 7 }}>
            {attachments.map((f, i) => (
              <div key={i} style={{
                display: 'flex', alignItems: 'center', gap: 6,
                padding: '5px 10px', borderRadius: 8,
                background: 'rgba(0,212,255,0.08)',
                border: '1px solid rgba(0,212,255,0.25)',
                fontSize: 12, color: '#00d4ff'
              }}>
                📎 {f.name.length > 20 ? f.name.slice(0, 20) + '...' : f.name}
                <button onClick={() => removeAttachment(i)} style={{
                  background: 'none', border: 'none',
                  color: '#ff4757', cursor: 'pointer', fontSize: 14,
                  padding: 0, lineHeight: 1
                }}>×</button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Input area */}
      <div style={{
        padding: '12px 24px 20px',
        background: 'rgba(5,10,20,0.98)',
        backdropFilter: 'blur(20px)',
        borderTop: '1px solid rgba(0,212,255,0.12)',
        flexShrink: 0
      }}>
        <div style={{ maxWidth: 860, margin: '0 auto', display: 'flex', gap: 10, alignItems: 'flex-end' }}>
          {/* File attach button */}
          <button onClick={() => fileRef.current?.click()} title="Attach evidence" style={{
            width: 44, height: 44, borderRadius: 12, flexShrink: 0,
            background: attachments.length > 0 ? 'rgba(0,212,255,0.15)' : 'rgba(255,255,255,0.04)',
            border: `1.5px solid ${attachments.length > 0 ? 'rgba(0,212,255,0.5)' : 'rgba(0,212,255,0.2)'}`,
            color: attachments.length > 0 ? '#00d4ff' : '#8899bb',
            cursor: 'pointer', fontSize: 18,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            transition: 'all 0.2s', position: 'relative'
          }}>
            📎
            {attachments.length > 0 && (
              <span style={{
                position: 'absolute', top: -6, right: -6,
                background: '#00d4ff', color: '#050a14',
                borderRadius: '50%', width: 18, height: 18,
                fontSize: 10, fontWeight: 700,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontFamily: 'Syne'
              }}>{attachments.length}</span>
            )}
          </button>
          <input
            ref={fileRef}
            type="file"
            multiple
            accept="image/*,.pdf,.doc,.docx,.txt,.mp4,.mov"
            onChange={handleFileChange}
            style={{ display: 'none' }}
          />

          {/* Text input */}
          <div style={{
            flex: 1,
            background: 'rgba(255,255,255,0.04)',
            border: '1.5px solid rgba(0,212,255,0.2)',
            borderRadius: 14, padding: '10px 14px',
            transition: 'border-color 0.2s'
          }}>
            <textarea
              ref={inputRef}
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Tell Alex what happened... (Enter to send, Shift+Enter for new line)"
              rows={2}
              style={{
                width: '100%', background: 'none', border: 'none',
                outline: 'none', color: '#e8f0fe', fontSize: 14,
                fontFamily: 'DM Sans', resize: 'none', lineHeight: 1.6
              }}
            />
          </div>

          {/* Send button */}
          <button
            onClick={sendMessage}
            disabled={(!input.trim() && attachments.length === 0) || loading}
            style={{
              width: 44, height: 44, borderRadius: 12, flexShrink: 0,
              background: (!input.trim() && attachments.length === 0) || loading
                ? 'rgba(0,212,255,0.15)'
                : '#00d4ff',
              border: 'none',
              color: (!input.trim() && attachments.length === 0) || loading ? '#445577' : '#050a14',
              cursor: (!input.trim() && attachments.length === 0) || loading ? 'not-allowed' : 'pointer',
              fontSize: 18,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              transition: 'all 0.2s', fontWeight: 700
            }}
          >
            {loading ? <span className="spinner" style={{ width: 18, height: 18 }} /> : '➤'}
          </button>
        </div>
        <p style={{ textAlign: 'center', fontSize: 11, color: '#445577', marginTop: 8 }}>
          🔒 Encrypted & Confidential • Attach screenshots, documents as evidence (max 5MB each)
        </p>
      </div>
    </div>
  );
}