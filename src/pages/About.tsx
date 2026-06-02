import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, HeartHandshake, Eye, Lightbulb, Users } from 'lucide-react';

export const About: React.FC = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
  };

  const values = [
    {
      icon: <Eye className="w-6 h-6 text-forest-500" />,
      title: "Transparency",
      desc: "We commit to complete openness in tracking financial contributions, volunteering efforts, and reporting actual impact metrics."
    },
    {
      icon: <HeartHandshake className="w-6 h-6 text-rose-500" />,
      title: "Collaboration",
      desc: "We partner with local communities, businesses, and governments to build solutions that respect cultural and regional contexts."
    },
    {
      icon: <Lightbulb className="w-6 h-6 text-amber-500" />,
      title: "Innovation",
      desc: "Leveraging technology, scientific research, and satellite modeling to optimize reforestation sites and species selections."
    },
    {
      icon: <Users className="w-6 h-6 text-indigo-500" />,
      title: "Inclusivity",
      desc: "Everyone has a role to play in environmental preservation. We provide open doors to volunteers, donors, and members alike."
    }
  ];

  return (
    <div className="relative pt-24 min-h-screen max-w-6xl mx-auto px-4 z-10">
      <motion.div
        initial="hidden"
        animate="visible"
        variants={containerVariants}
        className="space-y-16 py-12"
      >
        {/* Title Header */}
        <motion.div variants={itemVariants} className="text-center space-y-4">
          <span className="text-xs uppercase tracking-[0.25em] text-forest-600 dark:text-forest-400 font-bold">
            Who We Are
          </span>
          <h1 className="text-4xl sm:text-5xl font-heading font-black text-gray-900 dark:text-white">
            Our Story & Values
          </h1>
          <div className="w-16 h-1 bg-forest-500 mx-auto rounded-full" />
        </motion.div>

        {/* Narrative Card */}
        <motion.div
          variants={itemVariants}
          className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center p-8 sm:p-12 rounded-3xl glass-panel border border-white/20 dark:border-forest-950/20"
        >
          <div className="space-y-6 text-left">
            <h2 className="text-2xl sm:text-3xl font-heading font-bold text-gray-900 dark:text-white">
              Cultivating Hope Since 2018
            </h2>
            <p className="text-gray-600 dark:text-gray-300 leading-relaxed text-sm sm:text-base">
              EcoTrack started as a small local tree-planting club on a mission to restore a degraded creek basin. Recognizing that climate change requires coordinated action, we built EcoTrack into a tech-forward environmental organization dedicated to conserving India's precious ecosystems.
            </p>
            <p className="text-gray-600 dark:text-gray-300 leading-relaxed text-sm sm:text-base">
              Today, our programs integrate state-of-the-art satellite monitoring, community training, and local environmental education to ensure that every seed planted grows into a self-sustaining ecosystem.
            </p>
            <div className="flex items-center space-x-3 text-forest-600 dark:text-forest-400 font-bold text-sm">
              <ShieldCheck className="w-5 h-5 shrink-0" />
              <span>Certified NGO in India • Section 8 Registered Entity</span>
            </div>
          </div>

          {/* Mission & Vision Callouts */}
          <div className="space-y-6">
            <div className="p-6 rounded-2xl bg-forest-500/5 dark:bg-forest-500/10 border border-forest-500/20 text-left">
              <h3 className="text-lg font-heading font-bold text-forest-700 dark:text-forest-400 mb-2">Our Mission</h3>
              <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
                To combat ecological degradation, mitigate carbon footprints, and preserve India's rich biodiversity through localized reforestation campaigns and scientific environmental protection.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-earth-500/5 dark:bg-earth-500/10 border border-earth-500/20 text-left">
              <h3 className="text-lg font-heading font-bold text-earth-700 dark:text-earth-400 mb-2">Our Vision</h3>
              <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
                A carbon-balanced, bio-diverse world where future generations inherit healthy, flourishing, and sustainable terrestrial and marine ecosystems.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Core Values Section */}
        <motion.div variants={itemVariants} className="space-y-8">
          <div className="text-center">
            <h2 className="text-2xl sm:text-3xl font-heading font-bold text-gray-900 dark:text-white">
              The Principles That Guide Us
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((val, idx) => (
              <motion.div
                key={idx}
                whileHover={{ y: -5 }}
                className="p-6 sm:p-8 rounded-2xl glass-card text-left flex flex-col justify-between"
              >
                <div>
                  <div className="p-3 bg-gray-100 dark:bg-black/45 rounded-xl inline-block mb-4">
                    {val.icon}
                  </div>
                  <h3 className="text-lg font-heading font-bold text-gray-900 dark:text-white mb-2">
                    {val.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 leading-relaxed">
                    {val.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
};
