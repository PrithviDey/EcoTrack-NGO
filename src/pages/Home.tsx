import React, { useEffect, useState } from 'react';
import { useApp } from '../context/AppContext';
import { motion } from 'framer-motion';
import { Leaf, Users, ShieldAlert, Award, Globe, Heart, ArrowRight } from 'lucide-react';

// Reusable CountUp component for animating stats
const AnimatedCounter: React.FC<{ end: number; prefix?: string; suffix?: string; duration?: number }> = ({
  end,
  prefix = '',
  suffix = '',
  duration = 1.5,
}) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let startTime: number | null = null;

    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / (duration * 1000), 1);
      setCount(Math.floor(progress * end));

      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };

    requestAnimationFrame(animate);
  }, [end, duration]);

  return (
    <span>
      {prefix}
      {count.toLocaleString()}
      {suffix}
    </span>
  );
};

export const Home: React.FC = () => {
  const { setCurrentPage, dashboardStats } = useApp();

  const handleCTA = (page: 'volunteer' | 'donate') => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="relative pt-24 min-h-screen flex flex-col items-center">
      {/* Hero Section */}
      <div className="max-w-4xl mx-auto px-4 text-center mt-12 mb-16 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="p-8 sm:p-12 rounded-3xl bg-white/90 dark:bg-black/60 backdrop-blur-xl border border-white/40 dark:border-forest-950/10 space-y-6 shadow-2xl"
        >
          <div className="inline-flex items-center space-x-2 px-3 py-1.5 rounded-full border border-forest-500/20 bg-forest-500/10 text-forest-600 dark:text-forest-400 text-xs font-semibold uppercase tracking-wider">
            <Leaf className="w-3.5 h-3.5" />
            <span>Join the Green Revolution</span>
          </div>

          <h1 className="text-4xl sm:text-6xl md:text-7xl font-heading font-black tracking-tight leading-[1.05] text-gray-900 dark:text-white">
            Together We Can <br />
            <span className="bg-gradient-to-r from-forest-500 via-emerald-400 to-earth-400 bg-clip-text text-transparent glow-text">
              Restore Our Planet
            </span>
          </h1>

          <div className="w-16 h-1 bg-forest-500 mx-auto rounded-full" />

          <p className="max-w-2xl mx-auto text-base sm:text-lg text-gray-800 dark:text-gray-200 leading-relaxed font-medium">
            EcoTrack is leading the charge in reforestation across India, wildlife conservation, carbon footprint reduction, and climate action. Together, we are writing a greener future.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <button
              onClick={() => handleCTA('volunteer')}
              className="w-full sm:w-auto px-8 py-4 bg-forest-600 hover:bg-forest-700 text-white rounded-2xl font-bold shadow-lg shadow-forest-600/20 hover:shadow-xl hover:scale-102 transition-all duration-300 flex items-center justify-center space-x-2 group"
            >
              <span>Volunteer Now</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
            <button
              onClick={() => handleCTA('donate')}
              className="w-full sm:w-auto px-8 py-4 bg-white/80 dark:bg-forest-950/40 hover:bg-gray-50 dark:hover:bg-forest-900/40 text-forest-600 dark:text-forest-400 border border-forest-500/30 rounded-2xl font-bold backdrop-blur-md transition-all duration-300 flex items-center justify-center space-x-2"
            >
              <Heart className="w-4 h-4 fill-current text-rose-500 border-none" />
              <span>Donate Today</span>
            </button>
          </div>
        </motion.div>
      </div>

      {/* Animated Statistics Counters */}
      <div className="w-full max-w-6xl mx-auto px-4 mb-20 relative z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 p-6 sm:p-8 rounded-3xl bg-white/70 dark:bg-black/40 backdrop-blur-md border border-white/40 dark:border-forest-950/20 shadow-lg"
        >
          {/* Trees counter */}
          <div className="text-center p-4">
            <div className="flex justify-center mb-2">
              <Leaf className="w-6 h-6 text-forest-500" />
            </div>
            <div className="text-2xl sm:text-4xl font-heading font-black text-gray-900 dark:text-white mb-1">
              <AnimatedCounter end={dashboardStats.treesPlanted} suffix="+" />
            </div>
            <div className="text-xs sm:text-sm font-bold text-gray-700 dark:text-gray-300 uppercase tracking-wider">
              Trees Planted
            </div>
          </div>

          {/* Volunteers counter */}
          <div className="text-center p-4">
            <div className="flex justify-center mb-2">
              <Users className="w-6 h-6 text-indigo-500" />
            </div>
            <div className="text-2xl sm:text-4xl font-heading font-black text-gray-900 dark:text-white mb-1">
              <AnimatedCounter end={dashboardStats.volunteersCount} suffix="+" />
            </div>
            <div className="text-xs sm:text-sm font-bold text-gray-700 dark:text-gray-300 uppercase tracking-wider">
              Volunteers
            </div>
          </div>

          {/* Funds raised counter */}
          <div className="text-center p-4">
            <div className="flex justify-center mb-2">
              <Heart className="w-6 h-6 text-rose-500" />
            </div>
            <div className="text-2xl sm:text-4xl font-heading font-black text-gray-900 dark:text-white mb-1">
              <AnimatedCounter end={dashboardStats.fundsRaised} prefix="₹" suffix="+" />
            </div>
            <div className="text-xs sm:text-sm font-bold text-gray-700 dark:text-gray-300 uppercase tracking-wider">
              Funds Raised
            </div>
          </div>

          {/* Cities Reached */}
          <div className="text-center p-4">
            <div className="flex justify-center mb-2">
              <Globe className="w-6 h-6 text-amber-500" />
            </div>
            <div className="text-2xl sm:text-4xl font-heading font-black text-gray-900 dark:text-white mb-1">
              <AnimatedCounter end={dashboardStats.citiesReached} suffix="+" />
            </div>
            <div className="text-xs sm:text-sm font-bold text-gray-700 dark:text-gray-300 uppercase tracking-wider">
              Cities Reached
            </div>
          </div>
        </motion.div>
      </div>

      {/* Core Themes Preview Section */}
      <div className="w-full max-w-6xl mx-auto px-4 mb-16 relative z-10">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-heading font-bold text-gray-900 dark:text-white mb-3">
            Our Areas of Intervention
          </h2>
          <p className="max-w-lg mx-auto text-sm sm:text-base text-gray-700 dark:text-gray-300 font-medium">
            We focus on key environmental pillars to restore balance between humanity and nature.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <motion.div
            whileHover={{ y: -5 }}
            className="p-8 rounded-3xl bg-white/85 dark:bg-black/55 backdrop-blur-md border border-white/40 dark:border-forest-900/10 flex flex-col items-start text-left shadow-lg hover:border-forest-500/40 hover:shadow-xl transition-all duration-300"
          >
            <div className="p-3 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 rounded-2xl mb-5">
              <ShieldAlert className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-heading font-bold text-gray-900 dark:text-white mb-2">Wildlife Protection</h3>
            <p className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
              Defending endangered animals and restoring natural habitats from destruction and human encroachment.
            </p>
          </motion.div>

          <motion.div
            whileHover={{ y: -5 }}
            className="p-8 rounded-3xl bg-white/85 dark:bg-black/55 backdrop-blur-md border border-white/40 dark:border-forest-900/10 flex flex-col items-start text-left shadow-lg hover:border-forest-500/40 hover:shadow-xl transition-all duration-300"
          >
            <div className="p-3 bg-forest-500/10 text-forest-600 dark:text-forest-400 rounded-2xl mb-5">
              <Leaf className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-heading font-bold text-gray-900 dark:text-white mb-2">Reforestation</h3>
            <p className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
              Restoring degraded forests by planting native tree species to capture carbon and create oxygen ecosystems.
            </p>
          </motion.div>

          <motion.div
            whileHover={{ y: -5 }}
            className="p-8 rounded-3xl bg-white/85 dark:bg-black/55 backdrop-blur-md border border-white/40 dark:border-forest-900/10 flex flex-col items-start text-left shadow-lg hover:border-forest-500/40 hover:shadow-xl transition-all duration-300"
          >
            <div className="p-3 bg-amber-500/10 text-amber-600 dark:text-amber-400 rounded-2xl mb-5">
              <Award className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-heading font-bold text-gray-900 dark:text-white mb-2">Climate Education</h3>
            <p className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
              Empowering local communities and schools with waste management skills, cleanups, and sustainability knowledge.
            </p>
          </motion.div>
        </div>
      </div>
    </div>
  );
};
