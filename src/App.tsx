import React, { useState, useEffect } from 'react';
import LoginScreen from './components/LoginScreen';
import Dashboard from './components/Dashboard';
import { User } from './types';

export default function App() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  // Persistence check so user doesn't lose credentials when correcting or compiling
  useEffect(() => {
    try {
      const savedUser = localStorage.getItem('handstand_athlete_session');
      if (savedUser) {
        setUser(JSON.parse(savedUser));
      }
    } catch (e) {
      console.warn("Could not load local session.", e);
    } finally {
      setLoading(false);
    }
  }, []);

  const handleLoginSuccess = (loggedInUser: User) => {
    setUser(loggedInUser);
    try {
      localStorage.setItem('handstand_athlete_session', JSON.stringify(loggedInUser));
    } catch (e) {
      console.error("Could not write local session.", e);
    }
  };

  const handleLogout = () => {
    setUser(null);
    try {
      localStorage.removeItem('handstand_athlete_session');
    } catch (e) {
      console.error("Could not remove local session.", e);
    }
  };

  if (loading) {
    return (
      <div className="w-full min-h-screen bg-[#131313] text-[#e4e2e0] flex flex-col items-center justify-center font-mono text-xs">
        <div className="animate-pulse flex flex-col items-center gap-2">
          <span className="text-[10px] tracking-widest text-[#98e200]">CALIBRATING PHYSICAL MATRIX...</span>
          <div className="w-16 h-0.5 bg-zinc-800 relative overflow-hidden mt-1">
            <div className="absolute top-0 left-0 h-full w-1/2 bg-white animate-dash" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#131313]">
      {!user ? (
        <LoginScreen onLoginSuccess={handleLoginSuccess} />
      ) : (
        <Dashboard user={user} onLogout={handleLogout} />
      )}
    </div>
  );
}

