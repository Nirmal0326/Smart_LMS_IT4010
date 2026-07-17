import React, { useState } from 'react';
import { 
  LogOut, User, Mail, BookOpen, Calendar, Shield, Award, Clock,
  CheckSquare, GraduationCap, ChevronRight, Edit3, Check, RefreshCw
} from 'lucide-react';

const AVATAR_PRESETS = {
  avatar1: { emoji: '👨‍🎓', label: 'Male Student', bg: '#e0f2fe', color: '#0284c7' },
  avatar2: { emoji: '👩‍🎓', label: 'Female Student', bg: '#fce7f3', color: '#db2777' },
  avatar3: { emoji: '🧑‍💻', label: 'Tech Learner', bg: '#e0e7ff', color: '#4f46e5' },
  avatar4: { emoji: '👩‍💻', label: 'Female Developer', bg: '#f5f5f4', color: '#44403c' },
  avatar5: { emoji: '🤖', label: 'AI Helper', bg: '#dcfce7', color: '#16a34a' },
  avatar6: { emoji: '🦊', label: 'Clever Fox', bg: '#ffedd5', color: '#ea580c' }
};

export default function Dashboard({ user, onLogout, onProfileUpdate, onGoHome }) {
  const [activeTab, setActiveTab] = useState('courses');
  const [profile, setProfile] = useState(user);
  const [isEditing, setIsEditing] = useState(false);
  const [editForm, setEditForm] = useState({
    username: user.username,
    Accyear: user.Accyear,
    dob: user.dob ? new Date(user.dob).toISOString().split('T')[0] : '',
    profilepic: user.profilepic || 'avatar1'
  });
  const [updateLoading, setUpdateLoading] = useState(false);
  const [updateMsg, setUpdateMsg] = useState({ type: '', text: '' });

  // Mock courses database
  const [courses, setCourses] = useState([
    { id: 1, title: 'Full-Stack Web Development', instructor: 'Dr. Sarah Connor', progress: 78, category: 'Web Dev', image: '💻' },
    { id: 2, title: 'Database Systems & MySQL', instructor: 'Prof. Alan Turing', progress: 45, category: 'Databases', image: '🗄️' },
    { id: 3, title: 'Introduction to Deep Learning', instructor: 'Dr. Yann LeCun', progress: 92, category: 'AI & ML', image: '🧠' },
    { id: 4, title: 'UI/UX Design Fundamentals', instructor: 'Jessica Cooper', progress: 15, category: 'Design', image: '🎨' }
  ]);

  // Mock calendar schedule
  const schedule = [
    { id: 1, event: 'DBMS Assignment 3 Submission', time: 'Tomorrow, 11:59 PM', type: 'deadline' },
    { id: 2, event: 'Web Dev Live QA session', time: 'July 18, 4:00 PM', type: 'session' },
    { id: 3, event: 'Deep Learning Quiz 4', time: 'July 20, 2:00 PM', type: 'quiz' }
  ];

  const handleEditChange = (e) => {
    setEditForm({
      ...editForm,
      [e.target.name]: e.target.value
    });
  };

  const handleSelectAvatar = (avatarKey) => {
    setEditForm({
      ...editForm,
      profilepic: avatarKey
    });
  };

  const handleUpdateProfile = async (e) => {
    e.preventDefault();
    setUpdateLoading(true);
    setUpdateMsg({ type: '', text: '' });

    try {
      const response = await fetch('/api/auth/profile', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        },
        body: JSON.stringify(editForm)
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Failed to update profile');
      }

      setProfile(data.user);
      onProfileUpdate(data.user);
      setIsEditing(false);
      setUpdateMsg({ type: 'success', text: 'Profile updated successfully!' });
      setTimeout(() => setUpdateMsg({ type: '', text: '' }), 3000);
    } catch (err) {
      setUpdateMsg({ type: 'error', text: err.message });
    } finally {
      setUpdateLoading(false);
    }
  };

  const handleStudyCourse = (id) => {
    setCourses(courses.map(course => {
      if (course.id === id) {
        const nextProgress = Math.min(course.progress + 5, 100);
        return { ...course, progress: nextProgress };
      }
      return course;
    }));
  };

  const avatarInfo = AVATAR_PRESETS[profile.profilepic] || AVATAR_PRESETS.avatar1;

  // Format Date for display
  const formatDate = (dateStr) => {
    if (!dateStr) return 'Not Provided';
    const d = new Date(dateStr);
    return d.toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' });
  };

  return (
    <div className="dashboard-container animate-fade-in">
      {/* Header */}
      <header className="dash-header">
        <div className="dash-brand" onClick={onGoHome} style={{ cursor: 'pointer' }}>
          <span className="logo-icon">🎓</span>
          <h1>Smart LMS</h1>
        </div>
        <div className="user-nav">
          <div className="user-badge" style={{ backgroundColor: avatarInfo.bg, color: avatarInfo.color }}>
            <span className="avatar-emoji">{avatarInfo.emoji}</span>
          </div>
          <span className="user-welcome">Hi, {profile.username}</span>
          <button className="btn-logout" onClick={onLogout} title="Log Out">
            <LogOut size={18} />
            <span>Logout</span>
          </button>
        </div>
      </header>

      {/* Main Grid */}
      <div className="dash-grid">
        {/* Sidebar: Profile Details */}
        <aside className="dash-sidebar">
          <div className="sidebar-card profile-card">
            <div className="profile-hero" style={{ backgroundColor: avatarInfo.bg }}>
              <span className="profile-large-emoji">{avatarInfo.emoji}</span>
            </div>
            
            {updateMsg.text && (
              <div className={`auth-alert mini ${updateMsg.type}`}>
                <span>{updateMsg.text}</span>
              </div>
            )}

            {!isEditing ? (
              <div className="profile-info">
                <h3>{profile.username}</h3>
                <span className="student-role">ID: #{profile.idusers}</span>
                
                <div className="info-list">
                  <div className="info-item">
                    <Mail size={16} />
                    <div>
                      <span className="info-label">Email Address</span>
                      <span className="info-value">{profile.email}</span>
                    </div>
                  </div>
                  <div className="info-item">
                    <BookOpen size={16} />
                    <div>
                      <span className="info-label">Academic Year</span>
                      <span className="info-value">{profile.Accyear}</span>
                    </div>
                  </div>
                  <div className="info-item">
                    <Calendar size={16} />
                    <div>
                      <span className="info-label">Date of Birth</span>
                      <span className="info-value">{formatDate(profile.dob)}</span>
                    </div>
                  </div>
                </div>

                <button className="btn-secondary" onClick={() => setIsEditing(true)}>
                  <Edit3 size={14} /> Edit Profile
                </button>
              </div>
            ) : (
              <form onSubmit={handleUpdateProfile} className="profile-edit-form">
                <div className="form-group mini">
                  <label>Select Avatar</label>
                  <div className="avatar-picker">
                    {Object.entries(AVATAR_PRESETS).map(([key, item]) => (
                      <button
                        key={key}
                        type="button"
                        className={`avatar-choice ${editForm.profilepic === key ? 'active' : ''}`}
                        style={{ backgroundColor: item.bg }}
                        onClick={() => handleSelectAvatar(key)}
                        title={item.label}
                      >
                        {item.emoji}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="form-group mini">
                  <label htmlFor="username">Username</label>
                  <input
                    type="text"
                    id="username"
                    name="username"
                    value={editForm.username}
                    onChange={handleEditChange}
                    required
                  />
                </div>

                <div className="form-group mini">
                  <label htmlFor="Accyear">Academic Year</label>
                  <input
                    type="text"
                    id="Accyear"
                    name="Accyear"
                    value={editForm.Accyear}
                    onChange={handleEditChange}
                    required
                  />
                </div>

                <div className="form-group mini">
                  <label htmlFor="dob">Date of Birth</label>
                  <input
                    type="date"
                    id="dob"
                    name="dob"
                    value={editForm.dob}
                    onChange={handleEditChange}
                  />
                </div>

                <div className="button-group mini">
                  <button type="submit" className="btn-primary mini" disabled={updateLoading}>
                    {updateLoading ? <RefreshCw size={14} className="spin" /> : <><Check size={14} /> Save</>}
                  </button>
                  <button type="button" className="btn-secondary mini" onClick={() => {
                    setEditForm({
                      username: profile.username,
                      Accyear: profile.Accyear,
                      dob: profile.dob ? new Date(profile.dob).toISOString().split('T')[0] : '',
                      profilepic: profile.profilepic || 'avatar1'
                    });
                    setIsEditing(false);
                  }}>
                    Cancel
                  </button>
                </div>
              </form>
            )}
          </div>

          {/* Quick Schedule */}
          <div className="sidebar-card schedule-card">
            <h4>Upcoming Events</h4>
            <div className="schedule-list">
              {schedule.map(item => (
                <div key={item.id} className="schedule-item">
                  <div className={`schedule-bullet ${item.type}`}></div>
                  <div className="schedule-content">
                    <span className="event-title">{item.event}</span>
                    <span className="event-time">{item.time}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </aside>

        {/* Content Panel */}
        <main className="dash-main">
          {/* Welcome Banner */}
          <section className="welcome-banner">
            <div className="banner-text">
              <h2>Master Your Career in Tech</h2>
              <p>Keep up the great work! You've spent 24.5 hours studying this week.</p>
            </div>
            <span className="banner-illustration">🚀</span>
          </section>

          {/* Stats Bar */}
          <section className="stats-row">
            <div className="stat-card">
              <div className="stat-icon-wrapper active"><BookOpen size={20} /></div>
              <div className="stat-data">
                <span className="stat-val">{courses.length}</span>
                <span className="stat-lbl">Active Courses</span>
              </div>
            </div>
            <div className="stat-card">
              <div className="stat-icon-wrapper comp"><Award size={20} /></div>
              <div className="stat-data">
                <span className="stat-val">12</span>
                <span className="stat-lbl">Achievements</span>
              </div>
            </div>
            <div className="stat-card">
              <div className="stat-icon-wrapper hrs"><Clock size={20} /></div>
              <div className="stat-data">
                <span className="stat-val">42h</span>
                <span className="stat-lbl">Hours Learned</span>
              </div>
            </div>
            <div className="stat-card">
              <div className="stat-icon-wrapper gr"><GraduationCap size={20} /></div>
              <div className="stat-data">
                <span className="stat-val">A-</span>
                <span className="stat-lbl">Average Grade</span>
              </div>
            </div>
          </section>

          {/* Course View Tabs */}
          <div className="tab-menu">
            <button 
              className={`tab-btn ${activeTab === 'courses' ? 'active' : ''}`}
              onClick={() => setActiveTab('courses')}
            >
              My Courses
            </button>
            <button 
              className={`tab-btn ${activeTab === 'library' ? 'active' : ''}`}
              onClick={() => setActiveTab('library')}
            >
              Course Library
            </button>
          </div>

          {activeTab === 'courses' ? (
            <div className="courses-grid">
              {courses.map(course => (
                <div key={course.id} className="course-card">
                  <div className="course-card-top">
                    <span className="course-emoji">{course.image}</span>
                    <span className="course-cat">{course.category}</span>
                  </div>
                  <h3>{course.title}</h3>
                  <span className="course-instructor">{course.instructor}</span>
                  
                  <div className="progress-section">
                    <div className="progress-meta">
                      <span>Progress</span>
                      <span>{course.progress}%</span>
                    </div>
                    <div className="progress-track">
                      <div className="progress-fill" style={{ width: `${course.progress}%` }}></div>
                    </div>
                  </div>

                  <button className="btn-course-action" onClick={() => handleStudyCourse(course.id)} disabled={course.progress >= 100}>
                    {course.progress >= 100 ? 'Completed' : 'Study Lesson'} <ChevronRight size={16} />
                  </button>
                </div>
              ))}
            </div>
          ) : (
            <div className="library-info">
              <GraduationCap size={48} className="library-empty-icon" />
              <h3>Course Catalog Coming Soon</h3>
              <p>Your academic department is finalizing the course selection for the upcoming semester. Please check back later!</p>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
