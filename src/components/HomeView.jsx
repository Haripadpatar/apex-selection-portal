import React, { useState, useEffect } from 'react';
import { 
  FileText, Download, Eye, ArrowRight, Calendar, Sparkles, 
  Clock, Shield, Award, Users, ChevronLeft, ChevronRight,
  Play, BookOpen, Star, User as UserIcon, BookMarked, Printer, Share2, X
} from 'lucide-react';

const MOCK_NOTICES = [
  {
    id: 1,
    date: "Jun 15, 2026",
    title: "Apex Security Officer (Grade-A) Exam, 2026: Tentative Answer Keys and Candidate Response Sheet Release",
    size: "612 KB",
    isNew: true
  },
  {
    id: 2,
    date: "Jun 12, 2026",
    title: "IMPORTANT NOTICE: Preference Form Submission for Apex Junior Engineering Officer (Civil, Electrical & Mechanical) Examination, 2025",
    size: "294 KB",
    isNew: true
  },
  {
    id: 3,
    date: "Jun 09, 2026",
    title: "National Expert Roster: Empanelment of Subject Matter Experts & Selection Board Advisory Committee",
    size: "420 KB",
    isNew: false
  },
  {
    id: 4,
    date: "Jun 05, 2026",
    title: "Final Results Declared: Administrative Specialist and Secretariat Support Staff Selection, 2025 (Cut-off Marks Included)",
    size: "1.2 MB",
    isNew: false
  },
  {
    id: 5,
    date: "May 28, 2026",
    title: "Corrigendum regarding Medical Standards and Physical Endurance Test criteria for Police Sub-Inspector Cadet Recruitment",
    size: "350 KB",
    isNew: false
  }
];

const MOCK_CALENDAR_EVENTS = [
  { date: "18", month: "JUN", year: "2026", title: "Apex Graduate Level Prelims Exam (Shift I & II)" },
  { date: "24", month: "JUN", year: "2026", title: "Admit Card Download Starts: Junior Engineering Officer Exam" },
  { date: "02", month: "JUL", year: "2026", title: "Result Publication: Senior Administrative Officer Grade-B" },
  { date: "10", month: "JUL", year: "2026", title: "Application Deadline: Apex Graduate Level Exam, 2026" }
];

// New Mock Data: Courses, Videos, Articles
const MOCK_COURSES = [
  {
    id: "course-1",
    title: "Quantitative Aptitude & Mathematical Logic",
    subtitle: "Advanced problem-solving methods tailored for the Apex Graduate Level Prelims.",
    lessons: 24,
    duration: "12 Hours",
    rating: "4.9",
    reviews: "1,240",
    tag: "Popular",
    curriculum: [
      "Module 1: Number Systems & Simplification Rules (3 hrs)",
      "Module 2: Advanced Algebra, Permutations & Combinations (3 hrs)",
      "Module 3: Speed, Distance, Time & Data Interpretation Graphs (4 hrs)",
      "Module 4: High-speed Mental Math Tricks & Mock Tests (2 hrs)"
    ]
  },
  {
    id: "course-2",
    title: "Administrative Essay & Descriptive Writing",
    subtitle: "Master the structure of high-scoring essays, official letters, and précis summaries.",
    lessons: 15,
    duration: "8 Hours",
    rating: "4.8",
    reviews: "850",
    tag: "Highly Rated",
    curriculum: [
      "Module 1: Essay Structures & Argumentative Formats (2 hrs)",
      "Module 2: Official Letter Writing & Secretariat Protocol (2 hrs)",
      "Module 3: Précis Summarization & Vocabulary Precision (2 hrs)",
      "Module 4: Practice Evaluation & Live Answer Critique (2 hrs)"
    ]
  },
  {
    id: "course-3",
    title: "General Intelligence & Reasoning Frameworks",
    subtitle: "Develop cognitive agility to decode syllogisms, coding-decoding, and pattern matrices.",
    lessons: 30,
    duration: "15 Hours",
    rating: "4.9",
    reviews: "2,100",
    tag: "Recommended",
    curriculum: [
      "Module 1: Syllogisms, Venn Diagrams & Set Logic (4 hrs)",
      "Module 2: Coding-Decoding, Analogies & Series Completion (3 hrs)",
      "Module 3: Non-Verbal Matrix Puzzles & Figure Folding (4 hrs)",
      "Module 4: Logical Deductions & Decision Making under Time Constraint (4 hrs)"
    ]
  }
];

const MOCK_VIDEOS = [
  {
    id: "vid-1",
    title: "Orientation: How to Navigate the Computer Based Test (CBT) Interface",
    speaker: "Dr. Vikram Seth (ASC Evaluation Architect)",
    duration: "18:45",
    views: "145k views",
    desc: "A step-by-step video walk-through explaining how to flag questions, review responses, and handle technical contingencies during Stage-I examinations."
  },
  {
    id: "vid-2",
    title: "Time Management Strategies for Officer Cadre Prelims",
    speaker: "Meera Nair (Rank 4, Apex Officer Selection 2024)",
    duration: "12:10",
    views: "98k views",
    desc: "Learn from the topper how to allocate seconds per section, select low-hanging questions, and keep stress in check during the 60-minute sprint."
  },
  {
    id: "vid-3",
    title: "Avoid Common Mistakes in Descriptive Mains Answer Sheets",
    speaker: "Prof. R. G. Prasad (Academic Selection Board)",
    duration: "25:30",
    views: "112k views",
    desc: "Critical analysis of candidate mistakes in margins, handwriting legibility, official guidelines adherence, and structuring core arguments."
  }
];

