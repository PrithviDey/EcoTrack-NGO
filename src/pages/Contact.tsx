import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send, HelpCircle } from 'lucide-react';

interface HubLocation {
  name: string;
  phone: string;
  email: string;
  address: string;
  coords: { x: number; y: number };
}

export const Contact: React.FC = () => {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);
  const [activeHub, setActiveHub] = useState<number>(0);

  const locations: HubLocation[] = [
    {
      name: "National HQ (Kolkata)",
      phone: "+91 62917 78085",
      email: "prithvi2005dey@gmail.com",
      address: "Mahesh, Shrirampur, Kolkata, 712250",
      coords: { x: 260, y: 110 }
    },
    {
      name: "West India Office (Mumbai)",
      phone: "+91 22 3456 7890",
      email: "mumbai@ecotrackngo.org.in",
      address: "Level 11, Coastal Tower, Nariman Point, Mumbai, Maharashtra 400021",
      coords: { x: 120, y: 120 }
    },
    {
      name: "South India Office (Bengaluru)",
      phone: "+91 80 2345 6789",
      email: "blr@ecotrackngo.org.in",
      address: "Level 4, Green Tower, Koramangala, Bengaluru, Karnataka 560095",
      coords: { x: 160, y: 165 }
    }
  ];

  const validateForm = () => {
    const err: Record<string, string> = {};
    if (!formData.name.trim()) err.name = "Full name is required";
    if (!formData.email.trim() || !formData.email.includes('@')) err.email = "Valid email is required";
    if (!formData.subject.trim()) err.subject = "Subject is required";
    if (!formData.message.trim()) err.message = "Message content is required";

    setErrors(err);
    return Object.keys(err).length === 0;
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setSubmitted(true);
    setFormData({ name: '', email: '', subject: '', message: '' });
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="relative pt-24 min-h-screen max-w-6xl mx-auto px-4 z-10"
    >
      <div className="py-12 space-y-12">
        
        {/* Title Header */}
        <div className="text-center space-y-4">
          <span className="text-xs uppercase tracking-[0.25em] text-forest-600 dark:text-forest-400 font-bold">
            Get in Touch
          </span>
          <h1 className="text-4xl sm:text-5xl font-heading font-black text-gray-900 dark:text-white">
            Contact EcoTrack
          </h1>
          <div className="w-16 h-1 bg-forest-500 mx-auto rounded-full" />
        </div>

        {/* Info Grid & Form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Form (7 Cols) */}
          <div className="lg:col-span-7 p-6 sm:p-8 rounded-3xl glass-panel border border-white/20 dark:border-forest-950/20 text-left">
            <h2 className="text-xl sm:text-2xl font-heading font-bold text-gray-900 dark:text-white mb-6">
              Send Us a Message
            </h2>

            <form onSubmit={handleContactSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Name */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-gray-500 dark:text-gray-400">Full Name</label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="John Doe"
                    className="w-full px-4 py-2.5 text-sm bg-white dark:bg-black/50 border border-gray-200 dark:border-forest-950/20 rounded-xl focus:outline-none focus:border-forest-500 dark:text-white transition-colors"
                  />
                  {errors.name && <span className="text-xxs text-rose-500 font-semibold">{errors.name}</span>}
                </div>

                {/* Email */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-gray-500 dark:text-gray-400">Email Address</label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="john@example.com"
                    className="w-full px-4 py-2.5 text-sm bg-white dark:bg-black/50 border border-gray-200 dark:border-forest-950/20 rounded-xl focus:outline-none focus:border-forest-500 dark:text-white transition-colors"
                  />
                  {errors.email && <span className="text-xxs text-rose-500 font-semibold">{errors.email}</span>}
                </div>
              </div>

              {/* Subject */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-gray-500 dark:text-gray-400">Subject</label>
                <input
                  type="text"
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  placeholder="Inquiry about reforestation campaigns"
                  className="w-full px-4 py-2.5 text-sm bg-white dark:bg-black/50 border border-gray-200 dark:border-forest-950/20 rounded-xl focus:outline-none focus:border-forest-500 dark:text-white transition-colors"
                />
                {errors.subject && <span className="text-xxs text-rose-500 font-semibold">{errors.subject}</span>}
              </div>

              {/* Message */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-gray-500 dark:text-gray-400">Message Details</label>
                <textarea
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Provide detailed feedback or questions..."
                  rows={5}
                  className="w-full px-4 py-2.5 text-sm bg-white dark:bg-black/50 border border-gray-200 dark:border-forest-950/20 rounded-xl focus:outline-none focus:border-forest-500 dark:text-white transition-colors"
                />
                {errors.message && <span className="text-xxs text-rose-500 font-semibold">{errors.message}</span>}
              </div>

              <button
                type="submit"
                className="w-full py-3.5 bg-forest-600 hover:bg-forest-700 text-white font-bold rounded-xl shadow-md shadow-forest-600/10 hover:scale-101 transition-all flex items-center justify-center space-x-2"
              >
                <Send className="w-4 h-4" />
                <span>Submit Inquiry</span>
              </button>

              {submitted && (
                <div className="p-3 bg-emerald-500/10 border border-emerald-500/20 text-xs font-bold text-emerald-600 dark:text-emerald-400 rounded-xl text-center">
                  Thank you! Your message has been sent successfully. 🌱
                </div>
              )}
            </form>
          </div>

          {/* Right Column: Address and Interactive Map (5 Cols) */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
            {/* Interactive Vector Map */}
            <div className="p-5 rounded-3xl glass-panel border border-white/20 dark:border-forest-950/20 space-y-4">
              <h3 className="text-sm font-bold text-gray-700 dark:text-gray-300 text-left">Click a node to view Hub details:</h3>
              <div className="relative w-full h-40 bg-forest-500/5 dark:bg-black/50 border border-forest-500/10 rounded-2xl overflow-hidden neon-grid">
                <svg viewBox="0 0 450 200" className="w-full h-full">
                  {locations.map((loc, idx) => {
                    const isActive = activeHub === idx;
                    return (
                      <g key={idx}>
                        <circle
                          cx={loc.coords.x}
                          cy={loc.coords.y}
                          r={isActive ? 12 : 7}
                          className={`cursor-pointer transition-all duration-300 ${
                            isActive ? 'fill-amber-500/25 stroke-amber-500 stroke-2' : 'fill-forest-500/20 stroke-forest-500 stroke-[1.5] hover:fill-amber-500/50'
                          }`}
                          onClick={() => setActiveHub(idx)}
                        />
                        <circle
                          cx={loc.coords.x}
                          cy={loc.coords.y}
                          r={isActive ? 5 : 3.5}
                          fill={isActive ? '#f59e0b' : '#10b981'}
                        />
                      </g>
                    );
                  })}
                </svg>
              </div>

              {/* Selected Hub info */}
              <div className="p-4 rounded-2xl bg-forest-500/5 dark:bg-black/45 border border-forest-500/10 text-left space-y-3.5">
                <h4 className="font-heading font-black text-forest-700 dark:text-forest-400 text-sm">
                  {locations[activeHub].name}
                </h4>
                <div className="space-y-2 text-xs font-semibold text-gray-500 dark:text-gray-400">
                  <div className="flex items-start gap-2">
                    <MapPin className="w-4 h-4 text-forest-500 shrink-0 mt-0.5" />
                    <span>{locations[activeHub].address}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Phone className="w-4 h-4 text-forest-500 shrink-0" />
                    <span>{locations[activeHub].phone}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Mail className="w-4 h-4 text-forest-500 shrink-0" />
                    <span>{locations[activeHub].email}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Help / FAQ notice */}
            <div className="p-6 rounded-3xl glass-panel border border-white/20 dark:border-forest-950/20 text-left flex items-start space-x-3.5">
              <div className="p-2 bg-indigo-500/10 text-indigo-500 rounded-xl shrink-0 mt-1">
                <HelpCircle className="w-5 h-5" />
              </div>
              <div className="space-y-1">
                <h3 className="font-heading font-bold text-gray-900 dark:text-white text-sm">Need immediate support?</h3>
                <p className="text-xxs sm:text-xs text-gray-500 dark:text-gray-400 leading-relaxed">
                  For emergency volunteering reports, donor refund claims, or media kit inquiries, contact our media coordinator at press@ecotrackngo.org.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};
