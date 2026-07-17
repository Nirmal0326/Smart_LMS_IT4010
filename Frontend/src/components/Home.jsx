import React, { useState, useEffect } from 'react';
import { 
  Brain, Shield, Award, LineChart, Bell, GraduationCap, ChevronRight, 
  HelpCircle, Users, Check, LogOut, ArrowRight, Zap, Info, Play, 
  FileText, Star 
} from 'lucide-react';
import './Home.css';

export default function Home({ user, onLogout, setView }) {
  // --- COUNTER ANIMATIONS STATE ---
  const [accuracy, setAccuracy] = useState(0);
  const [studentsCount, setStudentsCount] = useState(0);
  const [coursesCount, setCoursesCount] = useState(0);
  const [lecturersCount, setLecturersCount] = useState(0);

  // --- INTERACTIVE DEMO SLIDER STATE ---
  const [attendance, setAttendance] = useState(85);
  const [quiz, setQuiz] = useState(78);
  const [assignment, setAssignment] = useState(90);
  const [loginFrequency, setLoginFrequency] = useState(18);
  const [engagement, setEngagement] = useState(65);

  // Trigger counters on mount
  useEffect(() => {
    const duration = 1500; // 1.5s animation
    const steps = 60;
    const intervalTime = duration / steps;
    let step = 0;

    const timer = setInterval(() => {
      step++;
      const progress = step / steps;
      
      setAccuracy(Math.min(parseFloat((progress * 94.2).toFixed(1)), 94.2));
      setStudentsCount(Math.min(Math.floor(progress * 12450), 12450));
      setCoursesCount(Math.min(Math.floor(progress * 350), 350));
      setLecturersCount(Math.min(Math.floor(progress * 80), 80));

      if (step >= steps) {
        clearInterval(timer);
      }
    }, intervalTime);

    return () => clearInterval(timer);
  }, []);

  // --- AI PREDICTION & XAI CALCULATION ---
  const attendanceComp = 100 - attendance;
  const quizComp = 100 - quiz;
  const assignmentComp = 100 - assignment;
  const loginComp = 100 - (loginFrequency / 30 * 100);
  const engagementComp = 100 - engagement;

  // Normalized risk score: range [0 - 100]
  const riskScore = Math.round(
    (attendanceComp * 0.35) + 
    (quizComp * 0.25) + 
    (assignmentComp * 0.20) + 
    (loginComp * 0.10) + 
    (engagementComp * 0.10)
  );

  let riskLevel = 'Low';
  let riskClass = 'home-risk-low';
  if (riskScore >= 60) {
    riskLevel = 'High';
    riskClass = 'home-risk-high';
  } else if (riskScore >= 30) {
    riskLevel = 'Medium';
    riskClass = 'home-risk-med';
  }

  // Calculate XAI Influences: Positive (reducing risk) vs Negative (increasing risk)
  // Baselines for 'neutral' risk contribution
  const xaiFactors = [
    {
      name: 'Attendance',
      value: attendance,
      influence: Math.round((attendance - 75) * 0.35 * 2.5), // scaled for display
      label: attendance >= 75 ? 'Mitigating Risk' : 'Escalating Risk',
      isPositive: attendance >= 75
    },
    {
      name: 'Quiz Performance',
      value: quiz,
      influence: Math.round((quiz - 65) * 0.25 * 3.5),
      label: quiz >= 65 ? 'Mitigating Risk' : 'Escalating Risk',
      isPositive: quiz >= 65
    },
    {
      name: 'Assignment Submissions',
      value: assignment,
      influence: Math.round((assignment - 75) * 0.20 * 4.0),
      label: assignment >= 75 ? 'Mitigating Risk' : 'Escalating Risk',
      isPositive: assignment >= 75
    },
    {
      name: 'Login Frequency',
      value: loginFrequency,
      influence: Math.round((loginFrequency - 12) * 0.10 * 15.0),
      label: loginFrequency >= 12 ? 'Mitigating Risk' : 'Escalating Risk',
      isPositive: loginFrequency >= 12
    },
    {
      name: 'Engagement Time',
      value: engagement,
      influence: Math.round((engagement - 50) * 0.10 * 3.5),
      label: engagement >= 50 ? 'Mitigating Risk' : 'Escalating Risk',
      isPositive: engagement >= 50
    }
  ];

  // Dynamic Recommendations compile
  const recommendations = [];
  if (attendance < 75) {
    recommendations.push({
      title: 'Class Attendance Catch-Up Video Playlist',
      desc: 'Mandatory revision video segments covering Lecture 1-6 core concepts.',
      icon: '📹',
      type: 'Video'
    });
  }
  if (quiz < 65) {
    recommendations.push({
      title: 'Academic Support: Foundation Lecture Notes',
      desc: 'Summary notes for Database Management & Machine Learning.',
      icon: '📚',
      type: 'Lecture Notes'
    });
    recommendations.push({
      title: 'Practice Quiz: Core Revision Materials',
      desc: 'Short, interactive testing package with instant feedback and explanations.',
      icon: '📝',
      type: 'Practice Quiz'
    });
  }
  if (assignment < 75) {
    recommendations.push({
      title: 'Past Examination Papers & Submission Guideline',
      desc: 'Download model answers from past exams to assist with assignment formats.',
      icon: '📂',
      type: 'Past Exams'
    });
  }
  if (loginFrequency < 12) {
    recommendations.push({
      title: 'Student Study Planner Guide',
      desc: 'A checklist outlining daily recommended LMS tasks to maintain consistency.',
      icon: '🗓️',
      type: 'Guides'
    });
  }
  if (engagement < 50 && recommendations.length < 3) {
    recommendations.push({
      title: 'Interactive Tutorial Exercise Modules',
      desc: 'Gamified coding challenges to boost overall platform involvement.',
      icon: '💻',
      type: 'Exercises'
    });
  }
  
  // Default recommendations if student profile is already exemplary
  if (recommendations.length === 0) {
    recommendations.push({
      title: 'Advanced Seminar on Explainable AI (XAI)',
      desc: 'Exploration of SHAP, LIME and integrated gradients in academic modeling.',
      icon: '🧠',
      type: 'Honors Seminar'
    });
    recommendations.push({
      title: 'Deep Learning Competitive Sandbox',
      desc: 'Practical programming tests for advanced reinforcement learning models.',
      icon: '🏆',
      type: 'Coding Contest'
    });
  }

  // Helper for scroll navigation
  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="home-body home-animate-fade-in">
      
      {/* --- STICKY NAVIGATION BAR --- */}
      <header className="home-header">
        <div className="home-navbar">
          <a onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="home-logo">
            <span className="home-logo-icon">🎓</span>
            <span>Smart LMS</span>
          </a>

          <nav>
            <ul className="home-nav-menu">
              <li><a onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="home-nav-link">Home</a></li>
              <li><a onClick={() => scrollToSection('features')} className="home-nav-link">Features</a></li>
              <li><a onClick={() => scrollToSection('how-it-works')} className="home-nav-link">How It Works</a></li>
              <li><a onClick={() => scrollToSection('benefits')} className="home-nav-link">Benefits</a></li>
              <li><a onClick={() => scrollToSection('interactive-demo')} className="home-nav-link">AI Demo</a></li>
              <li><a onClick={() => scrollToSection('contact')} className="home-nav-link">Contact</a></li>
            </ul>
          </nav>

          <div className="home-auth-nav">
            {user ? (
              <div className="home-user-profile">
                <div 
                  onClick={() => setView('dashboard')} 
                  className="home-user-profile-clickable"
                  title="View Student Profile"
                >
                  <span className="home-avatar-badge">
                    {user.profilepic === 'avatar1' ? '👨‍🎓' :
                     user.profilepic === 'avatar2' ? '👩‍🎓' :
                     user.profilepic === 'avatar3' ? '🧑‍💻' :
                     user.profilepic === 'avatar4' ? '👩‍💻' :
                     user.profilepic === 'avatar5' ? '🤖' : '🦊'}
                  </span>
                  <span className="home-user-name">{user.username}</span>
                </div>
                <button onClick={onLogout} className="home-btn home-btn-secondary home-btn-sm" title="Log Out">
                  <LogOut size={14} />
                </button>
              </div>
            ) : (
              <>
                <button onClick={() => setView('login')} className="home-btn home-btn-secondary home-btn-sm">
                  Log In
                </button>
                <button onClick={() => setView('register')} className="home-btn home-btn-primary home-btn-sm">
                  Register
                </button>
              </>
            )}
          </div>
        </div>
      </header>

      {/* --- HERO SECTION --- */}
      <section className="home-section">
        <div className="home-hero-container">
          <div className="home-hero-content">
            <span className="home-hero-badge">Next-Generation EdTech</span>
            <h1 className="home-hero-title">
              AI-Powered Learning Management for <span>Smarter Academic Success</span>
            </h1>
            <p className="home-hero-desc">
              Leverage Machine Learning and Explainable AI (XAI) to proactively identify academic risk factors, understand student engagement trends, and receive highly tailored learning recommendations.
            </p>
            <div className="home-hero-actions">
              <button 
                onClick={() => user ? setView('dashboard') : setView('register')} 
                className="home-btn home-btn-primary home-btn-lg"
              >
                Get Started
              </button>
              <button onClick={() => scrollToSection('interactive-demo')} className="home-btn home-btn-secondary home-btn-lg">
                <Play size={16} fill="currentColor" /> Watch Demo
              </button>
            </div>
          </div>

          <div className="home-hero-illustration home-animate-float">
            {/* Custom SVG Illustration representing education analytics and ML nodes */}
            <svg viewBox="0 0 500 500" className="home-hero-svg">
              <defs>
                <linearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#1e40af" stopOpacity="0.8" />
                  <stop offset="100%" stopColor="#0ea5e9" stopOpacity="0.9" />
                </linearGradient>
                <linearGradient id="grad2" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.2" />
                  <stop offset="100%" stopColor="#ffffff" stopOpacity="0.1" />
                </linearGradient>
              </defs>
              {/* Background Shapes */}
              <circle cx="250" cy="250" r="180" fill="url(--home-accent-light)" opacity="0.4" />
              <rect x="100" y="100" width="300" height="300" rx="30" fill="url(#grad2)" stroke="#e2e8f0" strokeWidth="2" />
              
              {/* Central Monitor/Data Dashboard representation */}
              <rect x="150" y="160" width="200" height="130" rx="10" fill="#ffffff" stroke="#cbd5e1" strokeWidth="3" />
              <rect x="160" y="170" width="180" height="80" rx="6" fill="#f8fafc" />
              <line x1="250" y1="290" x2="250" y2="330" stroke="#cbd5e1" strokeWidth="6" />
              <line x1="200" y1="330" x2="300" y2="330" stroke="#cbd5e1" strokeWidth="6" />
              
              {/* Dashboard Chart lines inside representation */}
              <path d="M 170 230 L 200 200 L 230 220 L 270 185 L 300 210 L 330 190" fill="none" stroke="#0ea5e9" strokeWidth="3" />
              <circle cx="270" cy="185" r="5" fill="#1e40af" />
              <circle cx="330" cy="190" r="5" fill="#10b981" />
              
              {/* Neural Net connection nodes overlay */}
              <g stroke="#3b82f6" strokeWidth="1.5" opacity="0.7">
                <line x1="90" y1="250" x2="150" y2="200" />
                <line x1="90" y1="250" x2="170" y2="310" />
                <line x1="410" y1="250" x2="350" y2="200" />
                <line x1="410" y1="250" x2="330" y2="310" />
                <line x1="250" y1="80" x2="250" y2="160" />
              </g>

              {/* Node circles */}
              <circle cx="90" cy="250" r="20" fill="url(#grad1)" />
              <circle cx="410" cy="250" r="20" fill="url(#grad1)" />
              <circle cx="250" cy="80" r="25" fill="#1e40af" />
              
              {/* Icons on nodes */}
              <text x="250" y="88" fill="#ffffff" fontSize="24" textAnchor="middle" fontFamily="sans-serif">🧠</text>
              <text x="90" y="258" fill="#ffffff" fontSize="18" textAnchor="middle" fontFamily="sans-serif">⚙️</text>
              <text x="410" y="258" fill="#ffffff" fontSize="18" textAnchor="middle" fontFamily="sans-serif">📈</text>
              
              {/* Educational Elements */}
              <text x="130" y="380" fontSize="38" textAnchor="middle">🎓</text>
              <text x="370" y="380" fontSize="38" textAnchor="middle">✏️</text>
            </svg>
          </div>
        </div>
      </section>

      {/* --- ANALYTICS PREVIEW SECTION --- */}
      <section className="home-section home-analytics-bg" style={{ minWidth: '100%' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <div className="home-section-header">
            <span className="home-section-subtitle">Real-Time Insights</span>
            <h2 className="home-section-title">System Analytics Preview</h2>
            <p className="home-section-desc">
              Smart LMS continuously evaluates learning dynamics across the student body. Here is an overview of current predictive aggregates.
            </p>
          </div>

          <div className="home-analytics-grid">
            {/* Card 1 */}
            <div className="home-analytics-card">
              <div className="home-analytics-card-header">
                <span className="home-analytics-card-title">Monitored Students</span>
                <span className="home-analytics-icon"><Users size={20} /></span>
              </div>
              <div className="home-analytics-val">12,450</div>
              <div className="home-analytics-lbl">Active profiles tracked this semester</div>
              <div className="home-analytics-chart-placeholder">
                <div className="home-analytics-bar active-blue" style={{ height: '35%' }}></div>
                <div className="home-analytics-bar active-blue" style={{ height: '55%' }}></div>
                <div className="home-analytics-bar active-blue" style={{ height: '45%' }}></div>
                <div className="home-analytics-bar active-blue" style={{ height: '70%' }}></div>
                <div className="home-analytics-bar active-blue" style={{ height: '85%' }}></div>
                <div className="home-analytics-bar active-blue" style={{ height: '95%' }}></div>
              </div>
            </div>

            {/* Card 2 */}
            <div className="home-analytics-card">
              <div className="home-analytics-card-header">
                <span className="home-analytics-card-title">Risk Distributions</span>
                <span className="home-analytics-icon"><Brain size={20} /></span>
              </div>
              <div className="home-analytics-val">2.8%</div>
              <div className="home-analytics-lbl">High-Risk students (Requiring Intervention)</div>
              
              <div className="home-analytics-distribution">
                <div className="home-distribution-item">
                  <span className="home-distribution-label">
                    <span className="home-dot home-dot-low"></span> Low Risk
                  </span>
                  <span className="home-distribution-val">82.5%</span>
                </div>
                <div className="home-distribution-item">
                  <span className="home-distribution-label">
                    <span className="home-dot home-dot-med"></span> Medium Risk
                  </span>
                  <span className="home-distribution-val">14.7%</span>
                </div>
                <div className="home-distribution-item">
                  <span className="home-distribution-label">
                    <span className="home-dot home-dot-high"></span> High Risk
                  </span>
                  <span className="home-distribution-val">2.8%</span>
                </div>
              </div>
            </div>

            {/* Card 3 */}
            <div className="home-analytics-card">
              <div className="home-analytics-card-header">
                <span className="home-analytics-card-title">Prediction Accuracy</span>
                <span className="home-analytics-icon"><LineChart size={20} /></span>
              </div>
              <div className="home-analytics-val">94.2%</div>
              <div className="home-analytics-lbl">Validated model classification precision</div>
              <div className="home-analytics-chart-placeholder">
                <div className="home-analytics-bar active-sky" style={{ height: '80%' }}></div>
                <div className="home-analytics-bar active-sky" style={{ height: '84%' }}></div>
                <div className="home-analytics-bar active-sky" style={{ height: '86%' }}></div>
                <div className="home-analytics-bar active-sky" style={{ height: '91%' }}></div>
                <div className="home-analytics-bar active-sky" style={{ height: '93%' }}></div>
                <div className="home-analytics-bar active-sky" style={{ height: '94.2%' }}></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- CORE FEATURES GRID --- */}
      <section className="home-section" id="features">
        <div className="home-section-header">
          <span className="home-section-subtitle">Platform Core</span>
          <h2 className="home-section-title">Intelligent LMS Core Features</h2>
          <p className="home-section-desc">
            Discover how the integration of advanced artificial intelligence transforms standard course administration into a responsive educational journey.
          </p>
        </div>

        <div className="home-features-grid">
          {/* Feature 1 */}
          <div className="home-feature-card">
            <div className="home-feature-icon-box">🤖</div>
            <h3 className="home-feature-title">Student Risk Prediction</h3>
            <p className="home-feature-desc">
              Utilizes Machine Learning algorithms to identify students who may require additional academic support before assessments occur.
            </p>
          </div>

          {/* Feature 2 */}
          <div className="home-feature-card">
            <div className="home-feature-icon-box">🧠</div>
            <h3 className="home-feature-title">Explainable AI (XAI)</h3>
            <p className="home-feature-desc">
              Clearly isolates underlying factors causing risk tags (e.g. attendance dips, low quiz averages) using robust interpretability frameworks.
            </p>
          </div>

          {/* Feature 3 */}
          <div className="home-feature-card">
            <div className="home-feature-icon-box">🎯</div>
            <h3 className="home-feature-title">Personalized Recommendations</h3>
            <p className="home-feature-desc">
              Provides dynamic study materials including notes, videos, past exam papers, and quiz modules tailored to resolve specific student weaknesses.
            </p>
          </div>

          {/* Feature 4 */}
          <div className="home-feature-card">
            <div className="home-feature-icon-box">📈</div>
            <h3 className="home-feature-title">Learning Analytics</h3>
            <p className="home-feature-desc">
              Synthesizes assessment data, login trends, and assignment feedback into actionable graphs for comprehensive tracking.
            </p>
          </div>

          {/* Feature 5 */}
          <div className="home-feature-card">
            <div className="home-feature-icon-box">🔔</div>
            <h3 className="home-feature-title">Smart Notifications</h3>
            <p className="home-feature-desc">
              Triggers localized prompts alerting learners about performance variances, pending deadlines, or recommended content suggestions.
            </p>
          </div>

          {/* Feature 6 */}
          <div className="home-feature-card">
            <div className="home-feature-icon-box">👨‍🏫</div>
            <h3 className="home-feature-title">Lecturer Dashboard</h3>
            <p className="home-feature-desc">
              Equips instructors with high-level dashboards detailing class trends, risk cohorts, and direct avenues to dispatch interventions.
            </p>
          </div>
        </div>
      </section>

      {/* --- HOW IT WORKS TIMELINE --- */}
      <section className="home-section home-how-bg" id="how-it-works" style={{ minWidth: '100%' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <div className="home-section-header">
            <span className="home-section-subtitle">Process Flow</span>
            <h2 className="home-section-title">The Intelligent System Workflow</h2>
            <p className="home-section-desc">
              A comprehensive view of how student LMS interaction is structured to yield academic clarity and recommendation actions.
            </p>
          </div>

          <div className="home-timeline-container">
            <div className="home-timeline-line"></div>
            
            {/* Step 1 */}
            <div className="home-timeline-step">
              <span className="home-timeline-number">1</span>
              <div className="home-timeline-info">
                <h4 className="home-timeline-title">Data Collection</h4>
                <p className="home-timeline-desc">Logs student attendance, quiz results, assignments, and click streams.</p>
              </div>
            </div>

            {/* Step 2 */}
            <div className="home-timeline-step">
              <span className="home-timeline-number">2</span>
              <div className="home-timeline-info">
                <h4 className="home-timeline-title">Data Preprocessing</h4>
                <p className="home-timeline-desc">Cleans and scales data for machine learning model ingestion.</p>
              </div>
            </div>

            {/* Step 3 */}
            <div className="home-timeline-step">
              <span className="home-timeline-number">3</span>
              <div className="home-timeline-info">
                <h4 className="home-timeline-title">ML Analysis</h4>
                <p className="home-timeline-desc">Applies optimized models to evaluate performance vectors.</p>
              </div>
            </div>

            {/* Step 4 */}
            <div className="home-timeline-step">
              <span className="home-timeline-number">4</span>
              <div className="home-timeline-info">
                <h4 className="home-timeline-title">Risk Classification</h4>
                <p className="home-timeline-desc">Divides student profile risk tiers into Low, Medium, and High classes.</p>
              </div>
            </div>

            {/* Step 5 */}
            <div className="home-timeline-step">
              <span className="home-timeline-number">5</span>
              <div className="home-timeline-info">
                <h4 className="home-timeline-title">XAI Interpretation</h4>
                <p className="home-timeline-desc">Exposes specific key parameters triggering high-risk predictions.</p>
              </div>
            </div>

            {/* Step 6 */}
            <div className="home-timeline-step">
              <span className="home-timeline-number">6</span>
              <div className="home-timeline-info">
                <h4 className="home-timeline-title">Personalized Recommendations</h4>
                <p className="home-timeline-desc">Delivers targeted notes, video files, and review exams.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- BENEFITS SECTION --- */}
      <section className="home-section" id="benefits">
        <div className="home-section-header">
          <span className="home-section-subtitle">System Benefits</span>
          <h2 className="home-section-title">Value for Students & Lecturers</h2>
          <p className="home-section-desc">
            Tailored feature designs built to resolve core challenges for both sides of the modern educational landscape.
          </p>
        </div>

        <div className="home-benefits-container">
          {/* Student Benefits */}
          <div className="home-benefits-box">
            <div className="home-benefits-header">
              <span className="home-benefits-badge">🎓</span>
              <h3 className="home-benefits-box-title">For Students</h3>
            </div>
            <div className="home-benefits-list">
              <div className="home-benefits-item">
                <span className="home-benefits-check"><Check size={14} /></span>
                <div className="home-benefits-text">
                  <h4 className="home-benefits-item-title">Early Warnings</h4>
                  <p className="home-benefits-item-desc">Be notified of risk tendencies before they impact final examination results.</p>
                </div>
              </div>
              <div className="home-benefits-item">
                <span className="home-benefits-check"><Check size={14} /></span>
                <div className="home-benefits-text">
                  <h4 className="home-benefits-item-title">Targeted Resources</h4>
                  <p className="home-benefits-item-desc">Receive notes and exam guides customized to cover quiz topic weaknesses.</p>
                </div>
              </div>
              <div className="home-benefits-item">
                <span className="home-benefits-check"><Check size={14} /></span>
                <div className="home-benefits-text">
                  <h4 className="home-benefits-item-title">Continuous Progress Tracking</h4>
                  <p className="home-benefits-item-desc">Monitor your scores, login metrics, and syllabus progress in real-time.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Lecturer Benefits */}
          <div className="home-benefits-box">
            <div className="home-benefits-header">
              <span className="home-benefits-badge">👨‍🏫</span>
              <h3 className="home-benefits-box-title">For Lecturers</h3>
            </div>
            <div className="home-benefits-list">
              <div className="home-benefits-item">
                <span className="home-benefits-check"><Check size={14} /></span>
                <div className="home-benefits-text">
                  <h4 className="home-benefits-item-title">Cohort Monitoring</h4>
                  <p className="home-benefits-item-desc">Access centralized displays detailing class performance and overall engagement.</p>
                </div>
              </div>
              <div className="home-benefits-item">
                <span className="home-benefits-check"><Check size={14} /></span>
                <div className="home-benefits-text">
                  <h4 className="home-benefits-item-title">Early Interventions</h4>
                  <p className="home-benefits-item-desc">Quickly spot struggling learners to apply direct personal guidance early.</p>
                </div>
              </div>
              <div className="home-benefits-item">
                <span className="home-benefits-check"><Check size={14} /></span>
                <div className="home-benefits-text">
                  <h4 className="home-benefits-item-title">Data-Driven Reports</h4>
                  <p className="home-benefits-item-desc">Export comprehensive engagement records and prediction metrics for academic audits.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- INTERACTIVE AI DEMO --- */}
      <section className="home-section home-demo-bg" id="interactive-demo" style={{ minWidth: '100%' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }} className="home-demo-wrapper">
          <div className="home-section-header" style={{ marginBottom: '20px' }}>
            <span className="home-section-subtitle">Live Demonstration</span>
            <h2 className="home-section-title">Interactive AI Prediction Simulator</h2>
            <p className="home-section-desc">
              Adjust the student profile sliders to simulate real-time ML risk predictions, Explainable AI factor weights, and customized recovery recommendation generation.
            </p>
          </div>

          <div className="home-demo-grid">
            
            {/* Sliders Input Panel */}
            <div className="home-demo-sliders">
              {/* Slider 1 */}
              <div className="home-slider-group">
                <div className="home-slider-header">
                  <span className="home-slider-label">🗓️ Attendance Rate</span>
                  <span className="home-slider-val">{attendance}%</span>
                </div>
                <input 
                  type="range" min="0" max="100" value={attendance} 
                  onChange={(e) => setAttendance(parseInt(e.target.value))} 
                  className="home-slider-input"
                  style={{ backgroundSize: `${attendance}% 100%` }}
                />
              </div>

              {/* Slider 2 */}
              <div className="home-slider-group">
                <div className="home-slider-header">
                  <span className="home-slider-label">📝 Quiz Score Average</span>
                  <span className="home-slider-val">{quiz}%</span>
                </div>
                <input 
                  type="range" min="0" max="100" value={quiz} 
                  onChange={(e) => setQuiz(parseInt(e.target.value))} 
                  className="home-slider-input"
                  style={{ backgroundSize: `${quiz}% 100%` }}
                />
              </div>

              {/* Slider 3 */}
              <div className="home-slider-group">
                <div className="home-slider-header">
                  <span className="home-slider-label">📂 Assignment Completion</span>
                  <span className="home-slider-val">{assignment}%</span>
                </div>
                <input 
                  type="range" min="0" max="100" value={assignment} 
                  onChange={(e) => setAssignment(parseInt(e.target.value))} 
                  className="home-slider-input"
                  style={{ backgroundSize: `${assignment}% 100%` }}
                />
              </div>

              {/* Slider 4 */}
              <div className="home-slider-group">
                <div className="home-slider-header">
                  <span className="home-slider-label">🔑 Monthly Logins</span>
                  <span className="home-slider-val">{loginFrequency} logins</span>
                </div>
                <input 
                  type="range" min="0" max="30" value={loginFrequency} 
                  onChange={(e) => setLoginFrequency(parseInt(e.target.value))} 
                  className="home-slider-input"
                  style={{ backgroundSize: `${(loginFrequency/30)*100}% 100%` }}
                />
              </div>

              {/* Slider 5 */}
              <div className="home-slider-group">
                <div className="home-slider-header">
                  <span className="home-slider-label">⏱️ Engagement Time</span>
                  <span className="home-slider-val">{engagement} hours</span>
                </div>
                <input 
                  type="range" min="0" max="100" value={engagement} 
                  onChange={(e) => setEngagement(parseInt(e.target.value))} 
                  className="home-slider-input"
                  style={{ backgroundSize: `${engagement}% 100%` }}
                />
              </div>
            </div>

            {/* AI Results Output Panel */}
            <div className="home-demo-output">
              
              {/* Prediction Banner */}
              <div className="home-demo-prediction-banner">
                <div className="home-demo-pred-title">
                  <span className="home-demo-pred-label">Predicted Risk Level</span>
                  <span className="home-demo-pred-val">Score: {riskScore} / 100</span>
                </div>
                <span className={`home-risk-badge ${riskClass}`}>
                  <Brain size={16} /> {riskLevel} Risk
                </span>
              </div>

              {/* Explainable AI (XAI) */}
              <div className="home-xai-panel">
                <h4><Zap size={18} className="home-primary" /> Explainable AI (XAI) Factors</h4>
                <div className="home-xai-factor-list">
                  {xaiFactors.map((factor, index) => {
                    // Normalize influence score to percentage for width representation
                    const influenceAbs = Math.abs(factor.influence);
                    const widthPercent = Math.min(influenceAbs * 2, 100); 

                    return (
                      <div className="home-xai-factor-item" key={index}>
                        <div className="home-xai-factor-meta">
                          <span className="home-xai-factor-name">{factor.name}</span>
                          <span className="home-xai-factor-influence" style={{ color: factor.isPositive ? '#10b981' : '#ef4444' }}>
                            {factor.isPositive ? '+' : '-'}{influenceAbs}% ({factor.label})
                          </span>
                        </div>
                        <div className="home-xai-bar-bg">
                          <div 
                            className={`home-xai-bar-fill ${factor.isPositive ? 'home-xai-positive' : 'home-xai-negative'}`}
                            style={{ width: `${widthPercent}%` }}
                          ></div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Recommendations Panel */}
              <div className="home-rec-panel">
                <h4><Award size={18} className="home-primary" /> Recommended Learning Resources</h4>
                <div className="home-rec-grid">
                  {recommendations.map((rec, index) => (
                    <div className="home-rec-card" key={index}>
                      <span className="home-rec-icon-box">{rec.icon}</span>
                      <div className="home-rec-details">
                        <span className="home-rec-card-title">{rec.title}</span>
                        <span className="home-rec-card-desc">{rec.desc} ({rec.type})</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* --- STATISTICS COUNTER ROW --- */}
      <section className="home-section">
        <div className="home-stats-row">
          <div className="home-stat-counter-card">
            <div className="home-stat-number">{accuracy}%</div>
            <h4 className="home-stat-label">Model Accuracy</h4>
          </div>
          <div className="home-stat-counter-card">
            <div className="home-stat-number">{studentsCount.toLocaleString()}+</div>
            <h4 className="home-stat-label">Students Monitored</h4>
          </div>
          <div className="home-stat-counter-card">
            <div className="home-stat-number">{coursesCount}+</div>
            <h4 className="home-stat-label">Active Courses</h4>
          </div>
          <div className="home-stat-counter-card">
            <div className="home-stat-number">{lecturersCount}+</div>
            <h4 className="home-stat-label">Active Lecturers</h4>
          </div>
        </div>
      </section>

      {/* --- TESTIMONIALS SECTION --- */}
      <section className="home-section home-testimonials-bg" style={{ minWidth: '100%' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <div className="home-section-header">
            <span className="home-section-subtitle">User Testimonials</span>
            <h2 className="home-section-title">What Our Users Say</h2>
            <p className="home-section-desc">
              Discover how the prediction models and resource alerts have driven learning success and assisted lecture tracking.
            </p>
          </div>

          <div className="home-testimonials-grid">
            {/* Testimonial 1 */}
            <div className="home-testimonial-card">
              <div className="home-testimonial-rating">
                <Star size={16} fill="currentColor" />
                <Star size={16} fill="currentColor" />
                <Star size={16} fill="currentColor" />
                <Star size={16} fill="currentColor" />
                <Star size={16} fill="currentColor" />
              </div>
              <p className="home-testimonial-quote">
                "The customized review recommendations helped me prepare for my Database Normalization quiz. The early reminder on attendance also kept me on schedule."
              </p>
              <div className="home-testimonial-author">
                <span className="home-testimonial-avatar">🧑‍🎓</span>
                <div className="home-testimonial-info">
                  <span className="home-testimonial-name">Alex Rivera</span>
                  <span className="home-testimonial-role">Computer Science Undergraduate</span>
                </div>
              </div>
            </div>

            {/* Testimonial 2 */}
            <div className="home-testimonial-card">
              <div className="home-testimonial-rating">
                <Star size={16} fill="currentColor" />
                <Star size={16} fill="currentColor" />
                <Star size={16} fill="currentColor" />
                <Star size={16} fill="currentColor" />
                <Star size={16} fill="currentColor" />
              </div>
              <p className="home-testimonial-quote">
                "With the Explainable AI panel, I can clearly identify why a student is flagged as high-risk and implement targeted guidance before their grades drop."
              </p>
              <div className="home-testimonial-author">
                <span className="home-testimonial-avatar">👨‍🏫</span>
                <div className="home-testimonial-info">
                  <span className="home-testimonial-name">Dr. Marcus Vance</span>
                  <span className="home-testimonial-role">Senior Lecturer, AI & Data Systems</span>
                </div>
              </div>
            </div>

            {/* Testimonial 3 */}
            <div className="home-testimonial-card">
              <div className="home-testimonial-rating">
                <Star size={16} fill="currentColor" />
                <Star size={16} fill="currentColor" />
                <Star size={16} fill="currentColor" />
                <Star size={16} fill="currentColor" />
                <Star size={16} fill="currentColor" />
              </div>
              <p className="home-testimonial-quote">
                "An excellent research contribution. Integrating prediction parameters and explainability metrics makes academic monitoring transparent for both sides."
              </p>
              <div className="home-testimonial-author">
                <span className="home-testimonial-avatar">👩‍🎓</span>
                <div className="home-testimonial-info">
                  <span className="home-testimonial-name">Sophia Zhang</span>
                  <span className="home-testimonial-role">Postgraduate Researcher</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- TECHNOLOGIES USED --- */}
      <section className="home-section">
        <div className="home-section-header">
          <span className="home-section-subtitle">System Architecture</span>
          <h2 className="home-section-title">Technologies & Research Foundation</h2>
          <p className="home-section-desc">
            Smart LMS is built upon a secure, scalable technical foundation combining modern frameworks with data science dependencies.
          </p>
        </div>

        <div className="home-tech-grid">
          <div className="home-tech-item">
            <span className="home-tech-icon">⚛️</span>
            <span className="home-tech-name">React</span>
          </div>
          <div className="home-tech-item">
            <span className="home-tech-icon">🟢</span>
            <span className="home-tech-name">Node.js</span>
          </div>
          <div className="home-tech-item">
            <span className="home-tech-icon">🐍</span>
            <span className="home-tech-name">Python</span>
          </div>
          <div className="home-tech-item">
            <span className="home-tech-icon">🐬</span>
            <span className="home-tech-name">MySQL</span>
          </div>
          <div className="home-tech-item">
            <span className="home-tech-icon">🔥</span>
            <span className="home-tech-name">TensorFlow</span>
          </div>
          <div className="home-tech-item">
            <span className="home-tech-icon">⚙️</span>
            <span className="home-tech-name">Scikit-learn</span>
          </div>
          <div className="home-tech-item">
            <span className="home-tech-icon">🤖</span>
            <span className="home-tech-name">Machine Learning</span>
          </div>
          <div className="home-tech-item">
            <span className="home-tech-icon">🧠</span>
            <span className="home-tech-name">Explainable AI</span>
          </div>
        </div>
      </section>

      {/* --- CONTACT & FOOTER --- */}
      <footer className="home-footer" id="contact">
        <div className="home-footer-grid">
          
          <div className="home-footer-brand">
            <a onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="home-footer-logo">
              🎓 Smart LMS
            </a>
            <p className="home-footer-desc">
              Redefining learning systems through data analytics, machine learning classifiers, and explanatory intervention alerts.
            </p>
          </div>

          <div className="home-footer-col">
            <span className="home-footer-col-title">Product</span>
            <ul className="home-footer-links">
              <li className="home-footer-link-item"><a onClick={() => scrollToSection('features')} className="home-footer-link">Features</a></li>
              <li className="home-footer-link-item"><a onClick={() => scrollToSection('how-it-works')} className="home-footer-link">How It Works</a></li>
              <li className="home-footer-link-item"><a onClick={() => scrollToSection('interactive-demo')} className="home-footer-link">AI Prediction Demo</a></li>
            </ul>
          </div>

          <div className="home-footer-col">
            <span className="home-footer-col-title">Documentation</span>
            <ul className="home-footer-links">
              <li className="home-footer-link-item"><a href="#doc" className="home-footer-link">System Manuals</a></li>
              <li className="home-footer-link-item"><a href="#api" className="home-footer-link">API Specification</a></li>
              <li className="home-footer-link-item"><a href="#research" className="home-footer-link">Research Papers</a></li>
            </ul>
          </div>

          <div className="home-footer-col">
            <span className="home-footer-col-title">Legal & Security</span>
            <ul className="home-footer-links">
              <li className="home-footer-link-item"><a href="#privacy" className="home-footer-link">Privacy Policy</a></li>
              <li className="home-footer-link-item"><a href="#terms" className="home-footer-link">Terms of Service</a></li>
              <li className="home-footer-link-item"><a href="#security" className="home-footer-link">Security Policies</a></li>
            </ul>
          </div>

        </div>

        <div className="home-footer-bottom">
          <span>&copy; {new Date().getFullYear()} Smart LMS Research Project. All rights reserved.</span>
          <div className="home-footer-socials">
            <a href="https://github.com" target="_blank" rel="noreferrer" className="home-social-icon" title="GitHub Repository" style={{ display: 'inline-flex', alignItems: 'center' }}>
              <svg stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" height="18" width="18" xmlns="http://www.w3.org/2000/svg"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"></path><path d="M9 18c-4.51 2-5-2-7-2"></path></svg>
            </a>
          </div>
        </div>
      </footer>

    </div>
  );
}