const MOCK_ARTICLES = [
  {
    id: "art-1",
    title: "Decoding the Normalization Formula: How Multi-Shift Scores are Calculated",
    author: "ASC Examination Cell Desk",
    date: "June 10, 2026",
    readTime: "5 min read",
    content: `When exams are conducted in multiple shifts, variations in difficulty levels are inevitable. To ensure absolute fairness, the Apex Selection Board utilizes a Standard Normalization Formula. 

This mathematical formula transforms raw marks into a normalized score based on:
1. Mean and standard deviation of raw marks of the top 0.1% candidates.
2. Mean and standard deviation of raw marks of all candidates in that specific shift.

Normalization is globally accepted to neutralize shift variance. Our system performs this automatically using certified audit algorithms, ensuring that no candidate is disadvantaged by a harder set of questions.`
  },
  {
    id: "art-2",
    title: "The Ultimate Syllabus Roadmap for Junior Engineering Officers (Prelims)",
    author: "Eng. Shreya Sen (Advisory Council)",
    date: "June 05, 2026",
    readTime: "8 min read",
    content: `The Junior Engineering Officer Prelims requires a balanced preparation between General Awareness and Technical core subjects (Civil, Mechanical, or Electrical). 

For the general section, focus on:
- Currents in national science, technology breakthroughs, and infrastructure developments.
- Arithmetic equations and core logical deductions.

For the technical core:
- Civil: Structural analysis, concrete mix design standards, and hydraulics.
- Electrical: Network theorems, electrical machines, and microprocessors.
- Mechanical: Thermodynamics, engineering mechanics, and manufacturing sciences.

Daily mock tests and previous question analysis are key to building speed.`
  },
  {
    id: "art-3",
    title: "Mental Wellbeing, Diet, and Sleep Hygiene During Exam Weeks",
    author: "ASC Health & Medical Council Wing",
    date: "May 28, 2026",
    readTime: "4 min read",
    content: `Cognitive retention is heavily dependent on rest. Our studies indicate candidates who sleep less than 6 hours prior to an exam suffer a 15% reduction in recall capacity.

Key tips from our medical wing:
- **Sleep Schedule**: Align your sleep cycles to wake up 3 hours before your scheduled exam shift.
- **Hydration**: Sip water consistently. Dehydration causes mild brain fog and sluggish responses.
- **Nutrition**: Avoid heavy meals before the exam. Focus on light carbohydrates and proteins for sustained energy release.
- **Breathe**: If you encounter a block, take three deep belly breaths to reset cortisol levels and re-engage the prefrontal cortex.`
  }
];

