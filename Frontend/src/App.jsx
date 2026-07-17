import React, { useState, useEffect } from 'react';
import Home from './components/Home';
import Login from './components/Login';
import Register from './components/Register';
import Dashboard from './components/Dashboard';
import './App.css';

function App() {
  const [user, setUser] = useState(null);
  const [view, setView] = useState('home'); // 'home' | 'login' | 'register' | 'dashboard'
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const checkAuth = async () => {
      const token = localStorage.getItem('token');
      if (!token) {
        setLoading(false);
        return;
      }

      try {
        const response = await fetch('/api/auth/me', {
          method: 'GET',
          headers: {
            'Authorization': `Bearer ${token}`
          }
        });

        if (response.ok) {
          const userData = await response.json();
          setUser(userData);
          setView('home'); // Stay on home page on successful token validation
        } else {
          // Token invalid/expired
          localStorage.removeItem('token');
        }
      } catch (err) {
        console.error('Failed to verify token on load', err);
      } finally {
        setView('home');
        setLoading(false);
      }
    };

    checkAuth();
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('token');
    setUser(null);
    setView('home');
  };

  if (loading) {
    return (
      <div className="app-loading-screen animate-fade-in">
        <div className="spinner large"></div>
        <p>Loading Smart LMS...</p>
      </div>
    );
  }

  return (
    <div className="app-main-wrapper">
      <main className="app-content-area">
        {view === 'home' ? (
          <Home 
            user={user} 
            onLogout={handleLogout} 
            setView={setView} 
          />
        ) : view === 'dashboard' && user ? (
          <Dashboard 
            user={user} 
            onLogout={handleLogout}
            onProfileUpdate={(updatedUser) => {
              setUser(updatedUser);
            }}
            onGoHome={() => setView('home')}
          />
        ) : view === 'login' ? (
          <Login 
            onLoginSuccess={(userData) => {
              setUser(userData);
              setView('home'); // navigate to homepage after login
            }} 
            onSwitchToRegister={() => setView('register')} 
          />
        ) : (
          <Register 
            onRegisterSuccess={() => setView('login')} 
            onSwitchToLogin={() => setView('login')} 
          />
        )}
      </main>
    </div>
  );
}

export default App;


