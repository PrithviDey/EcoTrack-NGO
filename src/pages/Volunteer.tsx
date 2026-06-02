import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { motion, AnimatePresence } from 'framer-motion';
import { ShieldCheck, Heart, User, Mail, Phone, FileText, Check } from 'lucide-react';
import confetti from 'canvas-confetti';

export const Volunteer: React.FC = () => {
  const { user, submitVolunteerRegistration, setCurrentPage } = useApp();
  
  const [formData, setFormData] = useState({
    campaign: 'Western Ghats Reforestation',
    name: user?.name || '',
    email: user?.email || '',
    phone: user?.phone || '',
    skills: [] as string[],
    message: ''
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  // Retrieve pre-selected campaign from Campaigns page redirect
  useEffect(() => {
    const selected = sessionStorage.getItem('selectedCampaign');
    if (selected) {
      setFormData((prev) => ({ ...prev, campaign: selected }));
      sessionStorage.removeItem('selectedCampaign');
    }
  }, []);

  const skillsList = [
    "Tree Planting",
    "Coastline Cleaning",
    "Wildlife Tracking",
    "Advocacy & Writing",
    "Event Management",
    "IT & Tech Support"
  ];

  const handleCheckboxChange = (skill: string) => {
    setFormData((prev) => {
      const skills = prev.skills.includes(skill)
        ? prev.skills.filter((s) => s !== skill)
        : [...prev.skills, skill];
      return { ...prev, skills };
    });
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.name.trim()) newErrors.name = "Full name is required";
    if (!formData.email.trim() || !formData.email.includes('@')) newErrors.email = "Please enter a valid email address";
    if (!formData.phone.trim()) newErrors.phone = "Phone number is required";
    if (formData.skills.length === 0) newErrors.skills = "Select at least one area of interest";
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    // Save registration
    submitVolunteerRegistration(formData.campaign, formData.skills, formData.message);

    // Confetti effect!
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 }
    });

    setSubmitted(true);
  };

  const handleReset = () => {
    setFormData({
      campaign: 'Western Ghats Reforestation',
      name: user?.name || '',
      email: user?.email || '',
      phone: user?.phone || '',
      skills: [],
      message: ''
    });
    setSubmitted(false);
  };

  return (
    <div className="relative pt-24 min-h-screen max-w-4xl mx-auto px-4 z-10">
      <div className="py-12">
        <AnimatePresence mode="wait">
          {!submitted ? (
            <motion.div
              key="form"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-10"
            >
              {/* Title Header */}
              <div className="text-center space-y-4">
                <span className="text-xs uppercase tracking-[0.25em] text-forest-600 dark:text-forest-400 font-bold">
                  Lend a Hand
                </span>
                <h1 className="text-4xl sm:text-5xl font-heading font-black text-gray-900 dark:text-white">
                  Volunteer Application
                </h1>
                <div className="w-16 h-1 bg-forest-500 mx-auto rounded-full" />
                <p className="max-w-md mx-auto text-sm text-gray-500 dark:text-gray-400">
                  Fill out the form below, and our coordinator will reach out within 48 hours to help you start your journey.
                </p>
              </div>

              {/* Form container */}
              <form onSubmit={handleSubmit} className="p-8 sm:p-12 rounded-3xl glass-panel border border-white/20 dark:border-forest-950/20 text-left space-y-6">
                
                {/* Select Campaign */}
                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-700 dark:text-gray-300">Target Campaign</label>
                  <select
                    value={formData.campaign}
                    onChange={(e) => setFormData({ ...formData, campaign: e.target.value })}
                    className="w-full px-4 py-3 bg-white dark:bg-black/50 border border-gray-200 dark:border-forest-950/20 rounded-xl focus:outline-none focus:border-forest-500 dark:text-white font-medium transition-colors"
                  >
                    <option value="Western Ghats Reforestation">Western Ghats Reforestation</option>
                    <option value="Indian Ocean Coastal Cleanup">Indian Ocean Coastal Cleanup</option>
                    <option value="Save the Royal Bengal Tiger">Save the Royal Bengal Tiger</option>
                    <option value="Urban Green Canopy Drive">Urban Green Canopy Drive</option>
                  </select>
                </div>

                {/* Name & Email Group */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Name */}
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-gray-700 dark:text-gray-300">Full Name</label>
                    <div className="relative">
                      <User className="absolute left-3.5 top-3.5 w-4.5 h-4.5 text-gray-400" />
                      <input
                        type="text"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="John Doe"
                        className="w-full pl-10 pr-4 py-3 bg-white dark:bg-black/50 border border-gray-200 dark:border-forest-950/20 rounded-xl focus:outline-none focus:border-forest-500 dark:text-white transition-colors"
                      />
                    </div>
                    {errors.name && <span className="text-xs text-rose-500 font-semibold">{errors.name}</span>}
                  </div>

                  {/* Email */}
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-gray-700 dark:text-gray-300">Email Address</label>
                    <div className="relative">
                      <Mail className="absolute left-3.5 top-3.5 w-4.5 h-4.5 text-gray-400" />
                      <input
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="john@example.com"
                        className="w-full pl-10 pr-4 py-3 bg-white dark:bg-black/50 border border-gray-200 dark:border-forest-950/20 rounded-xl focus:outline-none focus:border-forest-500 dark:text-white transition-colors"
                      />
                    </div>
                    {errors.email && <span className="text-xs text-rose-500 font-semibold">{errors.email}</span>}
                  </div>
                </div>

                {/* Phone */}
                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-700 dark:text-gray-300">Phone Number</label>
                  <div className="relative">
                    <Phone className="absolute left-3.5 top-3.5 w-4.5 h-4.5 text-gray-400" />
                    <input
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="+91 98765 43210"
                      className="w-full pl-10 pr-4 py-3 bg-white dark:bg-black/50 border border-gray-200 dark:border-forest-950/20 rounded-xl focus:outline-none focus:border-forest-500 dark:text-white transition-colors"
                    />
                  </div>
                  {errors.phone && <span className="text-xs text-rose-500 font-semibold">{errors.phone}</span>}
                </div>

                {/* Skills Checklist */}
                <div className="space-y-3">
                  <label className="text-sm font-bold text-gray-700 dark:text-gray-300 block">Areas of Interest</label>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                    {skillsList.map((skill) => {
                      const isChecked = formData.skills.includes(skill);
                      return (
                        <button
                          key={skill}
                          type="button"
                          onClick={() => handleCheckboxChange(skill)}
                          className={`flex items-center space-x-2.5 p-3.5 border rounded-xl text-left text-xs sm:text-sm font-medium transition-all ${
                            isChecked
                              ? 'bg-forest-500/10 border-forest-500 text-forest-600 dark:text-forest-400 font-semibold'
                              : 'bg-white dark:bg-black/50 border-gray-200 dark:border-forest-950/20 text-gray-500 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-black/60'
                          }`}
                        >
                          <div className={`w-4 h-4 border rounded-sm flex items-center justify-center shrink-0 ${
                            isChecked ? 'bg-forest-500 border-forest-500 text-white' : 'border-gray-300 dark:border-gray-700'
                          }`}>
                            {isChecked && <Check className="w-3 h-3 stroke-[3]" />}
                          </div>
                          <span>{skill}</span>
                        </button>
                      );
                    })}
                  </div>
                  {errors.skills && <span className="text-xs text-rose-500 font-semibold block pt-1">{errors.skills}</span>}
                </div>

                {/* Message / Motivation */}
                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-700 dark:text-gray-300">Motivation / Experience</label>
                  <div className="relative">
                    <FileText className="absolute left-3.5 top-3.5 w-4.5 h-4.5 text-gray-400" />
                    <textarea
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Tell us why you would like to join..."
                      rows={4}
                      className="w-full pl-10 pr-4 py-3 bg-white dark:bg-black/50 border border-gray-200 dark:border-forest-950/20 rounded-xl focus:outline-none focus:border-forest-500 dark:text-white transition-colors"
                    />
                  </div>
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  className="w-full py-4 bg-forest-600 hover:bg-forest-700 text-white font-bold rounded-2xl shadow-lg shadow-forest-600/25 hover:scale-101 transition-all duration-300 text-center flex items-center justify-center space-x-2"
                >
                  <Heart className="w-5 h-5 fill-current text-white border-none" />
                  <span>Submit Application</span>
                </button>
              </form>
            </motion.div>
          ) : (
            <motion.div
              key="success"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="max-w-md mx-auto text-center p-8 sm:p-12 rounded-3xl glass-panel border border-forest-500/20 space-y-6"
            >
              <div className="w-16 h-16 bg-forest-500/10 text-forest-500 rounded-full flex items-center justify-center mx-auto mb-4 border border-forest-500/20">
                <ShieldCheck className="w-8 h-8" />
              </div>
              <h2 className="text-2xl sm:text-3xl font-heading font-black text-gray-900 dark:text-white">
                Application Received!
              </h2>
              <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">
                Thank you for offering your time to **{formData.name}**. Your volunteer application for the **{formData.campaign}** has been registered in our database.
              </p>
              
              {user ? (
                <div className="p-4 rounded-xl bg-forest-500/5 border border-forest-500/10 text-xs sm:text-sm text-forest-600 dark:text-forest-400 font-semibold">
                  Check your activities log in your User Dashboard to track your credentials.
                </div>
              ) : (
                <div className="p-4 rounded-xl bg-amber-500/5 border border-amber-500/10 text-xs sm:text-sm text-amber-600 dark:text-amber-400 font-semibold">
                  Consider registering an account to keep track of your hours and earn volunteer badges.
                </div>
              )}

              <div className="flex flex-col gap-3">
                <button
                  onClick={() => setCurrentPage(user ? 'dashboard' : 'home')}
                  className="w-full py-3.5 bg-forest-600 hover:bg-forest-700 text-white rounded-xl font-bold shadow-md shadow-forest-600/10 transition-all text-sm"
                >
                  {user ? 'Go to Dashboard' : 'Back to Home'}
                </button>
                <button
                  onClick={handleReset}
                  className="w-full py-3.5 border border-gray-200 dark:border-forest-950/20 text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-black/50 rounded-xl font-bold transition-all text-sm"
                >
                  Apply for Another Campaign
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
