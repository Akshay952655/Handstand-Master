import React, { useState } from 'react';
import { Handshake } from 'lucide-react';
import { User } from '../types';

interface LoginScreenProps {
  onLoginSuccess: (user: User) => void;
}

export default function LoginScreen({ onLoginSuccess }: LoginScreenProps) {
  const [isRegistering, setIsRegistering] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [username, setUsername] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  const [emailFocused, setEmailFocused] = useState(false);
  const [passwordFocused, setPasswordFocused] = useState(false);
  const [usernameFocused, setUsernameFocused] = useState(false);

  // Re-usable background silhouette image provided in the spec
  const bgImageUrl = "https://lh3.googleusercontent.com/aida-public/AB6AXuBKkZauPaUYpge_ajAuaRbBchuaXeqomrLkBRoR76CTwht6rBMa6fypDAkt224Zqklpjif-uIRQBfCDhf0U14j-kAtIK4GUSjg2P6vpVX6qZdjPtWj5pZ2dGTb9y-uESAPZbtEboH4SkzR476eXNZ-FWehWq7jP5ZNWOtR5Igr10lhXtQtfPWrV3Q4QGIJ8QIV8LgjhogKH805eMsmUs7zCqA4viU5ZPXp3406KjgS7Ft_J0NFeSjlne987XBheowPqvBpdnLwQd4Xl";

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!email) {
      setErrorMsg('Email address is required.');
      return;
    }
    if (!password) {
      setErrorMsg('Password must be specified.');
      return;
    }
    if (password.length < 5) {
      setErrorMsg('Password should be at least 5 characters for standard athlete credentials.');
      return;
    }

    // Success simulation
    const guestUser: User = {
      email: email.trim().toLowerCase(),
      username: email.split('@')[0],
      isRegistered: true,
    };
    onLoginSuccess(guestUser);
  };

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!email) {
      setErrorMsg('Email is required.');
      return;
    }
    if (!username) {
      setErrorMsg('Athlete Username is required.');
      return;
    }
    if (!password) {
      setErrorMsg('Password is required.');
      return;
    }

    setSuccessMsg('Account authorized successfully. Welcome to the workspace.');
    setTimeout(() => {
      onLoginSuccess({
        email: email.trim().toLowerCase(),
        username: username.trim(),
        isRegistered: true,
      });
    }, 1200);
  };

  const handleGuestAccess = () => {
    onLoginSuccess({
      email: 'guest@handstandmaster.com',
      username: 'Guest Athlete',
      isRegistered: false,
    });
  };

  const textGlowStyle = {
    textShadow: '0 0 20px rgba(195, 244, 0, 0.4)'
  };

  return (
    <div className="relative w-full min-h-screen bg-[#131313] text-[#e4e2o0] flex items-center justify-center font-hanken overflow-hidden select-none">
      {/* Background Silhouette Layer */}
      <div className="absolute inset-0 z-0 opacity-20 flex items-center justify-center overflow-hidden pointer-events-none">
        <img 
          alt="Calisthenics Silhouette Background" 
          className="w-full h-full object-cover grayscale brightness-50"
          src={bgImageUrl}
          referrerPolicy="no-referrer"
        />
      </div>

      {/* Atmospheric dark gradient overlays to match image precisely */}
      <div className="absolute inset-0 z-5 bg-gradient-to-b from-[#131313] via-transparent to-[#131313]"></div>
      <div className="absolute inset-0 z-5 bg-radial-gradient from-transparent to-[#131313]/90"></div>

      {/* Main Content Container */}
      <main className="relative z-10 w-full max-w-[400px] px-6 py-8 flex flex-col justify-between min-h-[90vh]">
        
        {/* Spacer of design padding */}
        <div className="flex-grow flex flex-col justify-center">
          
          {/* Logo Section */}
          <header className="mb-10 text-center">
            <div className="inline-block mb-3 animate-pulse">
              <Handshake className="text-white w-16 h-16 mx-auto stroke-[1.2]" />
            </div>
            
            <h1 
              style={textGlowStyle} 
              className="font-anybody text-3xl font-bold uppercase tracking-tight text-white transition-all"
            >
              Handstand Master
            </h1>
            <p className="font-mono text-[11px] text-zinc-400 tracking-[0.25em] mt-2 uppercase">
              DISCIPLINE &amp; BALANCE
            </p>
          </header>

          {/* Form container */}
          <section className="w-full">
            {errorMsg && (
              <div id="login-error" className="bg-red-950/40 border border-red-800 text-red-200 text-xs py-2 px-3 mb-4 rounded-sm font-mono text-center">
                {errorMsg}
              </div>
            )}

            {successMsg && (
              <div id="login-success" className="bg-emerald-950/40 border border-emerald-800 text-emerald-200 text-xs py-2 px-3 mb-4 rounded-sm font-mono text-center">
                {successMsg}
              </div>
            )}

            {!isRegistering ? (
              /* LOGIN VIEW */
              <form onSubmit={handleLogin} className="space-y-6">
                <div className="space-y-5">
                  {/* Email Input */}
                  <div className="group">
                    <label 
                      htmlFor="login-email"
                      className={`font-mono text-[10px] uppercase tracking-wider block mb-1.5 transition-colors duration-200 ${
                        emailFocused ? 'text-white' : 'text-zinc-500'
                      }`}
                    >
                      EMAIL ADDRESS
                    </label>
                    <input 
                      id="login-email"
                      type="email"
                      placeholder="athlete@discipline.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      onFocus={() => setEmailFocused(true)}
                      onBlur={() => setEmailFocused(false)}
                      className="w-full bg-[#1f201f] border-b-2 border-zinc-800 focus:border-white py-3 px-1 text-white placeholder-zinc-700 font-hanken text-base outline-none transition-all duration-300 rounded-none"
                      required
                    />
                  </div>

                  {/* Password Input */}
                  <div className="group">
                    <label 
                      htmlFor="login-password"
                      className={`font-mono text-[10px] uppercase tracking-wider block mb-1.5 transition-colors duration-200 ${
                        passwordFocused ? 'text-white' : 'text-zinc-500'
                      }`}
                    >
                      PASSWORD
                    </label>
                    <input 
                      id="login-password"
                      type="password"
                      placeholder="••••••••"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      onFocus={() => setPasswordFocused(true)}
                      onBlur={() => setPasswordFocused(false)}
                      className="w-full bg-[#1f201f] border-b-2 border-zinc-800 focus:border-white py-3 px-1 text-white placeholder-zinc-700 font-hanken text-base outline-none transition-all duration-300 rounded-none"
                      required
                    />
                  </div>
                </div>

                {/* Submit Action */}
                <button 
                  id="action-login-submit"
                  type="submit"
                  className="w-full bg-white text-black font-anybody font-semibold tracking-wide text-sm py-4 rounded-none hover:bg-zinc-200 transition-all duration-200 active:scale-[0.98] shadow-[0_0_15px_rgba(255,255,255,0.15)] uppercase"
                >
                  LOGIN
                </button>

                {/* Secondary Actions */}
                <div className="flex flex-col space-y-4 pt-4">
                  <button 
                    id="action-forgot-password"
                    type="button"
                    onClick={() => {
                      alert("Password reset is locked under strict athletic encryption. Create a new credential or enter via guest pass!");
                    }}
                    className="font-hanken text-xs text-zinc-400 text-center hover:text-white transition-colors duration-200"
                  >
                    Forgot Password?
                  </button>

                  <div className="flex items-center space-x-3 py-1">
                    <div className="h-[1px] flex-grow bg-zinc-800"></div>
                    <span className="font-mono text-[10px] text-zinc-600 tracking-widest">OR</span>
                    <div className="h-[1px] flex-grow bg-zinc-800"></div>
                  </div>

                  {/* Create Account Transition */}
                  <button 
                    id="action-switch-register"
                    type="button"
                    onClick={() => {
                      setIsRegistering(true);
                      setErrorMsg('');
                    }}
                    className="w-full border border-zinc-700 hover:border-white text-zinc-300 hover:text-white font-mono text-xs py-3.5 rounded-none hover:bg-white/5 transition-all duration-200 uppercase"
                  >
                    CREATE ACCOUNT
                  </button>
                </div>
              </form>
            ) : (
              /* REGISTER VIEW */
              <form onSubmit={handleRegister} className="space-y-5">
                <div className="space-y-4">
                  {/* Username Input */}
                  <div className="group">
                    <label 
                      htmlFor="reg-username"
                      className={`font-mono text-[10px] uppercase tracking-wider block mb-1.5 transition-colors duration-200 ${
                        usernameFocused ? 'text-white' : 'text-zinc-500'
                      }`}
                    >
                      ATHLETE USERNAME
                    </label>
                    <input 
                      id="reg-username"
                      type="text"
                      placeholder="Beast_Within"
                      value={username}
                      onChange={(e) => setUsername(e.target.value)}
                      onFocus={() => setUsernameFocused(true)}
                      onBlur={() => setUsernameFocused(false)}
                      className="w-full bg-[#1f201f] border-b-2 border-zinc-800 focus:border-white py-3 px-1 text-white placeholder-zinc-700 font-hanken text-base outline-none transition-all duration-300 rounded-none"
                      required
                    />
                  </div>

                  {/* Email Input */}
                  <div className="group">
                    <label 
                      htmlFor="reg-email"
                      className={`font-mono text-[10px] uppercase tracking-wider block mb-1.5 transition-colors duration-200 ${
                        emailFocused ? 'text-white' : 'text-zinc-500'
                      }`}
                    >
                      EMAIL ADDRESS
                    </label>
                    <input 
                      id="reg-email"
                      type="email"
                      placeholder="athlete@discipline.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      onFocus={() => setEmailFocused(true)}
                      onBlur={() => setEmailFocused(false)}
                      className="w-full bg-[#1f201f] border-b-2 border-zinc-800 focus:border-white py-3 px-1 text-white placeholder-zinc-700 font-hanken text-base outline-none transition-all duration-300 rounded-none"
                      required
                    />
                  </div>

                  {/* Password Input */}
                  <div className="group">
                    <label 
                      htmlFor="reg-password"
                      className={`font-mono text-[10px] uppercase tracking-wider block mb-1.5 transition-colors duration-200 ${
                        passwordFocused ? 'text-white' : 'text-zinc-500'
                      }`}
                    >
                      PASSWORD
                    </label>
                    <input 
                      id="reg-password"
                      type="password"
                      placeholder="••••••••"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      onFocus={() => setPasswordFocused(true)}
                      onBlur={() => setPasswordFocused(false)}
                      className="w-full bg-[#1f201f] border-b-2 border-zinc-800 focus:border-white py-3 px-1 text-white placeholder-zinc-700 font-hanken text-base outline-none transition-all duration-300 rounded-none"
                      required
                    />
                  </div>
                </div>

                <div className="pt-2">
                  <button 
                    id="action-register-submit"
                    type="submit"
                    className="w-full bg-white text-black font-anybody font-semibold tracking-wide text-sm py-4 rounded-none hover:bg-zinc-200 transition-all duration-200 active:scale-[0.98] uppercase"
                  >
                    AUTHORIZE WORKSPACE
                  </button>
                </div>

                <div className="flex flex-col space-y-3 pt-3">
                  <button 
                    id="action-switch-login"
                    type="button"
                    onClick={() => {
                      setIsRegistering(false);
                      setErrorMsg('');
                    }}
                    className="font-hanken text-xs text-zinc-400 text-center hover:text-white transition-colors duration-200 uppercase"
                  >
                    Back to Login
                  </button>
                </div>
              </form>
            )}

            {/* Guest pass helper */}
            <div className="mt-6 text-center">
              <button
                id="action-guest-pass"
                onClick={handleGuestAccess}
                className="text-[11px] font-mono tracking-widest text-[#98e200] opacity-80 hover:opacity-100 hover:underline transition-all duration-200 uppercase"
              >
                ⚡ OR GUEST PASS (SKIP LOGIN)
              </button>
            </div>
          </section>
        </div>

        {/* Footer Metric */}
        <footer className="mt-8 opacity-40 text-center">
          <p className="font-mono text-[10px] text-zinc-500 tracking-wider">
            V.2.4.0 • HIGH PERFORMANCE ONLY
          </p>
        </footer>
      </main>
    </div>
  );
}
