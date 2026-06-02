import React, { useState } from 'react';
import { useApp, type UserRole } from '../context/AppContext';
import { motion } from 'framer-motion';
import { User, Mail, Phone, Lock, CheckCircle2 } from 'lucide-react';

export const Register: React.FC = () => {
  const { registerUser, setCurrentPage } = useApp();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [role, setRole] = useState<UserRole>('volunteer');
  const [errors, setErrors] = useState<Record<string, string>>({});

  const getPasswordStrength = () => {
    if (!password) return { label: 'None', color: 'bg-gray-200', score: 0 };
    let score = 0;
    if (password.length >= 6) score += 1;
    if (/[0-9]/.test(password)) score += 1;
    if (/[A-Z]/.test(password)) score += 1;
    if (/[^A-Za-z0-9]/.test(password)) score += 1;

    switch (score) {
      case 1:
        return { label: 'Weak', color: 'bg-rose-500', score: 25 };
      case 2:
        return { label: 'Medium', color: 'bg-amber-500', score: 50 };
      case 3:
      case 4:
        return { label: 'Strong', color: 'bg-emerald-500', score: 100 };
      default:
        return { label: 'Weak', color: 'bg-rose-500', score: 25 };
    }
  };

  const validateForm = () => {
    const err: Record<string, string> = {};
    if (!name.trim()) err.name = "Full name is required";
    if (!email.trim() || !email.includes('@')) err.email = "Please enter a valid email address";
    if (!phone.trim()) err.phone = "Phone number is required";
    if (!password.trim() || password.length < 6) err.password = "Password must be at least 6 characters long";
    if (password !== confirmPassword) err.confirmPassword = "Passwords do not match";

    setErrors(err);
    return Object.keys(err).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    registerUser(name, email, phone, role);
    setCurrentPage('dashboard');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const strength = getPasswordStrength();

  return (
    <div className="relative pt-24 min-h-screen flex items-center justify-center px-4 z-10">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-lg p-8 sm:p-10 rounded-3xl glass-panel border border-white/20 dark:border-forest-950/20 text-left space-y-6"
      >
        {/* Header */}
        <div className="text-center space-y-2">
          <h1 className="text-3xl font-heading font-black text-gray-900 dark:text-white">
            Join EcoTrack
          </h1>
          <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400">
            Create an account to track your environmental achievements and earn contribution milestones.
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Full Name */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-gray-700 dark:text-gray-300">Full Name</label>
              <div className="relative">
                <User className="absolute left-3.5 top-3 w-4.5 h-4.5 text-gray-400" />
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="John Doe"
                  className="w-full pl-10 pr-4 py-2.5 text-sm bg-white dark:bg-black/50 border border-gray-200 dark:border-forest-950/20 rounded-xl focus:outline-none focus:border-forest-500 dark:text-white"
                />
              </div>
              {errors.name && <span className="text-xxs text-rose-500 font-semibold">{errors.name}</span>}
            </div>

            {/* Email Address */}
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
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Phone */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-gray-700 dark:text-gray-300">Phone Number</label>
              <div className="relative">
                <Phone className="absolute left-3.5 top-3 w-4.5 h-4.5 text-gray-400" />
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+1 (555) 123-4567"
                  className="w-full pl-10 pr-4 py-2.5 text-sm bg-white dark:bg-black/50 border border-gray-200 dark:border-forest-950/20 rounded-xl focus:outline-none focus:border-forest-500 dark:text-white"
                />
              </div>
              {errors.phone && <span className="text-xxs text-rose-500 font-semibold">{errors.phone}</span>}
            </div>

            {/* Role Select */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-gray-700 dark:text-gray-300">Preferred Role</label>
              <select
                value={role}
                onChange={(e) => setRole(e.target.value as UserRole)}
                className="w-full px-4 py-2.5 text-sm bg-white dark:bg-black/50 border border-gray-200 dark:border-forest-950/20 rounded-xl focus:outline-none focus:border-forest-500 dark:text-white font-medium"
              >
                <option value="volunteer">Volunteer</option>
                <option value="donor">Donor</option>
                <option value="member">Eco Member</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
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

            {/* Confirm Password */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-gray-700 dark:text-gray-300">Confirm Password</label>
              <div className="relative">
                <Lock className="absolute left-3.5 top-3 w-4.5 h-4.5 text-gray-400" />
                <input
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="••••••"
                  className="w-full pl-10 pr-4 py-2.5 text-sm bg-white dark:bg-black/50 border border-gray-200 dark:border-forest-950/20 rounded-xl focus:outline-none focus:border-forest-500 dark:text-white"
                />
              </div>
              {errors.confirmPassword && <span className="text-xxs text-rose-500 font-semibold">{errors.confirmPassword}</span>}
            </div>
          </div>

          {/* Password Strength Indicator */}
          {password && (
            <div className="space-y-1">
              <div className="flex justify-between text-xxs font-bold text-gray-400">
                <span>Password Strength:</span>
                <span className={strength.score === 100 ? 'text-emerald-500' : strength.score === 50 ? 'text-amber-500' : 'text-rose-500'}>
                  {strength.label}
                </span>
              </div>
              <div className="w-full h-1 bg-gray-200 dark:bg-black/50 rounded-full overflow-hidden">
                <div
                  className={`h-full ${strength.color} transition-all duration-300`}
                  style={{ width: `${strength.score}%` }}
                />
              </div>
            </div>
          )}

          {/* Submit */}
          <button
            type="submit"
            className="w-full py-3.5 bg-forest-600 hover:bg-forest-700 text-white font-bold rounded-xl shadow-md shadow-forest-600/10 hover:scale-101 transition-all flex items-center justify-center space-x-2"
          >
            <CheckCircle2 className="w-4.5 h-4.5" />
            <span>Create Account</span>
          </button>
        </form>

        {/* Login Prompt */}
        <div className="text-center text-xs sm:text-sm text-gray-500">
          Already have an account?{' '}
          <button
            onClick={() => setCurrentPage('login')}
            className="text-forest-600 font-bold hover:underline"
          >
            Login Instead
          </button>
        </div>
      </motion.div>
    </div>
  );
};
