import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import HomeView from './components/HomeView';
import DashboardView from './components/DashboardView';
import AuthModal from './components/AuthModal';
import ApplicationModal from './components/ApplicationModal';

// Mock Candidate Data (Inspired by the dashboard details in screenshot)
const INITIAL_MOCK_USER = {
  regId: "ASC-2026-904812",
  name: "Haripad Patar",
  fatherName: "Ravi Patar",
  motherName: "Banti Patar",
  email: "haripad.patar@example.com",
  phone: "+91 94350 12345",
  address: "House No. 42, Ward No. 3, Near Town Library, Nagaon, Assam, PIN: 782001",
  avatarSeed: "HP"
};

// Initial Live Exams data
const INITIAL_EXAMS = [
  {
    id: "agle-2026",
    title: "Apex Graduate Level Examination, 2026",
    subtitle: "Combined Officer Trainee and Executive Cadre Recruitment 2026",
    startDate: "2026-06-10",
    endDate: "2026-07-10",
    feeDate: "2026-07-12",
    fee: "₹100 (Women/SC/ST exempted)",
    status: "Active"
  },
  {
    id: "jeoe-2026",
    title: "Junior Engineering Officer Examination, 2026",
    subtitle: "Technical Cadre Recruitment (Civil, Electrical, Mechanical & IT)",
    startDate: "2026-06-15",
    endDate: "2026-07-15",
    feeDate: "2026-07-17",
    fee: "₹100 (Women/SC/ST exempted)",
    status: "Active"
  },
  {
    id: "sacc-2026",
    title: "Senior Secretariat Specialist Competency Assessment, 2026",
    subtitle: "Departmental Competitive Recruitment for Administrative Officers",
    startDate: "2026-06-05",
    endDate: "2026-07-05",
    feeDate: "2026-07-07",
    fee: "₹200",
    status: "Active"
  },
  {
    id: "csas-2026",
    title: "Cyber Security Analyst Special Recruitment, 2026",
    subtitle: "Fast-track Induction for Information Security and Data Operations",
    startDate: "2026-06-20",
    endDate: "2026-07-20",
    feeDate: "2026-07-22",
    fee: "₹150",
    status: "Upcoming"
  }
];

export default function App() {
  // Dark Mode State
  const [isDarkMode, setIsDarkMode] = useState(() => {
    const saved = localStorage.getItem('theme');
    return saved === 'dark' || (!saved && window.matchMedia('(prefers-color-scheme: dark)').matches);
  });

  // Navigation State
  const [currentView, setCurrentView] = useState('home'); // 'home' | 'dashboard'
  
  // User Session State
  const [user, setUser] = useState(null); // null when guest, INITIAL_MOCK_USER when logged in
  
  // Modals
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [authTab, setAuthTab] = useState('login'); // 'login' | 'register'
  const [activeApplyExam, setActiveApplyExam] = useState(null); // exam object when application modal open, else null

  // User Applications Tracker
  const [myApplications, setMyApplications] = useState([
    {
      id: "sacc-2026",
      title: "Senior Secretariat Specialist Competency Assessment, 2026",
      appliedDate: "2026-06-08",
      status: "Review", // 'Submitted' | 'Review' | 'Approved' | 'Exam Scheduled'
      rollNo: "ASC-88204-92"
    }
  ]);

  // Apply Dark Mode Class
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark-mode');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark-mode');
      localStorage.setItem('theme', 'light');
    }
  }, [isDarkMode]);

  // Handle Auth transitions
  const handleLogin = (email, password) => {
    // Check mock login
    setUser(INITIAL_MOCK_USER);
    setIsAuthOpen(false);
    setCurrentView('dashboard');
  };

  const handleRegister = (regData) => {
    // Mock Registration
    const newUser = {
      ...INITIAL_MOCK_USER,
      ...regData,
      regId: `ASC-2026-${Math.floor(100000 + Math.random() * 900000)}`,
      avatarSeed: regData.name ? regData.name.split(' ').map(n => n[0]).join('').toUpperCase() : "US"
    };
    setUser(newUser);
    setIsAuthOpen(false);
    setCurrentView('dashboard');
  };

  const handleLogout = () => {
    setUser(null);
    setCurrentView('home');
  };

  const openAuth = (tab = 'login') => {
    setAuthTab(tab);
    setIsAuthOpen(true);
  };

  // Submit dynamic application
  const handleApplySubmit = (formData) => {
    const newApp = {
      id: activeApplyExam.id,
      title: activeApplyExam.title,
      appliedDate: new Date().toISOString().split('T')[0],
      status: "Submitted",
      rollNo: `ASC-${Math.floor(10000 + Math.random() * 90000)}-${Math.floor(10 + Math.random() * 90)}`
    };
    setMyApplications([newApp, ...myApplications]);
    setActiveApplyExam(null);
  };

  return (
    <div className="bg-gradient-mesh min-h-screen flex flex-col justify-between">
      {/* Top Banner & Alert Banner */}
      <div style={{ backgroundColor: 'var(--primary)', color: '#white', padding: '0.35rem 1rem', fontSize: '0.75rem', fontWeight: 500, textAlign: 'center', color: '#fff', letterSpacing: '0.05em' }}>
        📢 IMPORTANT SECURITY NOTICE: Protect your credentials. ASC never requests payments via SMS, social links, or phone calls.
      </div>

      <Header 
        currentView={currentView}
        setCurrentView={setCurrentView}
        user={user}
        openAuth={openAuth}
        handleLogout={handleLogout}
        isDarkMode={isDarkMode}
        setIsDarkMode={setIsDarkMode}
      />

      <main style={{ flex: 1, padding: '2rem 0' }}>
        {currentView === 'home' ? (
          <HomeView 
            openAuth={openAuth}
            exams={INITIAL_EXAMS}
          />
        ) : (
          <DashboardView 
            user={user}
            setUser={setUser}
            exams={INITIAL_EXAMS}
            myApplications={myApplications}
            onApply={(exam) => setActiveApplyExam(exam)}
          />
        )}
      </main>

      <Footer />

      {/* Auth Modal Overlay */}
      {isAuthOpen && (
        <AuthModal 
          tab={authTab}
          setTab={setAuthTab}
          onClose={() => setIsAuthOpen(false)}
          onLogin={handleLogin}
          onRegister={handleRegister}
        />
      )}

      {/* Application Form Modal */}
      {activeApplyExam && (
        <ApplicationModal 
          exam={activeApplyExam}
          user={user}
          onClose={() => setActiveApplyExam(null)}
          onSubmit={handleApplySubmit}
        />
      )}
    </div>
  );
}