export default function HomeView({ openAuth, exams }) {
  // Hero Slides state
  const [currentSlide, setCurrentSlide] = useState(0);
  const slides = [
    {
      title: "Shaping India's Administrative Future",
      subtitle: "The Apex Selection Board conducts merit-based recruitment drives for professional vacancies across national secretariats.",
      badge: "National Merit Drive",
      gradient: "linear-gradient(135deg, rgba(79,70,229,0.85) 0%, rgba(13,148,136,0.85) 100%)"
    },
    {
      title: "Technological Excellence in Evaluation",
      subtitle: "Empowered by high-security Computer-Based Assessments (CBA) ensuring 100% transparency, accuracy, and quick results.",
      badge: "CBA Enabled",
      gradient: "linear-gradient(135deg, rgba(15,23,42,0.9) 0%, rgba(79,70,229,0.85) 100%)"
    },
    {
      title: "Empowering National Youth & Careers",
      subtitle: "Access opportunities in diverse domains including defense, administration, technology, and engineering sciences.",
      badge: "Equal Opportunities",
      gradient: "linear-gradient(135deg, rgba(79,70,229,0.85) 0%, rgba(245,158,11,0.85) 100%)"
    }
  ];

  // Auto scroll slides
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % slides.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);

  // Active resource modal states
  const [activeCourse, setActiveCourse] = useState(null);
  const [activeVideo, setActiveVideo] = useState(null);
  const [activeArticle, setActiveArticle] = useState(null);

  // Video playback mockup
  const [isPlaying, setIsPlaying] = useState(false);
  const [videoProgress, setVideoProgress] = useState(24);

  // Stats
  const stats = [
    { id: 1, label: "Registered Candidates", count: "4.5M+", icon: <Users size={20} /> },
    { id: 2, label: "Vacancies Processed", count: "48,000+", icon: <Award size={20} /> },
    { id: 3, label: "Selection Centers", count: "320+", icon: <Shield size={20} /> },
    { id: 4, label: "Average Evaluation Cycle", count: "45 Days", icon: <Clock size={20} /> }
  ];

  return (
    <div className="container animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem' }}>
      
      {/* Hero Slide Section */}
      <section className="glass-panel" style={{ 
        position: 'relative', 
        height: '380px', 
        overflow: 'hidden', 
        borderRadius: 'var(--radius-lg)',
        border: '1px solid var(--border-color)'
      }}>
        {/* Active Slide Background */}
        <div style={{
          position: 'absolute',
          inset: 0,
          background: slides[currentSlide].gradient,
          transition: 'all 0.8s ease-in-out',
          zIndex: 1
        }} />

        {/* Dynamic mesh design overlay */}
        <div style={{
          position: 'absolute',
          inset: 0,
          background: 'radial-gradient(circle at 80% 20%, rgba(255,255,255,0.08) 0%, transparent 50%)',
          zIndex: 2
        }} />

        {/* Slide Content */}
        <div style={{
          position: 'absolute',
          inset: 0,
          padding: '3rem',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          color: '#ffffff',
          zIndex: 3,
          maxWidth: '750px'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
            <span className="badge" style={{ backgroundColor: 'rgba(255,255,255,0.2)', color: '#fff', border: '1px solid rgba(255,255,255,0.25)' }}>
              <Sparkles size={12} /> {slides[currentSlide].badge}
            </span>
          </div>
          <h1 style={{ 
            fontFamily: 'var(--font-heading)', 
            fontWeight: 800, 
            fontSize: '2.5rem', 
            marginBottom: '1rem',
            color: '#fff',
            textShadow: '0 2px 4px rgba(0,0,0,0.1)'
          }}>
            {slides[currentSlide].title}
          </h1>
          <p style={{ 
            fontSize: '1.05rem', 
            lineHeight: 1.6, 
            color: 'rgba(255,255,255,0.9)',
            marginBottom: '1.5rem'
          }}>
            {slides[currentSlide].subtitle}
          </p>
          <div style={{ display: 'flex', gap: '1rem' }}>
            <button className="btn btn-accent" onClick={() => openAuth('register')}>
              Create Profile <ArrowRight size={16} />
            </button>
            <button 
              className="btn" 
              style={{ backgroundColor: 'rgba(255,255,255,0.15)', color: '#fff', border: '1px solid rgba(255,255,255,0.2)' }}
              onClick={() => {
                const sec = document.getElementById('exams-section');
                sec?.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              Explore Vacancies
            </button>
          </div>
        </div>

        {/* Slider Navigation Arrows */}
        <button 
          onClick={prevSlide}
          style={{
            position: 'absolute',
            left: '1.5rem',
            top: '50%',
            transform: 'translateY(-50%)',
            zIndex: 4,
            backgroundColor: 'rgba(255,255,255,0.1)',
            border: '1px solid rgba(255,255,255,0.15)',
            color: '#fff',
            width: '44px',
            height: '44px',
            borderRadius: '50%',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            transition: 'background 0.2s'
          }}
          onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.2)'}
          onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.1)'}
        >
          <ChevronLeft size={24} />
        </button>
        <button 
          onClick={nextSlide}
          style={{
            position: 'absolute',
            right: '1.5rem',
            top: '50%',
            transform: 'translateY(-50%)',
            zIndex: 4,
            backgroundColor: 'rgba(255,255,255,0.1)',
            border: '1px solid rgba(255,255,255,0.15)',
            color: '#fff',
            width: '44px',
            height: '44px',
            borderRadius: '50%',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            transition: 'background 0.2s'
          }}
          onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.2)'}
          onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.1)'}
        >
          <ChevronRight size={24} />
        </button>

        {/* Slide Indicator Dots */}
        <div style={{
          position: 'absolute',
          bottom: '1.5rem',
          right: '3rem',
          zIndex: 4,
          display: 'flex',
          gap: '0.5rem'
        }}>
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrentSlide(i)}
              style={{
                width: i === currentSlide ? '24px' : '8px',
                height: '8px',
                borderRadius: '4px',
                border: 'none',
                backgroundColor: i === currentSlide ? '#fff' : 'rgba(255,255,255,0.4)',
                cursor: 'pointer',
                transition: 'all 0.3s'
              }}
            />
          ))}
        </div>
      </section>

      {/* Quick Stats Grid */}
      <section className="grid-cols-4" style={{ display: 'grid', gap: '1.5rem' }}>
        {stats.map((stat) => (
          <div key={stat.id} className="glass-panel" style={{ padding: '1.25rem 1.5rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <div style={{
              background: 'var(--primary-glow)',
              color: 'var(--primary)',
              padding: '0.75rem',
              borderRadius: '12px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              {stat.icon}
            </div>
            <div>
              <p style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--text-primary)', fontFamily: 'var(--font-heading)' }}>
                {stat.count}
              </p>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', fontWeight: 500 }}>
                {stat.label}
              </p>
            </div>
          </div>
        ))}
      </section>

      {/* Main Grid: Notice Board & Calendar/Quick Links */}
      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '2rem' }} className="home-grid">
        
        {/* Notice Board */}
        <section id="notices-section" className="glass-panel" style={{ padding: '1.75rem', display: 'block' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '1rem' }}>
            <h2 style={{ fontSize: '1.35rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <FileText style={{ color: 'var(--primary)' }} /> Notice Board
            </h2>
            <span style={{ fontSize: '0.85rem', color: 'var(--primary)', fontWeight: 600, cursor: 'pointer' }} onClick={() => alert("Loading historical notices...")}>
              Archive Board
            </span>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem', maxHeight: '420px', overflowY: 'auto', paddingRight: '0.5rem' }}>
            {MOCK_NOTICES.map((notice) => (
              <div 
                key={notice.id} 
                style={{ 
                  padding: '1rem', 
                  borderRadius: 'var(--radius-sm)', 
                  border: '1px solid var(--border-color)',
                  background: 'var(--bg-secondary)',
                  display: 'flex',
                  alignItems: 'flex-start',
                  justifyContent: 'space-between',
                  gap: '1.5rem',
                  transition: 'all 0.2s'
                }}
                className="notice-item"
              >
                <div style={{ display: 'flex', gap: '1rem' }}>
                  <div style={{
                    minWidth: '56px',
                    textAlign: 'center',
                    background: notice.isNew ? 'linear-gradient(135deg, var(--primary) 0%, var(--teal) 100%)' : 'var(--border-color)',
                    color: notice.isNew ? '#fff' : 'var(--text-secondary)',
                    padding: '0.5rem',
                    borderRadius: '8px',
                    fontSize: '0.75rem',
                    fontWeight: 600,
                    boxShadow: notice.isNew ? 'var(--shadow-sm)' : 'none'
                  }}>
                    {notice.date.split(',')[0]}
                  </div>
                  <div>
                    <h3 style={{ fontSize: '0.9rem', fontWeight: 600, lineHeight: 1.4, marginBottom: '0.25rem' }}>
                      {notice.title}
                    </h3>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                      <span>Size: {notice.size}</span>
                      {notice.isNew && <span className="badge badge-new">New</span>}
                    </div>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '0.5rem' }}>
                  <button 
                    className="btn-icon" 
                    style={{ width: '32px', height: '32px' }} 
                    onClick={() => alert("Opening document preview...")}
                    title="Preview Document"
                  >
                    <Eye size={14} />
                  </button>
                  <button 
                    className="btn-icon" 
                    style={{ width: '32px', height: '32px', color: 'var(--primary)' }} 
                    onClick={() => alert("Downloading document...")}
                    title="Download Document"
                  >
                    <Download size={14} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Sidebar: Quick Links & Calendar */}
        <aside style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          
          {/* Quick Actions Card Grid */}
          <div className="glass-panel" style={{ padding: '1.5rem' }}>
            <h2 style={{ fontSize: '1.15rem', marginBottom: '1.25rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Sparkles size={18} style={{ color: 'var(--accent)' }} /> Recruitment Links
            </h2>
            
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1rem' }}>
              <button 
                onClick={() => openAuth('register')} 
                className="quick-link-card"
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: '0.5rem',
                  padding: '1rem',
                  borderRadius: '12px',
                  background: 'var(--bg-secondary)',
                  border: '1px solid var(--border-color)',
                  color: 'var(--text-primary)',
                  fontWeight: 600,
                  fontSize: '0.85rem',
                  cursor: 'pointer',
                  transition: 'all 0.2s'
                }}
              >
                <span style={{ fontSize: '1.5rem' }}>📝</span>
                <span>Apply Portal</span>
              </button>

              <button 
                onClick={() => openAuth('login')}
                className="quick-link-card"
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: '0.5rem',
                  padding: '1rem',
                  borderRadius: '12px',
                  background: 'var(--bg-secondary)',
                  border: '1px solid var(--border-color)',
                  color: 'var(--text-primary)',
                  fontWeight: 600,
                  fontSize: '0.85rem',
                  cursor: 'pointer',
                  transition: 'all 0.2s'
                }}
              >
                <span style={{ fontSize: '1.5rem' }}>🎫</span>
                <span>Admit Cards</span>
              </button>

              <button 
                onClick={() => alert("Navigating to Answer Keys download archive...")}
                className="quick-link-card"
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: '0.5rem',
                  padding: '1rem',
                  borderRadius: '12px',
                  background: 'var(--bg-secondary)',
                  border: '1px solid var(--border-color)',
                  color: 'var(--text-primary)',
                  fontWeight: 600,
                  fontSize: '0.85rem',
                  cursor: 'pointer',
                  transition: 'all 0.2s'
                }}
              >
                <span style={{ fontSize: '1.5rem' }}>🔑</span>
                <span>Answer Keys</span>
              </button>

              <button 
                onClick={() => openAuth('login')}
                className="quick-link-card"
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: '0.5rem',
                  padding: '1rem',
                  borderRadius: '12px',
                  background: 'var(--bg-secondary)',
                  border: '1px solid var(--border-color)',
                  color: 'var(--text-primary)',
                  fontWeight: 600,
                  fontSize: '0.85rem',
                  cursor: 'pointer',
                  transition: 'all 0.2s'
                }}
              >
                <span style={{ fontSize: '1.5rem' }}>📊</span>
                <span>Exam Results</span>
              </button>
            </div>
          </div>

          {/* Mini ASC Calendar */}
          <div className="glass-panel" style={{ padding: '1.5rem' }}>
            <div style={{ display: 'flex', justifyContext: 'space-between', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
              <h2 style={{ fontSize: '1.15rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Calendar size={18} style={{ color: 'var(--primary)' }} /> ASC Schedule
              </h2>
              <span style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-muted)' }}>June 2026</span>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {MOCK_CALENDAR_EVENTS.map((event, idx) => (
                <div key={idx} style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
                  <div style={{
                    minWidth: '40px',
                    height: '40px',
                    borderRadius: '8px',
                    backgroundColor: 'var(--primary-glow)',
                    color: 'var(--primary)',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontWeight: 700,
                    fontSize: '0.8rem',
                    lineHeight: 1
                  }}>
                    <span>{event.date}</span>
                    <span style={{ fontSize: '0.55rem', fontWeight: 500, marginTop: '2px' }}>{event.month}</span>
                  </div>
                  <div style={{ overflow: 'hidden' }}>
                    <h4 style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-primary)', whiteSpace: 'nowrap', textOverflow: 'ellipsis', overflow: 'hidden' }}>
                      {event.title}
                    </h4>
                    <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>2026 Recr. Cycle</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </aside>
      </div>

      {/* Active Examinations Catalog Section */}
      <section id="exams-section" className="glass-panel animate-slide-up" style={{ padding: '2rem' }}>
        <div style={{ marginBottom: '1.5rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '1rem' }}>
          <h2 style={{ fontSize: '1.5rem', marginBottom: '0.25rem' }}>Live Vacancies & Recruitment Cycles</h2>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
            Review our active examinations and start your application process. Log in or create a candidate account to apply.
          </p>
        </div>

        <div className="grid-cols-3">
          {exams.map((exam) => (
            <div 
              key={exam.id} 
              className="glass-panel" 
              style={{ 
                padding: '1.5rem', 
                backgroundColor: 'var(--bg-secondary)',
                border: '1px solid var(--border-color)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                height: '240px'
              }}
            >
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.75rem' }}>
                  <span className={`badge ${exam.status === 'Active' ? 'badge-success' : 'badge-warning'}`}>
                    {exam.status}
                  </span>
                  <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>ID: {exam.id.toUpperCase()}</span>
                </div>
                <h3 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: '0.5rem', lineHeight: 1.3 }}>
                  {exam.title}
                </h3>
                <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.4, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                  {exam.subtitle}
                </p>
              </div>

              <div style={{ borderTop: '1px solid var(--border-color)', paddingTop: '0.75rem', marginTop: '0.75rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '0.75rem' }}>
                  <span>End: {exam.endDate}</span>
                  <span>Fee: {exam.fee.split(' ')[0]}</span>
                </div>
                <button 
                  className="btn btn-primary" 
                  style={{ width: '100%', padding: '0.5rem', justifyContent: 'center', fontSize: '0.8rem' }}
                  onClick={() => openAuth('login')}
                  disabled={exam.status !== 'Active'}
                >
                  {exam.status === 'Active' ? 'Register & Apply' : 'Upcoming Cycle'}
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* NEW SECTION: Candidate Resource & Prep Academy (Courses, Videos, Articles) */}
      <section className="glass-panel animate-slide-up" style={{ padding: '2rem' }}>
        <div style={{ marginBottom: '2rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '1rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.25rem' }}>
            <span className="badge" style={{ backgroundColor: 'var(--primary-glow)', color: 'var(--primary)' }}>Syllabus & Prep Academy</span>
          </div>
          <h2 style={{ fontSize: '1.5rem', marginBottom: '0.25rem' }}>Learning & Examination Preparation Hub</h2>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
            Access expert preparatory courses, video orientation lectures, and strategy articles curated by select selectors and academic advisory panels.
          </p>
        </div>

        {/* 1. Preparatory Courses Block */}
        <div style={{ marginBottom: '2.5rem' }}>
          <h3 style={{ fontSize: '1.15rem', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 700 }}>
            <BookOpen size={20} style={{ color: 'var(--primary)' }} /> Featured Preparatory Courses
          </h3>
          <div className="grid-cols-3">
            {MOCK_COURSES.map((course) => (
              <div 
                key={course.id} 
                className="glass-panel glass-panel-hover" 
                style={{ 
                  padding: '1.5rem', 
                  backgroundColor: 'var(--bg-secondary)', 
                  border: '1px solid var(--border-color)',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  cursor: 'pointer'
                }}
                onClick={() => setActiveCourse(course)}
              >
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
                    <span className="badge badge-info" style={{ fontSize: '0.65rem' }}>{course.tag}</span>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '2px', fontSize: '0.8rem', color: 'var(--accent)' }}>
                      <Star size={14} fill="currentColor" />
                      <span>{course.rating}</span>
                    </div>
                  </div>
                  <h4 style={{ fontSize: '0.95rem', fontWeight: 700, marginBottom: '0.5rem', lineHeight: 1.4 }}>{course.title}</h4>
                  <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', lineHeight: 1.4 }}>{course.subtitle}</p>
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '1.25rem', borderTop: '1px solid var(--border-color)', paddingTop: '0.75rem', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                  <span>📚 {course.lessons} Lectures</span>
                  <span>⏱️ {course.duration}</span>
                  <span style={{ color: 'var(--primary)', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '2px' }}>
                    View <ArrowRight size={12} />
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 2. Video Orientation Lectures Block */}
        <div style={{ marginBottom: '2.5rem' }}>
          <h3 style={{ fontSize: '1.15rem', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 700 }}>
            <Play size={20} style={{ color: 'var(--teal)' }} /> Official Video Guides & Orientation Lectures
          </h3>
          <div className="grid-cols-3">
            {MOCK_VIDEOS.map((video) => (
              <div 
                key={video.id}
                className="glass-panel"
                style={{ 
                  backgroundColor: 'var(--bg-secondary)', 
                  border: '1px solid var(--border-color)',
                  borderRadius: 'var(--radius-md)',
                  overflow: 'hidden',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  height: '280px'
                }}
              >
                {/* Mock Video Thumbnail */}
                <div 
                  style={{ 
                    height: '140px', 
                    background: 'linear-gradient(135deg, #1e1e38 0%, #0a0f1d 100%)', 
                    position: 'relative',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: 'pointer'
                  }}
                  onClick={() => { setActiveVideo(video); setIsPlaying(false); }}
                >
                  <div style={{
                    position: 'absolute',
                    inset: 0,
                    opacity: 0.15,
                    backgroundImage: 'radial-gradient(circle, #4f46e5 2px, transparent 2px)',
                    backgroundSize: '16px 16px'
                  }} />
                  <div style={{
                    width: '48px',
                    height: '48px',
                    borderRadius: '50%',
                    backgroundColor: 'rgba(255, 255, 255, 0.15)',
                    border: '1px solid rgba(255,255,255,0.25)',
                    backdropFilter: 'blur(4px)',
                    color: '#fff',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    boxShadow: 'var(--shadow-lg)',
                    transition: 'transform 0.2s'
                  }} className="play-button-hover">
                    <Play size={22} fill="#fff" style={{ marginLeft: '2px' }} />
                  </div>
                  <span style={{ 
                    position: 'absolute', 
                    bottom: '0.5rem', 
                    right: '0.5rem', 
                    fontSize: '0.7rem', 
                    backgroundColor: 'rgba(0,0,0,0.75)', 
                    color: '#fff', 
                    padding: '2px 6px', 
                    borderRadius: '4px',
                    fontWeight: 600
                  }}>
                    {video.duration}
                  </span>
                </div>

                {/* Video Info */}
                <div style={{ padding: '1rem', flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                  <div>
                    <h4 
                      style={{ fontSize: '0.85rem', fontWeight: 700, lineHeight: 1.3, cursor: 'pointer', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}
                      onClick={() => { setActiveVideo(video); setIsPlaying(false); }}
                    >
                      {video.title}
                    </h4>
                    <p style={{ fontSize: '0.7rem', color: 'var(--text-secondary)', marginTop: '0.25rem', whiteSpace: 'nowrap', textOverflow: 'ellipsis', overflow: 'hidden' }}>
                      {video.speaker}
                    </p>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.7rem', color: 'var(--text-muted)', borderTop: '1px solid var(--border-color)', paddingTop: '0.5rem', marginTop: '0.5rem' }}>
                    <span>👁️ {video.views}</span>
                    <span>ASC Video Desk</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 3. Strategy Articles Block */}
        <div>
          <h3 style={{ fontSize: '1.15rem', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 700 }}>
            <FileText size={20} style={{ color: 'var(--accent)' }} /> Prep Strategy Articles & Guidelines
          </h3>
          <div className="grid-cols-3">
            {MOCK_ARTICLES.map((article) => (
              <div 
                key={article.id}
                className="glass-panel glass-panel-hover"
                style={{ 
                  padding: '1.5rem', 
                  backgroundColor: 'var(--bg-secondary)', 
                  border: '1px solid var(--border-color)',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  cursor: 'pointer'
                }}
                onClick={() => setActiveArticle(article)}
              >
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.7rem', color: 'var(--text-muted)', marginBottom: '0.5rem' }}>
                    <span>{article.date}</span>
                    <span>⏱️ {article.readTime}</span>
                  </div>
                  <h4 style={{ fontSize: '0.9rem', fontWeight: 700, marginBottom: '0.75rem', lineHeight: 1.4 }}>
                    {article.title}
                  </h4>
                  <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', lineHeight: 1.4, display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                    {article.content}
                  </p>
                </div>

                <div style={{ borderTop: '1px solid var(--border-color)', paddingTop: '0.75rem', marginTop: '1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.7rem', color: 'var(--text-muted)' }}>
                  <span>By: {article.author.split(' ')[0]}...</span>
                  <span style={{ color: 'var(--primary)', fontWeight: 600 }}>Read Article</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* OVERLAY MODAL: Course Curriculum Reader */}
      {activeCourse && (
        <div style={{
          position: 'fixed', inset: 0, backgroundColor: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(8px)', WebkitBackdropFilter: 'blur(8px)',
          display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000, padding: '1rem'
        }} className="animate-fade-in">
          <div className="glass-panel animate-slide-up" style={{
            width: '100%', maxWidth: '500px', backgroundColor: 'var(--bg-card)', padding: '2rem', borderRadius: 'var(--radius-md)',
            boxShadow: 'var(--shadow-xl)', border: '1px solid var(--border-color)'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1.25rem' }}>
              <div>
                <span className="badge badge-info" style={{ fontSize: '0.65rem' }}>{activeCourse.tag}</span>
                <h3 style={{ fontSize: '1.2rem', fontWeight: 700, marginTop: '0.25rem' }}>{activeCourse.title}</h3>
              </div>
              <button className="btn-icon" onClick={() => setActiveCourse(null)} style={{ width: '32px', height: '32px' }}>
                <X size={16} />
              </button>
            </div>
            
            <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '1.5rem', lineHeight: 1.4 }}>{activeCourse.subtitle}</p>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginBottom: '2rem' }}>
              <h4 style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--primary)', display: 'flex', alignItems: 'center', gap: '4px' }}>
                <BookMarked size={14} /> Course Curriculum Breakdown
              </h4>
              {activeCourse.curriculum.map((module, i) => (
                <div key={i} style={{ padding: '0.75rem', backgroundColor: 'var(--bg-secondary)', border: '1px solid var(--border-color)', borderRadius: '6px', fontSize: '0.8rem', fontWeight: 500 }}>
                  {module}
                </div>
              ))}
            </div>

            <div style={{ display: 'flex', gap: '1rem', borderTop: '1px solid var(--border-color)', paddingTop: '1.25rem' }}>
              <button className="btn btn-secondary" style={{ flex: 1, justifyContent: 'center' }} onClick={() => setActiveCourse(null)}>Close Outline</button>
              <button className="btn btn-primary" style={{ flex: 2, justifyContent: 'center' }} onClick={() => { alert("Enrollment request received. Log in to track course progress."); setActiveCourse(null); }}>
                Enroll for Free
              </button>
            </div>
          </div>
        </div>
      )}

      {/* OVERLAY MODAL: Video Orientation Player */}
      {activeVideo && (
        <div style={{
          position: 'fixed', inset: 0, backgroundColor: 'rgba(0,0,0,0.8)', backdropFilter: 'blur(10px)', WebkitBackdropFilter: 'blur(10px)',
          display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000, padding: '1rem'
        }} className="animate-fade-in">
          <div className="glass-panel animate-slide-up" style={{
            width: '100%', maxWidth: '650px', backgroundColor: '#070a13', color: '#fff', borderRadius: 'var(--radius-md)',
            boxShadow: 'var(--shadow-xl)', border: '1px solid #1e293b', overflow: 'hidden'
          }}>
            {/* Mock Player Screen */}
            <div style={{ 
              height: '320px', 
              background: 'linear-gradient(135deg, #0f0f1b 0%, #030307 100%)', 
              position: 'relative',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              alignItems: 'center'
            }}>
              {/* Grid backdrop */}
              <div style={{ position: 'absolute', inset: 0, opacity: 0.05, backgroundImage: 'radial-gradient(circle, #fff 1px, transparent 1px)', backgroundSize: '20px 20px' }} />
              
              {/* Custom Animated Waveform (Simulating video motion) */}
              <div style={{ display: 'flex', gap: '6px', alignItems: 'center', zIndex: 1, opacity: isPlaying ? 0.7 : 0.2, height: '40px' }}>
                <div style={{ width: '4px', height: isPlaying ? '35px' : '8px', backgroundColor: 'var(--primary)', animation: isPlaying ? 'wave 1s ease infinite alternate' : 'none', borderRadius: '2px' }}></div>
                <div style={{ width: '4px', height: isPlaying ? '20px' : '8px', backgroundColor: 'var(--teal)', animation: isPlaying ? 'wave 0.8s ease infinite alternate-reverse' : 'none', borderRadius: '2px' }}></div>
                <div style={{ width: '4px', height: isPlaying ? '40px' : '8px', backgroundColor: 'var(--accent)', animation: isPlaying ? 'wave 1.2s ease infinite alternate 0.2s' : 'none', borderRadius: '2px' }}></div>
                <div style={{ width: '4px', height: isPlaying ? '25px' : '8px', backgroundColor: 'var(--primary)', animation: isPlaying ? 'wave 0.9s ease infinite alternate-reverse 0.1s' : 'none', borderRadius: '2px' }}></div>
              </div>

              {/* Central controls overlay */}
              <button 
                onClick={() => setIsPlaying(!isPlaying)}
                style={{
                  zIndex: 2,
                  width: '64px',
                  height: '64px',
                  borderRadius: '50%',
                  backgroundColor: 'rgba(255,255,255,0.1)',
                  border: '2px solid rgba(255,255,255,0.3)',
                  color: '#fff',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                  backdropFilter: 'blur(8px)',
                  boxShadow: '0 0 20px 0 rgba(0,0,0,0.5)',
                  marginTop: '1rem'
                }}
              >
                {isPlaying ? (
                  <span style={{ fontSize: '1.25rem', fontWeight: 800 }}>||</span>
                ) : (
                  <Play size={26} fill="#fff" style={{ marginLeft: '4px' }} />
                )}
              </button>

              <span style={{ position: 'absolute', bottom: '1rem', left: '1rem', fontSize: '0.75rem', backgroundColor: 'rgba(0,0,0,0.6)', padding: '2px 8px', borderRadius: '4px', color: '#cbd5e1' }}>
                {isPlaying ? "Streaming live orientation data..." : "Orientation Lecture Paused"}
              </span>

              {/* Progress track */}
              <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: '4px', backgroundColor: 'rgba(255,255,255,0.2)' }}>
                <div style={{ height: '100%', backgroundColor: 'var(--primary)', width: `${videoProgress}%`, transition: 'width 0.1s' }}></div>
              </div>
            </div>

            {/* Video Meta Info */}
            <div style={{ padding: '1.5rem', backgroundColor: '#090d16' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '1rem', marginBottom: '0.75rem' }}>
                <div>
                  <h3 style={{ fontSize: '1.05rem', fontWeight: 700, color: '#fff' }}>{activeVideo.title}</h3>
                  <p style={{ fontSize: '0.75rem', color: '#94a3b8', marginTop: '0.25rem' }}>Presenter: <strong>{activeVideo.speaker}</strong></p>
                </div>
                <button className="btn-icon" onClick={() => { setActiveVideo(null); setIsPlaying(false); }} style={{ width: '32px', height: '32px', backgroundColor: '#1e293b', color: '#fff', border: 'none' }}>
                  <X size={16} />
                </button>
              </div>
              <p style={{ fontSize: '0.75rem', color: '#cbd5e1', lineHeight: 1.5, marginBottom: '1.25rem' }}>{activeVideo.desc}</p>
              
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid #1e293b', paddingTop: '1rem', fontSize: '0.75rem', color: '#64748b' }}>
                <span>Duration: {activeVideo.duration} | Views: {activeVideo.views}</span>
                <span style={{ color: 'var(--teal)', fontWeight: 600 }}>ASC Video Portal</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* OVERLAY MODAL: Article Strategy Reader */}
      {activeArticle && (
        <div style={{
          position: 'fixed', inset: 0, backgroundColor: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(8px)', WebkitBackdropFilter: 'blur(8px)',
          display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000, padding: '1rem'
        }} className="animate-fade-in">
          <div className="glass-panel animate-slide-up" style={{
            width: '100%', maxWidth: '600px', backgroundColor: 'var(--bg-card)', padding: '2.25rem', borderRadius: 'var(--radius-md)',
            boxShadow: 'var(--shadow-xl)', border: '1px solid var(--border-color)', maxHeight: '85vh', overflowY: 'auto'
          }}>
            {/* Article Header */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1.5rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '1rem' }}>
              <div>
                <span className="badge badge-warning" style={{ marginBottom: '0.5rem', fontSize: '0.65rem' }}>Strategy & Guidance</span>
                <h3 style={{ fontSize: '1.2rem', fontWeight: 800, lineHeight: 1.4 }}>{activeArticle.title}</h3>
                <div style={{ display: 'flex', gap: '0.75rem', fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.5rem', flexWrap: 'wrap' }}>
                  <span>Desk: {activeArticle.author}</span>
                  <span>•</span>
                  <span>{activeArticle.date}</span>
                  <span>•</span>
                  <span>⏱️ {activeArticle.readTime}</span>
                </div>
              </div>
              <button className="btn-icon" onClick={() => setActiveArticle(null)} style={{ width: '32px', height: '32px' }}>
                <X size={16} />
              </button>
            </div>

            {/* Article Content */}
            <div style={{ fontSize: '0.85rem', color: 'var(--text-primary)', lineHeight: 1.7, whiteSpace: 'pre-wrap', marginBottom: '2rem' }}>
              {activeArticle.content}
            </div>

            {/* Actions */}
            <div style={{ borderTop: '1px solid var(--border-color)', paddingTop: '1.25rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div style={{ display: 'flex', gap: '0.5rem' }}>
                <button className="btn-icon" style={{ width: '32px', height: '32px' }} onClick={() => window.print()} title="Print Article">
                  <Printer size={14} />
                </button>
                <button className="btn-icon" style={{ width: '32px', height: '32px' }} onClick={() => { navigator.clipboard.writeText(window.location.href); alert("Article link copied to clipboard!"); }} title="Share Article">
                  <Share2 size={14} />
                </button>
              </div>
              <button className="btn btn-secondary" style={{ padding: '0.45rem 1.25rem', fontSize: '0.8rem' }} onClick={() => setActiveArticle(null)}>
                Finished Reading
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Styled JSX for Responsive Layouts & Animations */}
      <style>{`
        @media (max-width: 991px) {
          .home-grid {
            grid-template-columns: 1fr !important;
          }
        }
        @media (max-width: 640px) {
          .grid-cols-4 {
            grid-template-columns: repeat(2, 1fr) !important;
          }
        }
        @media (max-width: 480px) {
          .grid-cols-4 {
            grid-template-columns: 1fr !important;
          }
        }
        .quick-link-card:hover {
          transform: translateY(-3px);
          background-color: var(--border-color) !important;
          box-shadow: var(--shadow-sm);
        }
        .notice-item:hover {
          border-color: var(--primary) !important;
        }
        .play-button-hover:hover {
          transform: scale(1.1);
          background-color: rgba(255, 255, 255, 0.25) !important;
        }
        @keyframes wave {
          0% { height: 8px; }
          100% { height: 35px; }
        }
      `}</style>

    </div>
  );
}
