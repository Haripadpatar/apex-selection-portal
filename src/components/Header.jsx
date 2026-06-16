import React, { useState } from 'react';
import { Sun, Moon, LogOut, User, Menu, X, Compass, Award } from 'lucide-react';

export default function Header({ 
  currentView, 
  setCurrentView, 
  user, 
  openAuth, 
  handleLogout, 
  isDarkMode, 
  setIsDarkMode 
}) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isProfileDropdownOpen, setIsProfileDropdownOpen] = useState(false);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  const navigateTo = (view) => {
    if (view === 'dashboard' && !user) {
      openAuth('login');
    } else {
      setCurrentView(view);
    }
    setIsMenuOpen(false);
  };

  return (
    <header className="glass-panel" style={{ 
      position: 'sticky', 
      top: 0, 
      zIndex: 100, 
      borderRadius: '0 0 var(--radius-md) var(--radius-md)',
      borderTop: 'none',
      backgroundColor: 'var(--glass-bg)'
    }}>
      <div className="container" style={{ 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center', 
        height: '76px' 
      }}>
        
        {/* Brand Logo Section */}
        <div 
          onClick={() => navigateTo('home')} 
          style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', cursor: 'pointer' }}
        >
          <div style={{
            background: 'linear-gradient(135deg, var(--primary) 0%, var(--accent) 100%)',
            padding: '0.6rem',
            borderRadius: '12px',
            color: '#fff',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: 'var(--shadow-md)'
          }}>
            <Award size={24} className="animate-spin-slow" />
          </div>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
              <span style={{ 
                fontFamily: 'var(--font-heading)', 
                fontWeight: 800, 
                fontSize: '1.25rem', 
                letterSpacing: '-0.02em', 
                color: 'var(--text-primary)' 
              }}>
                APEX
              </span>
              <span style={{ 
                background: 'linear-gradient(135deg, var(--primary) 0%, var(--teal) 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                fontWeight: 700,
                fontSize: '1.25rem'
              }}>
                SELECTION
              </span>
            </div>
            <p style={{ fontSize: '0.65rem', textTransform: 'uppercase', letterSpacing: '0.15em', color: 'var(--text-secondary)', fontWeight: 600 }}>
              National Portal of Recruitment
            </p>
          </div>
        </div>

        {/* Desktop Navigation */}
        <nav style={{ display: 'none', alignItems: 'center', gap: '2rem' }} className="desktop-nav">
          <a 
            href="#home" 
            onClick={(e) => { e.preventDefault(); navigateTo('home'); }}
            style={{ 
              fontWeight: 500, 
              fontSize: '0.9rem',
              color: currentView === 'home' ? 'var(--primary)' : 'var(--text-secondary)'
            }}
          >
            Home
          </a>
          <a 
            href="#notices" 
            onClick={(e) => { e.preventDefault(); navigateTo('home'); setTimeout(() => document.getElementById('notices-section')?.scrollIntoView(), 100); }}
            style={{ fontWeight: 500, fontSize: '0.9rem', color: 'var(--text-secondary)' }}
          >
            Notices
          </a>
          <a 
            href="#exams" 
            onClick={(e) => { e.preventDefault(); navigateTo('home'); setTimeout(() => document.getElementById('exams-section')?.scrollIntoView(), 100); }}
            style={{ fontWeight: 500, fontSize: '0.9rem', color: 'var(--text-secondary)' }}
          >
            Examinations
          </a>
          
          {user && (
            <a 
              href="#dashboard" 
              onClick={(e) => { e.preventDefault(); navigateTo('dashboard'); }}
              style={{ 
                fontWeight: 500, 
                fontSize: '0.9rem',
                color: currentView === 'dashboard' ? 'var(--primary)' : 'var(--text-secondary)'
              }}
            >
              Candidate Dashboard
            </a>
          )}
        </nav>

        {/* Action Controls (Right aligned) */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          {/* Theme Switcher */}
          <button 
            className="btn-icon" 
            onClick={() => setIsDarkMode(!isDarkMode)} 
            aria-label="Toggle theme"
          >
            {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
          </button>

          {/* Auth Button or User Menu */}
          {user ? (
            <div style={{ position: 'relative' }}>
              <div 
                onClick={() => setIsProfileDropdownOpen(!isProfileDropdownOpen)}
                style={{ 
                  display: 'flex', 
                  alignItems: 'center', 
                  gap: '0.5rem', 
                  cursor: 'pointer',
                  padding: '0.25rem 0.75rem',
                  borderRadius: '30px',
                  background: 'var(--bg-secondary)',
                  border: '1px solid var(--border-color)',
                  transition: 'all 0.2s'
                }}
              >
                <div style={{ 
                  width: '32px', 
                  height: '32px', 
                  borderRadius: '50%', 
                  backgroundColor: 'var(--primary)', 
                  color: '#fff',
                  fontWeight: 600,
                  fontSize: '0.85rem',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: 'var(--shadow-sm)'
                }}>
                  {user.avatarSeed}
                </div>
                <span className="profile-name" style={{ fontSize: '0.85rem', fontWeight: 500, color: 'var(--text-primary)' }}>
                  {user.name.split(' ')[0]}
                </span>
              </div>

              {isProfileDropdownOpen && (
                <div className="glass-panel animate-fade-in" style={{
                  position: 'absolute',
                  right: 0,
                  top: '48px',
                  width: '240px',
                  padding: '1rem',
                  border: '1px solid var(--border-color)',
                  backgroundColor: 'var(--bg-card)',
                  boxShadow: 'var(--shadow-lg)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.75rem',
                  borderRadius: 'var(--radius-md)'
                }}>
                  <div style={{ borderBottom: '1px solid var(--border-color)', paddingBottom: '0.75rem' }}>
                    <p style={{ fontWeight: 600, fontSize: '0.9rem', color: 'var(--text-primary)' }}>{user.name}</p>
                    <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', wordBreak: 'break-all' }}>{user.email}</p>
                    <p style={{ fontSize: '0.7rem', color: 'var(--primary)', fontWeight: 600, marginTop: '0.25rem' }}>Reg: {user.regId}</p>
                  </div>
                  <button 
                    onClick={() => { navigateTo('dashboard'); setIsProfileDropdownOpen(false); }}
                    style={{ 
                      display: 'flex', 
                      alignItems: 'center', 
                      gap: '0.5rem', 
                      fontSize: '0.85rem',
                      background: 'none',
                      color: 'var(--text-primary)',
                      cursor: 'pointer',
                      textAlign: 'left'
                    }}
                  >
                    <User size={16} /> Candidate Profile
                  </button>
                  <button 
                    onClick={() => { handleLogout(); setIsProfileDropdownOpen(false); }}
                    style={{ 
                      display: 'flex', 
                      alignItems: 'center', 
                      gap: '0.5rem', 
                      fontSize: '0.85rem', 
                      color: 'var(--danger)',
                      background: 'none',
                      cursor: 'pointer',
                      textAlign: 'left'
                    }}
                  >
                    <LogOut size={16} /> Sign Out
                  </button>
                </div>
              )}
            </div>
          ) : (
            <button 
              className="btn btn-primary" 
              onClick={() => openAuth('login')}
              style={{ padding: '0.5rem 1.25rem', fontSize: '0.85rem' }}
            >
              <User size={16} /> Sign In
            </button>
          )}

          {/* Mobile Menu Toggle */}
          <button 
            className="btn-icon mobile-menu-toggle" 
            onClick={toggleMenu}
            aria-label="Toggle menu"
            style={{ display: 'flex' }}
          >
            {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

      </div>

      {/* Mobile Navigation Panel */}
      {isMenuOpen && (
        <div className="animate-slide-up" style={{ 
          backgroundColor: 'var(--bg-card)', 
          borderTop: '1px solid var(--border-color)',
          padding: '1.5rem',
          display: 'flex',
          flexDirection: 'column',
          gap: '1.25rem'
        }}>
          <a 
            href="#home" 
            onClick={(e) => { e.preventDefault(); navigateTo('home'); }}
            style={{ fontWeight: 600, color: currentView === 'home' ? 'var(--primary)' : 'var(--text-secondary)' }}
          >
            Home
          </a>
          <a 
            href="#notices" 
            onClick={(e) => { e.preventDefault(); navigateTo('home'); setTimeout(() => document.getElementById('notices-section')?.scrollIntoView(), 100); }}
            style={{ fontWeight: 600, color: 'var(--text-secondary)' }}
          >
            Notices
          </a>
          <a 
            href="#exams" 
            onClick={(e) => { e.preventDefault(); navigateTo('home'); setTimeout(() => document.getElementById('exams-section')?.scrollIntoView(), 100); }}
            style={{ fontWeight: 600, color: 'var(--text-secondary)' }}
          >
            Examinations
          </a>
          
          {user ? (
            <>
              <a 
                href="#dashboard" 
                onClick={(e) => { e.preventDefault(); navigateTo('dashboard'); }}
                style={{ fontWeight: 600, color: currentView === 'dashboard' ? 'var(--primary)' : 'var(--text-secondary)' }}
              >
                Candidate Dashboard
              </a>
              <button 
                onClick={handleLogout}
                style={{ 
                  display: 'flex', 
                  alignItems: 'center', 
                  gap: '0.5rem', 
                  fontWeight: 600, 
                  color: 'var(--danger)',
                  background: 'none',
                  textAlign: 'left',
                  cursor: 'pointer'
                }}
              >
                <LogOut size={16} /> Sign Out
              </button>
            </>
          ) : (
            <button 
              className="btn btn-primary" 
              onClick={() => openAuth('login')}
              style={{ width: '100%', justifyContent: 'center' }}
            >
              <User size={16} /> Sign In / Register
            </button>
          )}
        </div>
      )}

      {/* Styled JSX/CSS for Header Specific Responsiveness */}
      <style>{`
        @media (min-width: 769px) {
          .desktop-nav {
            display: flex !important;
          }
          .mobile-menu-toggle {
            display: none !important;
          }
        }
        @media (max-width: 480px) {
          .profile-name {
            display: none !important;
          }
        }
      `}</style>
    </header>
  );
}
