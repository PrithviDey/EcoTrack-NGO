import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { motion, AnimatePresence } from 'framer-motion';
import { User, Phone, Mail, Award, Calendar, Heart, Shield, Edit2, Check, LogOut, Clock } from 'lucide-react';

export const Dashboard: React.FC = () => {
  const { user, updateUserProfile, logoutUser } = useApp();
  
  const [isEditing, setIsEditing] = useState(false);
  const [editName, setEditName] = useState(user?.name || '');
  const [editPhone, setEditPhone] = useState(user?.phone || '');
  const [saveSuccess, setSaveSuccess] = useState(false);

  if (!user) {
    return (
      <div className="relative pt-24 min-h-screen flex items-center justify-center px-4 z-10">
        <div className="text-center p-8 rounded-3xl glass-panel border border-forest-500/20 max-w-sm space-y-4">
          <Shield className="w-12 h-12 text-rose-500 mx-auto" />
          <h2 className="text-xl font-heading font-black text-gray-900 dark:text-white">Session Expired</h2>
          <p className="text-xs text-gray-400">Please sign in or register to view your personalized dashboard metrics.</p>
        </div>
      </div>
    );
  }

  // Calculate dynamic stats
  const totalDonated = user.donations.reduce((sum, item) => sum + item.amount, 0);
  const campaignsCount = user.campaignsJoined.length;
  const estimatedCarbonOffset = Math.floor(totalDonated / 100) * 44; // 44 lbs CO2 offset per ₹100 contributed (approx 1 tree)

  // Badge list verification
  const badgesList = [
    {
      id: "pioneer",
      title: "Green Pioneer",
      description: "Unlocked by joining EcoTrack and registering your first initiative.",
      unlocked: true,
      color: "from-emerald-400 to-green-600"
    },
    {
      id: "guardian",
      title: "Forest Guardian",
      description: "Unlocked by contributing to the Western Ghats Reforestation campaign.",
      unlocked: user.campaignsJoined.includes("Western Ghats Reforestation"),
      color: "from-teal-400 to-emerald-600"
    },
    {
      id: "reef",
      title: "Reef Defender",
      description: "Unlocked by contributing to or volunteering for the Indian Ocean Coastal Cleanup.",
      unlocked: user.campaignsJoined.includes("Indian Ocean Coastal Cleanup"),
      color: "from-blue-400 to-cyan-600"
    },
    {
      id: "carbon",
      title: "Carbon Slayer",
      description: "Unlocked by offsetting more than 200 lbs of carbon footprints.",
      unlocked: estimatedCarbonOffset >= 200,
      color: "from-indigo-400 to-violet-600"
    }
  ];

  const handleProfileSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateUserProfile(editName, editPhone);
    setIsEditing(false);
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 3000);
  };

  return (
    <div className="relative pt-24 min-h-screen max-w-6xl mx-auto px-4 z-10">
      <div className="py-12 space-y-10">
        
        {/* Title Header */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 border-b border-gray-200 dark:border-forest-950/20 pb-6 text-left">
          <div className="space-y-1">
            <h1 className="text-3xl sm:text-4xl font-heading font-black text-gray-900 dark:text-white">
              Hello, {user.name} 👋
            </h1>
            <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 capitalize">
              EcoTrack Member Role: **{user.role}**
            </p>
          </div>
          <button
            onClick={logoutUser}
            className="flex items-center space-x-2 px-4 py-2 border border-rose-500/20 text-rose-500 hover:bg-rose-500/10 rounded-xl font-bold transition-all text-sm shrink-0"
          >
            <LogOut className="w-4 h-4" />
            <span>Sign Out</span>
          </button>
        </div>

        {/* Dashboard Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left Block: Profile and Stats (5 Cols) */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Profile editor */}
            <div className="p-6 sm:p-8 rounded-3xl glass-panel border border-white/20 dark:border-forest-950/20 text-left space-y-6">
              <div className="flex justify-between items-center">
                <h3 className="font-heading font-bold text-gray-900 dark:text-white text-lg">Member Profile</h3>
                {!isEditing && (
                  <button
                    onClick={() => setIsEditing(true)}
                    className="p-2 border border-gray-200 dark:border-gray-800 rounded-lg hover:bg-gray-100 dark:hover:bg-black/45 text-gray-500 transition-colors"
                  >
                    <Edit2 className="w-4 h-4" />
                  </button>
                )}
              </div>

              <AnimatePresence mode="wait">
                {!isEditing ? (
                  <motion.div
                    key="view"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="space-y-4"
                  >
                    <div className="flex items-center space-x-3 text-sm text-gray-600 dark:text-gray-400 font-medium">
                      <User className="w-4.5 h-4.5 text-forest-500 shrink-0" />
                      <span className="text-gray-900 dark:text-white truncate">{user.name}</span>
                    </div>

                    <div className="flex items-center space-x-3 text-sm text-gray-600 dark:text-gray-400 font-medium">
                      <Mail className="w-4.5 h-4.5 text-forest-500 shrink-0" />
                      <span className="text-gray-900 dark:text-white truncate">{user.email}</span>
                    </div>

                    <div className="flex items-center space-x-3 text-sm text-gray-600 dark:text-gray-400 font-medium">
                      <Phone className="w-4.5 h-4.5 text-forest-500 shrink-0" />
                      <span className="text-gray-900 dark:text-white truncate">{user.phone}</span>
                    </div>

                    {saveSuccess && (
                      <div className="p-2.5 bg-emerald-500/10 border border-emerald-500/20 text-xxs font-bold text-emerald-600 dark:text-emerald-400 rounded-xl text-center flex items-center justify-center gap-1">
                        <Check className="w-3.5 h-3.5" />
                        <span>Changes Saved Successfully!</span>
                      </div>
                    )}
                  </motion.div>
                ) : (
                  <motion.form
                    key="edit"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleProfileSave}
                    className="space-y-4"
                  >
                    {/* Name input */}
                    <div className="space-y-1">
                      <label className="text-xxs font-bold text-gray-400 uppercase">Full Name</label>
                      <input
                        type="text"
                        value={editName}
                        onChange={(e) => setEditName(e.target.value)}
                        className="w-full px-3 py-2 text-xs bg-white dark:bg-black/50 border border-gray-200 dark:border-forest-950/20 rounded-lg focus:outline-none focus:border-forest-500 dark:text-white"
                        required
                      />
                    </div>

                    {/* Phone input */}
                    <div className="space-y-1">
                      <label className="text-xxs font-bold text-gray-400 uppercase">Phone Number</label>
                      <input
                        type="text"
                        value={editPhone}
                        onChange={(e) => setEditPhone(e.target.value)}
                        className="w-full px-3 py-2 text-xs bg-white dark:bg-black/50 border border-gray-200 dark:border-forest-950/20 rounded-lg focus:outline-none focus:border-forest-500 dark:text-white"
                        required
                      />
                    </div>

                    {/* Action buttons */}
                    <div className="flex gap-2 pt-2">
                      <button
                        type="submit"
                        className="flex-1 py-2 bg-forest-600 hover:bg-forest-700 text-white rounded-lg text-xs font-bold shadow-md shadow-forest-600/10 transition-all text-center flex items-center justify-center space-x-1"
                      >
                        <Check className="w-3.5 h-3.5" />
                        <span>Save Changes</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setEditName(user.name);
                          setEditPhone(user.phone);
                          setIsEditing(false);
                        }}
                        className="flex-1 py-2 border border-gray-200 dark:border-gray-800 text-gray-500 rounded-lg text-xs font-bold transition-all"
                      >
                        Cancel
                      </button>
                    </div>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>

            {/* Profile Statistics Grid */}
            <div className="grid grid-cols-2 gap-4">
              <div className="p-5 rounded-2xl glass-panel border border-white/20 dark:border-forest-950/20 text-left">
                <Heart className="w-5 h-5 text-rose-500 mb-2 fill-current" />
                <span className="text-xxs font-semibold text-gray-400 uppercase tracking-wider block">Total Donated</span>
                <span className="text-lg font-black text-gray-900 dark:text-white font-heading mt-0.5">₹{totalDonated}</span>
              </div>

              <div className="p-5 rounded-2xl glass-panel border border-white/20 dark:border-forest-950/20 text-left">
                <Calendar className="w-5 h-5 text-indigo-500 mb-2" />
                <span className="text-xxs font-semibold text-gray-400 uppercase tracking-wider block">Campaigns</span>
                <span className="text-lg font-black text-gray-900 dark:text-white font-heading mt-0.5">{campaignsCount} Active</span>
              </div>

              <div className="p-5 rounded-2xl glass-panel border border-white/20 dark:border-forest-950/20 text-left col-span-2">
                <Clock className="w-5 h-5 text-forest-500 mb-2" />
                <span className="text-xxs font-semibold text-gray-400 uppercase tracking-wider block">Estimated CO2 Mitigated</span>
                <span className="text-lg font-black text-gray-900 dark:text-white font-heading mt-0.5">{estimatedCarbonOffset} lbs CO2</span>
              </div>
            </div>

          </div>

          {/* Right Block: Activities, Badges & History (7 Cols) */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Gamified Badges */}
            <div className="p-6 sm:p-8 rounded-3xl glass-panel border border-white/20 dark:border-forest-950/20 text-left space-y-4">
              <h3 className="font-heading font-bold text-gray-900 dark:text-white text-lg">My Eco-Badges</h3>
              <div className="grid grid-cols-2 gap-4">
                {badgesList.map((badge) => (
                  <div
                    key={badge.id}
                    className={`p-4 rounded-xl border flex items-start space-x-3 transition-all duration-300 ${
                      badge.unlocked
                        ? 'bg-forest-500/5 border-forest-500/10'
                        : 'bg-gray-100/40 dark:bg-black/10 border-gray-250 dark:border-forest-950/5 opacity-55'
                    }`}
                  >
                    <div className={`p-2 rounded-lg shrink-0 ${
                      badge.unlocked ? `bg-gradient-to-br ${badge.color} text-white` : 'bg-gray-250 text-gray-400'
                    }`}>
                      <Award className="w-4.5 h-4.5" />
                    </div>
                    <div className="space-y-0.5">
                      <h4 className={`text-xs font-bold ${badge.unlocked ? 'text-gray-900 dark:text-white' : 'text-gray-400'}`}>
                        {badge.title}
                      </h4>
                      <p className="text-xxs text-gray-400 leading-normal">{badge.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Activity Logs */}
            <div className="p-6 sm:p-8 rounded-3xl glass-panel border border-white/20 dark:border-forest-950/20 text-left space-y-4">
              <h3 className="font-heading font-bold text-gray-900 dark:text-white text-lg">Activity History</h3>
              <div className="space-y-3 max-h-56 overflow-y-auto pr-2">
                {user.activities.length === 0 ? (
                  <div className="text-xs text-gray-400 text-center py-4">No activities logged yet.</div>
                ) : (
                  user.activities.map((act) => (
                    <div key={act.id} className="p-3 bg-white/40 dark:bg-black/35 rounded-xl border border-gray-150 dark:border-forest-950/15 flex items-start justify-between gap-4">
                      <div className="space-y-1">
                        <h4 className="text-xs font-bold text-gray-900 dark:text-white">{act.title}</h4>
                        <p className="text-xxs text-gray-500 dark:text-gray-400 leading-relaxed">{act.description}</p>
                      </div>
                      <span className="text-xxs font-mono text-gray-400 shrink-0 font-bold">{act.date}</span>
                    </div>
                  ))
                )}
              </div>
            </div>

            {/* Donation History Table */}
            {user.donations.length > 0 && (
              <div className="p-6 sm:p-8 rounded-3xl glass-panel border border-white/20 dark:border-forest-950/20 text-left space-y-4">
                <h3 className="font-heading font-bold text-gray-900 dark:text-white text-lg">Donation Details</h3>
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs text-gray-500 dark:text-gray-400">
                    <thead className="text-xxs uppercase tracking-wider text-gray-400 font-bold border-b border-gray-200 dark:border-gray-800">
                      <tr>
                        <th className="py-2.5">Date</th>
                        <th className="py-2.5">Campaign</th>
                        <th className="py-2.5 text-right">Amount</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-150 dark:divide-forest-950/10">
                      {user.donations.map((don) => (
                        <tr key={don.id}>
                          <td className="py-3 font-mono">{don.date}</td>
                          <td className="py-3 font-semibold text-gray-900 dark:text-white">{don.campaign}</td>
                          <td className="py-3 text-right font-black text-forest-600 dark:text-forest-400">₹{don.amount}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

          </div>

        </div>

      </div>
    </div>
  );
};
