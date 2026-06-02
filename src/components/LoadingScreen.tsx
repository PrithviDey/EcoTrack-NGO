import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Leaf } from 'lucide-react';

const ECO_QUOTES = [
  "The Earth does not belong to us: we belong to the Earth.",
  "Planting a tree is planting a hope for future generations.",
  "Small acts, when multiplied by millions of people, can transform the world.",
  "In nature, nothing exists alone. Let's protect our shared home.",
  "The climate is changing, why aren't we?"
];

export const LoadingScreen: React.FC<{ onComplete: () => void }> = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [quoteIndex, setQuoteIndex] = useState(0);
  const [visible, setVisible] = useState(true);

  // Animate progress bar
  useEffect(() => {
    const duration = 2200; // 2.2 seconds loading
    const intervalTime = 30;
    const steps = duration / intervalTime;
    let stepCount = 0;

    const timer = setInterval(() => {
      stepCount++;
      const currentProgress = Math.min(Math.round((stepCount / steps) * 100), 100);
      setProgress(currentProgress);

      if (currentProgress >= 100) {
        clearInterval(timer);
        setTimeout(() => {
          setVisible(false);
          setTimeout(onComplete, 800); // trigger final callback after fadeout
        }, 300);
      }
    }, intervalTime);

    return () => clearInterval(timer);
  }, [onComplete]);

  // Rotate quotes every 700ms
  useEffect(() => {
    const interval = setInterval(() => {
      setQuoteIndex((prev) => (prev + 1) % ECO_QUOTES.length);
    }, 800);
    return () => clearInterval(interval);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: -20, transition: { duration: 0.6, ease: [0.76, 0, 0.24, 1] } }}
          className="fixed inset-0 z-9999 flex flex-col items-center justify-center bg-radial from-forest-950 via-black to-black text-white p-4"
        >
          {/* Main Logo Container */}
          <div className="relative flex flex-col items-center max-w-md w-full">
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: [0.8, 1.1, 1], opacity: 1 }}
              transition={{ duration: 1, ease: 'easeOut' }}
              className="relative p-6 bg-forest-950/40 rounded-full border border-forest-500/20 backdrop-blur-md mb-6"
            >
              <Leaf className="w-12 h-12 text-forest-400 animate-float" />
              <div className="absolute inset-0 rounded-full border border-emerald-500 animate-ping opacity-25" />
            </motion.div>

            {/* NGO Name */}
            <motion.h1
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-4xl md:text-5xl font-heading font-black tracking-tight bg-gradient-to-r from-forest-400 via-emerald-300 to-earth-400 bg-clip-text text-transparent mb-1"
            >
              EcoTrack
            </motion.h1>
            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.6 }}
              transition={{ delay: 0.5 }}
              className="text-xs tracking-[0.3em] uppercase text-forest-200 mb-8 font-semibold"
            >
              Protect • Restore • Sustain
            </motion.span>

            {/* Custom Progress Ring / Bar */}
            <div className="w-64 h-1.5 bg-forest-950/80 rounded-full overflow-hidden border border-forest-800/30 mb-4">
              <motion.div
                className="h-full bg-gradient-to-r from-forest-500 to-emerald-400"
                style={{ width: `${progress}%` }}
              />
            </div>
            
            <div className="text-forest-400 font-mono text-sm mb-12">
              {progress}%
            </div>

            {/* Rotating Quotes */}
            <div className="h-16 flex items-center justify-center text-center px-4">
              <AnimatePresence mode="wait">
                <motion.p
                  key={quoteIndex}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                  className="text-sm italic text-forest-200/80 max-w-sm"
                >
                  "{ECO_QUOTES[quoteIndex]}"
                </motion.p>
              </AnimatePresence>
            </div>
          </div>

          {/* Futuristic corner borders */}
          <div className="absolute top-8 left-8 w-8 h-8 border-t-2 border-l-2 border-forest-500/30" />
          <div className="absolute top-8 right-8 w-8 h-8 border-t-2 border-r-2 border-forest-500/30" />
          <div className="absolute bottom-8 left-8 w-8 h-8 border-b-2 border-l-2 border-forest-500/30" />
          <div className="absolute bottom-8 right-8 w-8 h-8 border-b-2 border-r-2 border-forest-500/30" />
        </motion.div>
      )}
    </AnimatePresence>
  );
};
