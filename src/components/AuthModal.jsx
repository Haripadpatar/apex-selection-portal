import React, { useState } from 'react';
import { X, Lock, Mail, User, Smartphone, MapPin, ArrowRight, ShieldCheck } from 'lucide-react';

export default function AuthModal({ tab, setTab, onClose, onLogin, onRegister }) {
  // Login Form State
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');

  // Register Form State
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [fatherName, setFatherName] = useState('');
  const [motherName, setMotherName] = useState('');
  const [address, setAddress] = useState('');
  const [agreeTerms, setAgreeTerms] = useState(false);

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    onLogin(loginEmail, loginPassword);
  };

  const handleRegisterSubmit = (e) => {
    e.preventDefault();
    if (!agreeTerms) {
      alert("Please agree to the security declaration terms.");
      return;
    }
    onRegister({ name, email, phone, fatherName, motherName, address });
  };

  // Pre-fill demo registration
  const fillDemoRegister = () => {
    setName("Haripad Patar");
    setEmail("haripad.patar@example.com");
    setPhone("9435012345");
    setFatherName("Ravi Patar");
    setMotherName("Banti Patar");
    setAddress("House No. 42, Ward No. 3, Near Town Library, Nagaon, Assam, PIN: 782001");
    setAgreeTerms(true);
  };

  return (
    <div style={{
      position: 'fixed',
      inset: 0,
      backgroundColor: 'rgba(0,0,0,0.6)',
      backdropFilter: 'blur(8px)',
      WebkitBackdropFilter: 'blur(8px)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 1000,
      padding: '1rem'
    }} className="animate-fade-in">
      <div 
        className="glass-panel" 
        style={{
          width: '100%',
          maxWidth: tab === 'login' ? '450px' : '650px',
          backgroundColor: 'var(--bg-card)',
          border: '1px solid var(--border-color)',
          boxShadow: 'var(--shadow-xl)',
          padding: '2rem',
          position: 'relative',
          maxHeight: '90vh',
          overflowY: 'auto'
        }}
      >
        {/* Close Button */}
        <button 
          onClick={onClose} 
          className="btn-icon" 
          style={{
            position: 'absolute',
            right: '1.25rem',
            top: '1.25rem',
            width: '32px',
            height: '32px'
          }}
        >
          <X size={16} />
        </button>

        {/* Header Tabs */}
        <div style={{ display: 'flex', gap: '1.5rem', marginBottom: '2rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.75rem' }}>
          <button 
            onClick={() => setTab('login')}
            style={{
              fontSize: '1.25rem',
              fontWeight: 700,
              fontFamily: 'var(--font-heading)',
              color: tab === 'login' ? 'var(--primary)' : 'var(--text-secondary)',
              borderBottom: tab === 'login' ? '3px solid var(--primary)' : 'none',
              paddingBottom: '0.5rem',
              background: 'none',
              cursor: 'pointer',
              transition: 'all 0.2s'
            }}
          >
            Candidate Sign In
          </button>
          <button 
            onClick={() => setTab('register')}
            style={{
              fontSize: '1.25rem',
              fontWeight: 700,
              fontFamily: 'var(--font-heading)',
              color: tab === 'register' ? 'var(--primary)' : 'var(--text-secondary)',
              borderBottom: tab === 'register' ? '3px solid var(--primary)' : 'none',
              paddingBottom: '0.5rem',
              background: 'none',
              cursor: 'pointer',
              transition: 'all 0.2s'
            }}
          >
            New Registration
          </button>
        </div>

        {tab === 'login' ? (
          /* Login Form */
          <form onSubmit={handleLoginSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            <div style={{ textAlign: 'center', marginBottom: '0.5rem' }}>
              <div style={{
                width: '48px',
                height: '48px',
                borderRadius: '50%',
                backgroundColor: 'var(--primary-glow)',
                color: 'var(--primary)',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: '0.75rem'
              }}>
                <ShieldCheck size={24} />
              </div>
              <h3 style={{ fontSize: '1rem', fontWeight: 600 }}>Secure Candidate Login</h3>
              <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginTop: '0.25rem' }}>
                Access examinations, admit cards, and application forms.
              </p>
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="login-email">Registered Email ID</label>
              <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
                <Mail size={16} style={{ position: 'absolute', left: '1rem', color: 'var(--text-muted)' }} />
                <input 
                  id="login-email"
                  type="email" 
                  className="form-input" 
                  style={{ width: '100%', paddingLeft: '2.5rem' }} 
                  placeholder="name@domain.com"
                  value={loginEmail}
                  onChange={(e) => setLoginEmail(e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="login-password">Password / Access PIN</label>
              <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
                <Lock size={16} style={{ position: 'absolute', left: '1rem', color: 'var(--text-muted)' }} />
                <input 
                  id="login-password"
                  type="password" 
                  className="form-input" 
                  style={{ width: '100%', paddingLeft: '2.5rem' }} 
                  placeholder="••••••••"
                  value={loginPassword}
                  onChange={(e) => setLoginPassword(e.target.value)}
                  required
                />
              </div>
              <div style={{ textAlign: 'right', marginTop: '0.25rem' }}>
                <a href="#forgot" style={{ fontSize: '0.75rem', color: 'var(--primary)', fontWeight: 500 }} onClick={(e) => { e.preventDefault(); alert("Verification OTP code sent to registered mobile."); }}>
                  Forgot Password?
                </a>
              </div>
            </div>

            <button type="submit" className="btn btn-primary" style={{ width: '100%', justifyContent: 'center' }}>
              Sign In to Portal <ArrowRight size={16} />
            </button>

            <div style={{ display: 'flex', alignItems: 'center', margin: '0.5rem 0' }}>
              <div style={{ flex: 1, height: '1px', backgroundColor: 'var(--border-color)' }}></div>
              <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', padding: '0 0.75rem' }}>OR DEMO ACCESS</span>
              <div style={{ flex: 1, height: '1px', backgroundColor: 'var(--border-color)' }}></div>
            </div>

            <button 
              type="button" 
              className="btn btn-secondary" 
              onClick={() => onLogin(loginEmail, loginPassword)}
              style={{ width: '100%', justifyContent: 'center', borderColor: 'var(--primary)', color: 'var(--primary)' }}
            >
              🚀 Instant Demo Login (Prefilled Candidate)
            </button>
          </form>
        ) : (
          /* Registration Form */
          <form onSubmit={handleRegisterSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                Fill in exact credentials matching your official identity certificates.
              </p>
              <button 
                type="button" 
                className="badge" 
                onClick={fillDemoRegister}
                style={{ 
                  backgroundColor: 'var(--primary-glow)', 
                  color: 'var(--primary)', 
                  border: '1px solid var(--primary)', 
                  cursor: 'pointer',
                  padding: '0.25rem 0.5rem'
                }}
              >
                🪄 Fill Mock Profile
              </button>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1rem' }} className="form-row-2">
              <div className="form-group">
                <label className="form-label" htmlFor="reg-name">Candidate Name</label>
                <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
                  <User size={16} style={{ position: 'absolute', left: '1rem', color: 'var(--text-muted)' }} />
                  <input 
                    id="reg-name"
                    type="text" 
                    className="form-input" 
                    style={{ width: '100%', paddingLeft: '2.5rem' }} 
                    placeholder="Full Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="reg-email">Email Address</label>
                <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
                  <Mail size={16} style={{ position: 'absolute', left: '1rem', color: 'var(--text-muted)' }} />
                  <input 
                    id="reg-email"
                    type="email" 
                    className="form-input" 
                    style={{ width: '100%', paddingLeft: '2.5rem' }} 
                    placeholder="name@domain.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1rem' }} className="form-row-2">
              <div className="form-group">
                <label className="form-label" htmlFor="reg-father">Father's Name</label>
                <input 
                  id="reg-father"
                  type="text" 
                  className="form-input" 
                  placeholder="Father's Legal Name"
                  value={fatherName}
                  onChange={(e) => setFatherName(e.target.value)}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="reg-mother">Mother's Name</label>
                <input 
                  id="reg-mother"
                  type="text" 
                  className="form-input" 
                  placeholder="Mother's Legal Name"
                  value={motherName}
                  onChange={(e) => setMotherName(e.target.value)}
                  required
                />
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1rem' }} className="form-row-2">
              <div className="form-group">
                <label className="form-label" htmlFor="reg-phone">Mobile Contact Number</label>
                <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
                  <Smartphone size={16} style={{ position: 'absolute', left: '1rem', color: 'var(--text-muted)' }} />
                  <input 
                    id="reg-phone"
                    type="tel" 
                    className="form-input" 
                    style={{ width: '100%', paddingLeft: '2.5rem' }} 
                    placeholder="+91 XXXXX XXXXX"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="reg-address">Permanent Address</label>
                <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
                  <MapPin size={16} style={{ position: 'absolute', left: '1rem', color: 'var(--text-muted)' }} />
                  <input 
                    id="reg-address"
                    type="text" 
                    className="form-input" 
                    style={{ width: '100%', paddingLeft: '2.5rem' }} 
                    placeholder="Village, PO, PS, City, PIN"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    required
                  />
                </div>
              </div>
            </div>

            {/* Checkbox Terms */}
            <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'flex-start', marginTop: '0.5rem' }}>
              <input 
                id="agree-terms"
                type="checkbox" 
                style={{ marginTop: '0.25rem', width: '16px', height: '16px', cursor: 'pointer' }}
                checked={agreeTerms}
                onChange={(e) => setAgreeTerms(e.target.checked)}
              />
              <label htmlFor="agree-terms" style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', lineHeight: 1.4, cursor: 'pointer' }}>
                I hereby declare that the information provided is correct, and I will be solely responsible for any discrepancies. I understand that any false declaration will lead to immediate cancellation of my candidature.
              </label>
            </div>

            <button type="submit" className="btn btn-accent" style={{ width: '100%', justifyContent: 'center', marginTop: '0.5rem' }}>
              Create Candidate Account & Login <ArrowRight size={16} />
            </button>
          </form>
        )}
      </div>

      <style>{`
        @media (max-width: 540px) {
          .form-row-2 {
            grid-template-columns: 1fr !important;
            gap: 0 !important;
          }
        }
      `}</style>
    </div>
  );
}
