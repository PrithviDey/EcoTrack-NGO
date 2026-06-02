import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { motion } from 'framer-motion';
import { Mail, Lock, LogIn } from 'lucide-react';

export const Login: React.FC = () => {
  const { loginUser, setCurrentPage } = useApp();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validateForm = () => {
    const err: Record<string, string> = {};
    if (!email.trim() || !email.includes('@')) err.email = "Please enter a valid email address";
    if (!password.trim() || password.length < 6) err.password = "Password must be at least 6 characters long";

    setErrors(err);
    return Object.keys(err).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    loginUser(email);
    setCurrentPage('dashboard');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSocialMock = (provider: string) => {
    loginUser(`${provider.toLowerCase()}@example.com`);
    setCurrentPage('dashboard');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="relative pt-24 min-h-screen flex items-center justify-center px-4 z-10">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md p-8 sm:p-10 rounded-3xl glass-panel border border-white/20 dark:border-forest-950/20 text-left space-y-6"
      >
        {/* Header */}
        <div className="text-center space-y-2">
          <h1 className="text-3xl font-heading font-black text-gray-900 dark:text-white">
            Welcome Back
          </h1>
          <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400">
            Login to access your volunteer hours, donation certificate history, and profile badges.
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Email */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-gray-700 dark:text-gray-300">Email Address</label>
            <div className="relative">
              <Mail className="absolute left-3.5 top-3 w-4.5 h-4.5 text-gray-400" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="john@example.com"
                className="w-full pl-10 pr-4 py-2.5 text-sm bg-white dark:bg-black/50 border border-gray-200 dark:border-forest-950/20 rounded-xl focus:outline-none focus:border-forest-500 dark:text-white"
              />
            </div>
            {errors.email && <span className="text-xxs text-rose-500 font-semibold">{errors.email}</span>}
          </div>

          {/* Password */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-gray-700 dark:text-gray-300">Password</label>
            <div className="relative">
              <Lock className="absolute left-3.5 top-3 w-4.5 h-4.5 text-gray-400" />
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••"
                className="w-full pl-10 pr-4 py-2.5 text-sm bg-white dark:bg-black/50 border border-gray-200 dark:border-forest-950/20 rounded-xl focus:outline-none focus:border-forest-500 dark:text-white"
              />
            </div>
            {errors.password && <span className="text-xxs text-rose-500 font-semibold">{errors.password}</span>}
          </div>

          {/* Remember & Forgot options */}
          <div className="flex items-center justify-between text-xxs sm:text-xs">
            <label className="flex items-center space-x-2 text-gray-500 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="rounded text-forest-600 focus:ring-forest-500 w-4 h-4 border-gray-300 dark:border-gray-800"
              />
              <span>Remember Me</span>
            </label>
            <button
              type="button"
              onClick={() => alert("Password reset link has been dispatched to your email address.")}
              className="text-forest-600 hover:underline font-semibold"
            >
              Forgot Password?
            </button>
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="w-full py-3.5 bg-forest-600 hover:bg-forest-700 text-white font-bold rounded-xl shadow-md shadow-forest-600/10 hover:scale-101 transition-all flex items-center justify-center space-x-2"
          >
            <LogIn className="w-4 h-4" />
            <span>Login to Portal</span>
          </button>
        </form>

        {/* Divider */}
        <div className="relative flex py-2 items-center">
          <div className="flex-grow border-t border-gray-200 dark:border-gray-800"></div>
          <span className="flex-shrink mx-4 text-xxs text-gray-400 font-bold uppercase tracking-wider">Or Login With</span>
          <div className="flex-grow border-t border-gray-200 dark:border-gray-800"></div>
        </div>

        {/* Social Mocks */}
        <div className="grid grid-cols-3 gap-3">
          <button
            type="button"
            onClick={() => handleSocialMock('Google')}
            className="py-2.5 border border-gray-200 dark:border-gray-800 rounded-xl hover:bg-gray-50 dark:hover:bg-black/35 flex items-center justify-center text-gray-600 dark:text-gray-400"
            aria-label="Google"
          >
            <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M12.24 10.285V14.4h6.887c-.648 2.41-2.519 4.114-5.136 4.114A5.53 5.53 0 0 1 8.4 13c0-3.037 2.47-5.5 5.503-5.5c1.358 0 2.612.49 3.58 1.305l3.107-3.107C18.675 3.905 16.46 3 13.903 3c-5.523 0-10 4.477-10 10s4.477 10 10 10c5.772 0 9.588-4.056 9.588-9.749c0-.656-.059-1.29-.174-1.966H12.24z"/></svg>
          </button>
          <button
            type="button"
            onClick={() => handleSocialMock('Github')}
            className="py-2.5 border border-gray-200 dark:border-gray-800 rounded-xl hover:bg-gray-50 dark:hover:bg-black/35 flex items-center justify-center text-gray-600 dark:text-gray-400"
            aria-label="GitHub"
          >
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path></svg>
          </button>
          <button
            type="button"
            onClick={() => handleSocialMock('Apple')}
            className="py-2.5 border border-gray-200 dark:border-gray-800 rounded-xl hover:bg-gray-50 dark:hover:bg-black/35 flex items-center justify-center text-gray-600 dark:text-gray-400"
            aria-label="Apple"
          >
            <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 4.17c.66-.81 1.11-1.93.99-3.06-1 .04-2.18.67-2.9 1.49-.62.7-1.16 1.84-1.01 2.96 1.09.09 2.2-.54 2.92-1.39z"/></svg>
          </button>
        </div>

        {/* Join Prompt */}
        <div className="text-center text-xs sm:text-sm text-gray-500">
          New to EcoTrack?{' '}
          <button
            onClick={() => setCurrentPage('register')}
            className="text-forest-600 font-bold hover:underline"
          >
            Create an Account
          </button>
        </div>
      </motion.div>
    </div>
  );
};
