import React, { useState, useEffect } from 'react';
import { MapPin, Mail, Phone, ExternalLink, Globe, Shield } from 'lucide-react';

export default function Footer() {
  const [visitorCount, setVisitorCount] = useState(44443825);

  // Simulate slightly increasing visitor counter for micro-interaction
  useEffect(() => {
    const timer = setInterval(() => {
      setVisitorCount((prev) => prev + Math.floor(Math.random() * 3) + 1);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  // Format visitor count with commas
  const formatCount = (num) => {
    return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  };

  return (
    <footer style={{
      backgroundColor: '#0a0f1d',
      color: '#94a3b8',
      borderTop: '1px solid #1e293b',
      fontSize: '0.85rem',
      padding: '3rem 0 1.5rem 0',
      borderRadius: 'var(--radius-md) var(--radius-md) 0 0'
    }}>
      <div className="container" style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
        
        {/* Footer Top: Links Directory */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '2rem' }} className="footer-links-grid">
          
          {/* Col 1: About Board */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            <h3 style={{ color: '#fff', fontSize: '0.95rem', fontWeight: 700, fontFamily: 'var(--font-heading)' }}>
              Apex Selection Board
            </h3>
            <p style={{ lineHeight: 1.5, fontSize: '0.8rem' }}>
              Conducting high-fidelity, merit-based online evaluations and career allocations for administrative and technical cadres nationwide.
            </p>
            <div style={{ display: 'flex', gap: '0.5rem', marginTop: '0.5rem' }}>
              <span className="badge" style={{ backgroundColor: 'rgba(255,255,255,0.05)', color: 'var(--teal)', border: '1px solid rgba(255,255,255,0.1)', fontSize: '0.65rem' }}>
                ISO 27001 Certified
              </span>
            </div>
          </div>

          {/* Col 2: Useful Links */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <h3 style={{ color: '#fff', fontSize: '0.95rem', fontWeight: 700, fontFamily: 'var(--font-heading)' }}>
              Useful Navigation
            </h3>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.4rem', padding: 0 }}>
              <li><a href="#archives" onClick={(e) => {e.preventDefault(); alert("Archives section...");}} className="footer-link">Archives & Notifications</a></li>
              <li><a href="#help" onClick={(e) => {e.preventDefault(); alert("Help desk...");}} className="footer-link">Candidate Help & FAQs</a></li>
              <li><a href="#sitemap" onClick={(e) => {e.preventDefault(); alert("Sitemap loading...");}} className="footer-link">Website Sitemap</a></li>
              <li><a href="#feedback" onClick={(e) => {e.preventDefault(); alert("Feedback portal...");}} className="footer-link">Grievance & Feedback</a></li>
            </ul>
          </div>

          {/* Col 3: Policy Links */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <h3 style={{ color: '#fff', fontSize: '0.95rem', fontWeight: 700, fontFamily: 'var(--font-heading)' }}>
              Policies & Desk
            </h3>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.4rem', padding: 0 }}>
              <li><a href="#privacy" onClick={(e) => {e.preventDefault(); alert("Privacy Policy...");}} className="footer-link">Privacy & Security Policies</a></li>
              <li><a href="#disclaimer" onClick={(e) => {e.preventDefault(); alert("Disclaimer details...");}} className="footer-link">Legal Disclaimer</a></li>
              <li><a href="#wim" onClick={(e) => {e.preventDefault(); alert("Web Information Manager...");}} className="footer-link">Web Information Manager</a></li>
              <li><a href="#terms" onClick={(e) => {e.preventDefault(); alert("Terms of service...");}} className="footer-link">Portal Terms of Service</a></li>
            </ul>
          </div>

          {/* Col 4: Contact details */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            <h3 style={{ color: '#fff', fontSize: '0.95rem', fontWeight: 700, fontFamily: 'var(--font-heading)' }}>
              Contact Secretariat
            </h3>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem', fontSize: '0.8rem' }}>
              <MapPin size={16} style={{ color: 'var(--accent)', marginTop: '2px', minWidth: '16px' }} />
              <span>Block No-12, CGO Complex, Lodhi Road, New Delhi, Delhi 110003</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.8rem' }}>
              <Mail size={16} style={{ color: 'var(--primary)', minWidth: '16px' }} />
              <span>support-board@asc.gov.in</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.8rem' }}>
              <Phone size={16} style={{ color: 'var(--teal)', minWidth: '16px' }} />
              <span>Helpdesk: +91 11 2436 0000</span>
            </div>
          </div>

        </div>

        {/* Footer Middle: Visitor Counter banner */}
        <div style={{ 
          borderTop: '1px solid #1e293b', 
          borderBottom: '1px solid #1e293b', 
          padding: '1.25rem 0', 
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '1rem'
        }} className="footer-middle">
          
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <span style={{ fontSize: '0.8rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              Visitor Metrics:
            </span>
            <span style={{ 
              backgroundColor: '#111827', 
              color: 'var(--teal)', 
              padding: '0.35rem 0.75rem', 
              borderRadius: '6px', 
              fontFamily: 'monospace', 
              fontWeight: 700, 
              fontSize: '1rem',
              letterSpacing: '0.1em',
              border: '1px solid #1e293b',
              boxShadow: '0 0 10px 0 rgba(20,184,166,0.1)'
            }}>
              {formatCount(visitorCount)}
            </span>
          </div>

          <div style={{ fontSize: '0.75rem', color: '#64748b' }}>
            Website last updated on: <span style={{ color: '#94a3b8', fontWeight: 600 }}>June 16, 2026 17:00</span>
          </div>
        </div>

        {/* Footer Bottom: copyright */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.75rem', fontSize: '0.75rem', color: '#64748b' }}>
          <span>© 2026 Apex Selection Board. All rights reserved.</span>
          <div style={{ display: 'flex', gap: '1rem' }}>
            <span>Designed by ASC Digital Infra Division</span>
            <span>|</span>
            <span style={{ display: 'flex', alignItems: 'center', gap: '2px' }}><Shield size={12} /> Compliance: Government Guidelines v3.0</span>
          </div>
        </div>

      </div>

      {/* Styled JSX for Responsive Footer */}
      <style>{`
        .footer-link {
          color: #94a3b8;
          font-size: 0.8rem;
          transition: all 0.2s;
        }
        .footer-link:hover {
          color: var(--teal) !important;
          padding-left: 3px;
        }
        @media (max-width: 991px) {
          .footer-links-grid {
            grid-template-columns: repeat(2, 1fr) !important;
          }
        }
        @media (max-width: 540px) {
          .footer-links-grid {
            grid-template-columns: 1fr !important;
          }
          .footer-middle {
            flex-direction: column !important;
            align-items: flex-start !important;
          }
        }
      `}</style>
    </footer>
  );
}
