import React, { useState } from 'react';
import { X, User, MapPin, BookOpen, Upload, Image, FileCheck, ArrowRight, Check } from 'lucide-react';

export default function ApplicationModal({ exam, user, onClose, onSubmit }) {
  // Application Form States
  const [centerZone, setCenterZone] = useState('');
  const [education, setEducation] = useState('');
  const [photoUploaded, setPhotoUploaded] = useState(false);
  const [sigUploaded, setSigUploaded] = useState(false);
  const [hasPaid, setHasPaid] = useState(false);
  const [agreeDeclaration, setAgreeDeclaration] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleMockUpload = (type) => {
    if (type === 'photo') {
      setPhotoUploaded(true);
    } else {
      setSigUploaded(true);
    }
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (!centerZone || !education) {
      alert("Please fill all academic and center preferences.");
      return;
    }
    if (!photoUploaded || !sigUploaded) {
      alert("Please upload both passport photo and signature files.");
      return;
    }
    if (!agreeDeclaration) {
      alert("Please accept the candidate declaration terms.");
      return;
    }

    setIsSubmitting(true);
    // Simulate brief API delay
    setTimeout(() => {
      setIsSubmitting(false);
      onSubmit();
      alert(`Application for ${exam.title} submitted successfully! Roll number generated.`);
    }, 1500);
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
          maxWidth: '700px',
          backgroundColor: 'var(--bg-card)',
          border: '1px solid var(--border-color)',
          boxShadow: 'var(--shadow-xl)',
          padding: '2.25rem',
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
          disabled={isSubmitting}
        >
          <X size={16} />
        </button>

        {/* Modal Header */}
        <div style={{ marginBottom: '2rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '1rem' }}>
          <span className="badge badge-info" style={{ marginBottom: '0.5rem' }}>Recruitment Form</span>
          <h2 style={{ fontSize: '1.35rem', fontFamily: 'var(--font-heading)', fontWeight: 800 }}>
            {exam.title}
          </h2>
          <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: '0.25rem' }}>
            Verify your prefilled details, select options, and submit your official candidature.
          </p>
        </div>

        {/* Main Application Form */}
        <form onSubmit={handleFormSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          
          {/* Section 1: Candidate Verification Info (Disabled Inputs) */}
          <div>
            <h3 style={{ fontSize: '0.9rem', fontWeight: 700, color: 'var(--primary)', marginBottom: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <User size={16} /> 1. Personal Details (Prefilled from Profile)
            </h3>
            
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1rem', backgroundColor: 'var(--bg-secondary)', padding: '1rem', borderRadius: '8px', border: '1px solid var(--border-color)' }} className="disabled-grid">
              <div>
                <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)', display: 'block' }}>Candidate Name</span>
                <span style={{ fontSize: '0.85rem', fontWeight: 600 }}>{user?.name}</span>
              </div>
              <div>
                <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)', display: 'block' }}>Registration ID</span>
                <span style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--primary)' }}>{user?.regId}</span>
              </div>
              <div>
                <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)', display: 'block' }}>Mobile Contact</span>
                <span style={{ fontSize: '0.85rem', fontWeight: 600 }}>{user?.phone}</span>
              </div>
              <div>
                <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)', display: 'block' }}>Email ID</span>
                <span style={{ fontSize: '0.85rem', fontWeight: 600 }}>{user?.email}</span>
              </div>
            </div>
          </div>

          {/* Section 2: Choice of Centers & Education */}
          <div>
            <h3 style={{ fontSize: '0.9rem', fontWeight: 700, color: 'var(--primary)', marginBottom: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <BookOpen size={16} /> 2. Assessment Preferences & Qualifications
            </h3>
            
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1rem' }} className="form-row-2">
              <div className="form-group">
                <label className="form-label" htmlFor="center-select">Preferred Assessment Zone</label>
                <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
                  <MapPin size={16} style={{ position: 'absolute', left: '1rem', color: 'var(--text-muted)' }} />
                  <select 
                    id="center-select"
                    className="form-input" 
                    style={{ width: '100%', paddingLeft: '2.5rem', appearance: 'auto', cursor: 'pointer' }}
                    value={centerZone}
                    onChange={(e) => setCenterZone(e.target.value)}
                    required
                  >
                    <option value="">-- Choose Center --</option>
                    <option value="metropolitan">Zone-I (Metropolitan Hub)</option>
                    <option value="coastal">Zone-II (Coastal Sector)</option>
                    <option value="valley">Zone-III (Valley/Hills Sector)</option>
                    <option value="plains">Zone-IV (Plains/Central District)</option>
                  </select>
                </div>
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="edu-select">Highest Academic Qualification</label>
                <select 
                  id="edu-select"
                  className="form-input" 
                  style={{ width: '100%', appearance: 'auto', cursor: 'pointer' }}
                  value={education}
                  onChange={(e) => setEducation(e.target.value)}
                  required
                >
                  <option value="">-- Choose Degree --</option>
                  <option value="grad-general">Graduate Degree (Arts / Science / Commerce)</option>
                  <option value="grad-tech">Engineering & Technology Degree (B.E. / B.Tech / BCA)</option>
                  <option value="post-grad">Postgraduate Master's Degree (M.Sc / M.Tech / MBA)</option>
                  <option value="diploma">Technical Diploma (3-Year Specialized Course)</option>
                </select>
              </div>
            </div>
          </div>

          {/* Section 3: Document Upload (Interactive Mock) */}
          <div>
            <h3 style={{ fontSize: '0.9rem', fontWeight: 700, color: 'var(--primary)', marginBottom: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Upload size={16} /> 3. Upload Candidate Identity Files
            </h3>
            
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1.25rem' }} className="form-row-2">
              
              {/* Photo Upload Box */}
              <div 
                onClick={() => handleMockUpload('photo')}
                style={{
                  border: photoUploaded ? '2px dashed var(--success)' : '2px dashed var(--border-color)',
                  backgroundColor: photoUploaded ? 'var(--success-bg)' : 'var(--bg-secondary)',
                  padding: '1.25rem',
                  borderRadius: '8px',
                  textAlign: 'center',
                  cursor: 'pointer',
                  transition: 'all 0.2s'
                }}
                className="upload-box"
              >
                {photoUploaded ? (
                  <div style={{ color: 'var(--success-text)' }}>
                    <Check size={32} style={{ margin: '0 auto 0.5rem' }} />
                    <p style={{ fontSize: '0.85rem', fontWeight: 700 }}>Passport Photo Attached</p>
                    <p style={{ fontSize: '0.65rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>photo_id_preview.jpg (45 KB)</p>
                  </div>
                ) : (
                  <div style={{ color: 'var(--text-secondary)' }}>
                    <Image size={32} style={{ margin: '0 auto 0.5rem', color: 'var(--text-muted)' }} />
                    <p style={{ fontSize: '0.85rem', fontWeight: 600 }}>Upload Passport Size Photo</p>
                    <p style={{ fontSize: '0.65rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>Click to auto-attach mock JPG (Max 50 KB)</p>
                  </div>
                )}
              </div>

              {/* Signature Upload Box */}
              <div 
                onClick={() => handleMockUpload('sig')}
                style={{
                  border: sigUploaded ? '2px dashed var(--success)' : '2px dashed var(--border-color)',
                  backgroundColor: sigUploaded ? 'var(--success-bg)' : 'var(--bg-secondary)',
                  padding: '1.25rem',
                  borderRadius: '8px',
                  textAlign: 'center',
                  cursor: 'pointer',
                  transition: 'all 0.2s'
                }}
                className="upload-box"
              >
                {sigUploaded ? (
                  <div style={{ color: 'var(--success-text)' }}>
                    <Check size={32} style={{ margin: '0 auto 0.5rem' }} />
                    <p style={{ fontSize: '0.85rem', fontWeight: 700 }}>Signature Attached</p>
                    <p style={{ fontSize: '0.65rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>signature_specimen.jpg (20 KB)</p>
                  </div>
                ) : (
                  <div style={{ color: 'var(--text-secondary)' }}>
                    <Upload size={32} style={{ margin: '0 auto 0.5rem', color: 'var(--text-muted)' }} />
                    <p style={{ fontSize: '0.85rem', fontWeight: 600 }}>Upload Specimen Signature</p>
                    <p style={{ fontSize: '0.65rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>Click to auto-attach mock JPG (Max 20 KB)</p>
                  </div>
                )}
              </div>

            </div>
          </div>

          {/* Section 4: Security Declaration */}
          <div style={{ borderTop: '1px solid var(--border-color)', paddingTop: '1.25rem' }}>
            <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'flex-start' }}>
              <input 
                id="app-declare"
                type="checkbox" 
                style={{ width: '18px', height: '18px', cursor: 'pointer', marginTop: '2px' }}
                checked={agreeDeclaration}
                onChange={(e) => setAgreeDeclaration(e.target.checked)}
                required
              />
              <label htmlFor="app-declare" style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', lineHeight: 1.4, cursor: 'pointer' }}>
                I hereby declare that all details filled above are correct to the best of my knowledge. I have verified the uploaded images. If any document is found ineligible, I understand the Board will immediately disqualify my application.
              </label>
            </div>
          </div>

          {/* Form Actions */}
          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '1rem', marginTop: '1rem' }}>
            <button 
              type="button" 
              className="btn btn-secondary" 
              onClick={onClose}
              disabled={isSubmitting}
            >
              Cancel
            </button>
            <button 
              type="submit" 
              className="btn btn-accent" 
              disabled={isSubmitting}
              style={{ minWidth: '180px', justifyContent: 'center' }}
            >
              {isSubmitting ? (
                <>
                  <span style={{ 
                    border: '2px solid #fff', 
                    borderTop: '2px solid transparent', 
                    borderRadius: '50%', 
                    width: '14px', 
                    height: '14px', 
                    animation: 'spin 1s linear infinite',
                    display: 'inline-block'
                  }}></span>
                  <span>Verifying Files...</span>
                </>
              ) : (
                <>
                  <span>Submit Application</span>
                  <ArrowRight size={16} />
                </>
              )}
            </button>
          </div>

        </form>
      </div>

      <style>{`
        @media (max-width: 540px) {
          .disabled-grid {
            grid-template-columns: 1fr !important;
            gap: 0.75rem !important;
          }
          .form-row-2 {
            grid-template-columns: 1fr !important;
          }
          .upload-box {
            padding: 1rem !important;
          }
        }
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
}
