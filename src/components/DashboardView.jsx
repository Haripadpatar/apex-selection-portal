import React, { useState } from 'react';
import { 
  User, Mail, Phone, MapPin, ShieldAlert, Award, FileText, CheckCircle2, 
  ChevronRight, Calendar, AlertCircle, Edit2, Check, RefreshCw
} from 'lucide-react';

export default function DashboardView({ user, setUser, exams, myApplications, onApply }) {
  const [activeSubTab, setActiveSubTab] = useState('live'); // 'live' | 'applied' | 'history'
  const [isEditing, setIsEditing] = useState(false);
  
  // Profile edit fields
  const [editPhone, setEditPhone] = useState(user?.phone || '');
  const [editEmail, setEditEmail] = useState(user?.email || '');
  const [editAddress, setEditAddress] = useState(user?.address || '');

  const handleSaveProfile = () => {
    setUser({
      ...user,
      phone: editPhone,
      email: editEmail,
      address: editAddress
    });
    setIsEditing(false);
  };

  // Helper to check if already applied to an exam
  const isApplied = (examId) => {
    return myApplications.some(app => app.id === examId);
  };

  return (
    <div className="container animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      
      {/* Dashboard Breadcrumbs & Welcome */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
        <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', fontWeight: 500 }}>
          <span>Homepage</span>
          <ChevronRight size={12} style={{ display: 'inline', margin: '0 4px', verticalAlign: 'middle' }} />
          <span style={{ color: 'var(--primary)', fontWeight: 600 }}>Candidate Dashboard</span>
        </div>
        <div style={{ fontSize: '0.8rem', color: 'var(--danger-text)', backgroundColor: 'var(--danger-bg)', border: '1px solid var(--danger-border)', padding: '0.4rem 1rem', borderRadius: '20px', fontWeight: 500 }}>
          🔒 Safety Warning: Keep your registration details confidential and reset passwords periodically.
        </div>
      </div>

      {/* Candidate Profile Details Section */}
      <section className="glass-panel" style={{ padding: '1.75rem', position: 'relative' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '1rem' }}>
          <h2 style={{ fontSize: '1.25rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <User style={{ color: 'var(--primary)' }} /> Candidate Profile Credentials
          </h2>
          {isEditing ? (
            <button className="btn btn-primary" onClick={handleSaveProfile} style={{ padding: '0.4rem 1rem', fontSize: '0.8rem' }}>
              <Check size={14} /> Save Profile
            </button>
          ) : (
            <button className="btn btn-secondary" onClick={() => setIsEditing(true)} style={{ padding: '0.4rem 1rem', fontSize: '0.8rem' }}>
              <Edit2 size={14} /> Edit Details
            </button>
          )}
        </div>

        {/* Profile Card Grid */}
        {user && (
          <div style={{ display: 'grid', gridTemplateColumns: '120px 1fr', gap: '2rem', alignItems: 'center' }} className="profile-grid">
            {/* Avatar block */}
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem' }}>
              <div style={{ 
                width: '96px', 
                height: '96px', 
                borderRadius: '50%', 
                background: 'linear-gradient(135deg, var(--primary) 0%, var(--accent) 100%)',
                color: '#fff',
                fontSize: '2rem',
                fontWeight: 700,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: 'var(--shadow-md)'
              }}>
                {user.avatarSeed}
              </div>
              <span style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-muted)' }}>Verified Candidate</span>
            </div>

            {/* Profile Info Fields */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.25rem' }} className="fields-grid">
              
              <div>
                <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 500 }}>Candidate Full Name</p>
                <p style={{ fontSize: '0.95rem', fontWeight: 700, marginTop: '2px' }}>{user.name}</p>
              </div>

              <div>
                <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 500 }}>Father's Legal Name</p>
                <p style={{ fontSize: '0.95rem', fontWeight: 600, marginTop: '2px' }}>{user.fatherName}</p>
              </div>

              <div>
                <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 500 }}>Mother's Legal Name</p>
                <p style={{ fontSize: '0.95rem', fontWeight: 600, marginTop: '2px' }}>{user.motherName}</p>
              </div>

              <div>
                <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 500 }}>Official Registration ID</p>
                <p style={{ fontSize: '0.95rem', fontWeight: 700, color: 'var(--primary)', marginTop: '2px' }}>{user.regId}</p>
              </div>

              <div>
                <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 500 }}>Registered Mobile</p>
                {isEditing ? (
                  <input 
                    type="text" 
                    className="form-input" 
                    style={{ padding: '0.25rem 0.5rem', width: '100%', fontSize: '0.85rem', marginTop: '2px' }}
                    value={editPhone} 
                    onChange={(e) => setEditPhone(e.target.value)}
                  />
                ) : (
                  <p style={{ fontSize: '0.95rem', fontWeight: 600, marginTop: '2px' }}>{user.phone}</p>
                )}
              </div>

              <div>
                <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 500 }}>Contact Email ID</p>
                {isEditing ? (
                  <input 
                    type="email" 
                    className="form-input" 
                    style={{ padding: '0.25rem 0.5rem', width: '100%', fontSize: '0.85rem', marginTop: '2px' }}
                    value={editEmail} 
                    onChange={(e) => setEditEmail(e.target.value)}
                  />
                ) : (
                  <p style={{ fontSize: '0.95rem', fontWeight: 600, marginTop: '2px', wordBreak: 'break-all' }}>{user.email}</p>
                )}
              </div>

              <div style={{ gridColumn: 'span 3' }} className="full-width-field">
                <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 500 }}>Mailing & Permanent Address</p>
                {isEditing ? (
                  <textarea 
                    className="form-input" 
                    style={{ padding: '0.5rem', width: '100%', fontSize: '0.85rem', marginTop: '2px', resize: 'vertical' }}
                    rows={2}
                    value={editAddress} 
                    onChange={(e) => setEditAddress(e.target.value)}
                  />
                ) : (
                  <p style={{ fontSize: '0.9rem', fontWeight: 500, lineHeight: 1.4, marginTop: '2px' }}>{user.address}</p>
                )}
              </div>

            </div>
          </div>
        )}
      </section>

      {/* Quick Status Banners (Result & Hall Ticket indicators) */}
      <section style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1.5rem' }} className="banners-grid">
        
        {/* Admission Certificate Banner */}
        <div className="glass-panel" style={{ overflow: 'hidden' }}>
          <div style={{ backgroundColor: 'var(--success)', color: '#fff', padding: '0.75rem 1.25rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontWeight: 700, fontSize: '0.9rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              🎫 Admission Certificate (Admit Cards)
            </span>
            <span className="badge" style={{ backgroundColor: 'rgba(255,255,255,0.2)', color: '#fff', border: '1px solid rgba(255,255,255,0.3)' }}>Active</span>
          </div>
          <div style={{ padding: '1.25rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
            <div>
              <p style={{ fontSize: '0.85rem', fontWeight: 600 }}>Senior Secretariat Specialist Exam, 2026</p>
              <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginTop: '0.25rem' }}>
                Hall ticket released. Exam date: June 26, 2026.
              </p>
            </div>
            <button 
              className="btn btn-secondary" 
              style={{ padding: '0.45rem 1rem', fontSize: '0.8rem', color: 'var(--success-text)', borderColor: 'var(--success)' }}
              onClick={() => alert("Downloading Admission Certificate PDF...")}
            >
              Download Admit Card
            </button>
          </div>
        </div>

        {/* Results Banner */}
        <div className="glass-panel" style={{ overflow: 'hidden' }}>
          <div style={{ backgroundColor: 'var(--teal)', color: '#fff', padding: '0.75rem 1.25rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontWeight: 700, fontSize: '0.9rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              📊 Examination Evaluation Results
            </span>
            <span className="badge" style={{ backgroundColor: 'rgba(255,255,255,0.2)', color: '#fff', border: '1px solid rgba(255,255,255,0.3)' }}>New Declared</span>
          </div>
          <div style={{ padding: '1.25rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
            <div>
              <p style={{ fontSize: '0.85rem', fontWeight: 600 }}>Administrative Specialist Assessment, 2025</p>
              <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginTop: '0.25rem' }}>
                Candidature status: <strong style={{ color: 'var(--success-text)' }}>QUALIFIED</strong> for Stage-II Interview.
              </p>
            </div>
            <button 
              className="btn btn-secondary" 
              style={{ padding: '0.45rem 1rem', fontSize: '0.8rem', color: 'var(--teal)', borderColor: 'var(--teal)' }}
              onClick={() => alert("Opening scorecard overlay...")}
            >
              View Scorecard
            </button>
          </div>
        </div>

      </section>

      {/* Main Examination Dashboard Navigation Tabs */}
      <section className="glass-panel" style={{ padding: '1.75rem' }}>
        <div style={{ display: 'flex', gap: '1.25rem', borderBottom: '1px solid var(--border-color)', marginBottom: '1.5rem', paddingBottom: '0.5rem', overflowX: 'auto' }}>
          <button 
            onClick={() => setActiveSubTab('live')}
            className={`btn-subtab ${activeSubTab === 'live' ? 'active' : ''}`}
            style={{
              padding: '0.5rem 1rem',
              fontWeight: 600,
              fontSize: '0.9rem',
              color: activeSubTab === 'live' ? 'var(--primary)' : 'var(--text-secondary)',
              borderBottom: activeSubTab === 'live' ? '3px solid var(--primary)' : 'none',
              background: 'none',
              cursor: 'pointer'
            }}
          >
            Live Examinations
          </button>
          <button 
            onClick={() => setActiveSubTab('applied')}
            className={`btn-subtab ${activeSubTab === 'applied' ? 'active' : ''}`}
            style={{
              padding: '0.5rem 1rem',
              fontWeight: 600,
              fontSize: '0.9rem',
              color: activeSubTab === 'applied' ? 'var(--primary)' : 'var(--text-secondary)',
              borderBottom: activeSubTab === 'applied' ? '3px solid var(--primary)' : 'none',
              background: 'none',
              cursor: 'pointer'
            }}
          >
            My Applications ({myApplications.length})
          </button>
          <button 
            onClick={() => setActiveSubTab('history')}
            className={`btn-subtab ${activeSubTab === 'history' ? 'active' : ''}`}
            style={{
              padding: '0.5rem 1rem',
              fontWeight: 600,
              fontSize: '0.9rem',
              color: activeSubTab === 'history' ? 'var(--primary)' : 'var(--text-secondary)',
              borderBottom: activeSubTab === 'history' ? '3px solid var(--primary)' : 'none',
              background: 'none',
              cursor: 'pointer'
            }}
          >
            Application History
          </button>
        </div>

        {/* Tab Panel Contents */}
        {activeSubTab === 'live' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            {exams.map((exam) => (
              <div 
                key={exam.id}
                className="glass-panel"
                style={{ 
                  padding: '1.5rem', 
                  backgroundColor: 'var(--bg-secondary)',
                  border: '1px solid var(--border-color)',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  flexWrap: 'wrap',
                  gap: '1.5rem'
                }}
              >
                <div style={{ flex: 1, minWidth: '280px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.5rem' }}>
                    <h3 style={{ fontSize: '1.05rem', fontWeight: 700 }}>{exam.title}</h3>
                    <span className={`badge ${exam.status === 'Active' ? 'badge-success' : 'badge-warning'}`}>
                      {exam.status}
                    </span>
                  </div>
                  <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '0.75rem' }}>{exam.subtitle}</p>
                  
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1rem', marginTop: '1rem' }} className="exam-dates-grid">
                    <div>
                      <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)', display: 'block' }}>Application Window</span>
                      <span style={{ fontSize: '0.75rem', fontWeight: 600 }}>{exam.startDate} to {exam.endDate}</span>
                    </div>
                    <div>
                      <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)', display: 'block' }}>Fee Submission Ends</span>
                      <span style={{ fontSize: '0.75rem', fontWeight: 600 }}>{exam.feeDate}</span>
                    </div>
                    <div>
                      <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)', display: 'block' }}>Registration Fee</span>
                      <span style={{ fontSize: '0.75rem', fontWeight: 600 }}>{exam.fee}</span>
                    </div>
                  </div>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', minWidth: '150px' }}>
                  {isApplied(exam.id) ? (
                    <button className="btn btn-secondary" style={{ width: '100%', cursor: 'not-allowed', color: 'var(--success-text)', backgroundColor: 'var(--success-bg)' }} disabled>
                      <CheckCircle2 size={16} /> Applied Successfully
                    </button>
                  ) : (
                    <button 
                      className="btn btn-accent" 
                      style={{ width: '100%', justifyContent: 'center' }}
                      onClick={() => onApply(exam)}
                      disabled={exam.status !== 'Active'}
                    >
                      Apply Now
                    </button>
                  )}
                  <button 
                    className="btn btn-secondary" 
                    style={{ width: '100%', justifyContent: 'center', fontSize: '0.8rem' }}
                    onClick={() => alert("Downloading exam rules and syllabus documentation...")}
                  >
                    Syllabus / Guidelines
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeSubTab === 'applied' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            {myApplications.length === 0 ? (
              <div style={{ textAlign: 'center', padding: '3rem 1rem', color: 'var(--text-secondary)' }}>
                <AlertCircle size={48} style={{ margin: '0 auto 1rem', color: 'var(--text-muted)' }} />
                <p style={{ fontWeight: 600 }}>No applications submitted yet.</p>
                <p style={{ fontSize: '0.8rem', marginTop: '0.25rem' }}>Go to the "Live Examinations" tab to apply for open cycles.</p>
              </div>
            ) : (
              myApplications.map((app) => (
                <div 
                  key={app.id}
                  className="glass-panel"
                  style={{ 
                    padding: '1.5rem', 
                    backgroundColor: 'var(--bg-secondary)',
                    border: '1px solid var(--border-color)'
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1rem', marginBottom: '1.25rem' }}>
                    <div>
                      <h3 style={{ fontSize: '1.05rem', fontWeight: 700 }}>{app.title}</h3>
                      <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginTop: '0.25rem' }}>
                        Roll / Hall No: <strong style={{ color: 'var(--primary)' }}>{app.rollNo}</strong> | Applied On: {app.appliedDate}
                      </p>
                    </div>
                    <span className="badge badge-info" style={{ textTransform: 'none' }}>
                      Status: {app.status}
                    </span>
                  </div>

                  {/* Application Status Progress Trackbar */}
                  <div style={{ marginTop: '1.5rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', position: 'relative', marginBottom: '0.5rem' }} className="progress-labels">
                      <span style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--primary)' }}>Submitted</span>
                      <span style={{ fontSize: '0.75rem', fontWeight: 600, color: app.status !== 'Submitted' ? 'var(--primary)' : 'var(--text-muted)' }}>Reviewing</span>
                      <span style={{ fontSize: '0.75rem', fontWeight: 600, color: (app.status === 'Approved' || app.status === 'Exam Scheduled') ? 'var(--primary)' : 'var(--text-muted)' }}>Approved</span>
                      <span style={{ fontSize: '0.75rem', fontWeight: 600, color: app.status === 'Exam Scheduled' ? 'var(--success-text)' : 'var(--text-muted)' }}>Admit Issued</span>
                    </div>

                    {/* Visual Line */}
                    <div style={{ height: '6px', backgroundColor: 'var(--border-color)', borderRadius: '3px', position: 'relative' }}>
                      <div style={{ 
                        height: '100%', 
                        backgroundColor: 'var(--primary)', 
                        borderRadius: '3px',
                        width: app.status === 'Submitted' ? '10%' : app.status === 'Review' ? '45%' : app.status === 'Approved' ? '75%' : '100%',
                        transition: 'width 0.4s ease'
                      }} />
                    </div>
                  </div>

                  <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '1rem', marginTop: '1.5rem' }}>
                    <button className="btn btn-secondary" style={{ padding: '0.45rem 1rem', fontSize: '0.8rem' }} onClick={() => alert("Downloading printed application form PDF...")}>
                      Print Application
                    </button>
                    {app.status === 'Exam Scheduled' && (
                      <button className="btn btn-primary" style={{ padding: '0.45rem 1rem', fontSize: '0.8rem' }} onClick={() => alert("Redirecting to admit card download...")}>
                        Get Admit Card
                      </button>
                    )}
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {activeSubTab === 'history' && (
          <div className="table-container">
            <table className="custom-table">
              <thead>
                <tr>
                  <th>Cycle ID</th>
                  <th>Examination Title</th>
                  <th>Year</th>
                  <th>Candidature Status</th>
                  <th>Score / Result</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>AASE-2025</strong></td>
                  <td>Administrative Assistant Selection Exam</td>
                  <td>2025</td>
                  <td><span className="badge badge-success">Qualified</span></td>
                  <td>Score: 84.5% (Rank #112)</td>
                </tr>
                <tr>
                  <td><strong>TASC-2024</strong></td>
                  <td>Technical Advisor Selection Cycle</td>
                  <td>2024</td>
                  <td><span className="badge" style={{ backgroundColor: 'var(--danger-bg)', color: 'var(--danger-text)' }}>Not Qualified</span></td>
                  <td>Score: 52.0% (Cutoff: 65%)</td>
                </tr>
                <tr>
                  <td><strong>GACS-2024</strong></td>
                  <td>Graduate Assistant Coordinator Selection</td>
                  <td>2024</td>
                  <td><span className="badge" style={{ backgroundColor: 'var(--border-color)', color: 'var(--text-secondary)' }}>Cancelled</span></td>
                  <td>Registration Fee Refunded</td>
                </tr>
              </tbody>
            </table>
          </div>
        )}

      </section>

      {/* Styled JSX for Responsive Layouts */}
      <style>{`
        @media (max-width: 768px) {
          .profile-grid {
            grid-template-columns: 1fr !important;
            gap: 1rem !important;
            text-align: center !important;
          }
          .fields-grid {
            grid-template-columns: 1fr !important;
          }
          .full-width-field {
            grid-column: span 1 !important;
          }
          .banners-grid {
            grid-template-columns: 1fr !important;
          }
        }
        @media (max-width: 480px) {
          .exam-dates-grid {
            grid-template-columns: 1fr !important;
            gap: 0.5rem !important;
          }
        }
        .btn-subtab:hover {
          color: var(--primary) !important;
        }
      `}</style>

    </div>
  );
}
