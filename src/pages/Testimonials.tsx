import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Quote, ChevronLeft, ChevronRight, Star } from 'lucide-react';

interface TestimonialItem {
  name: string;
  role: string;
  location: string;
  quote: string;
  stars: number;
  avatarChar: string;
  avatarColor: string;
}

export const Testimonials: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const testimonials: TestimonialItem[] = [
    {
      name: "Dr. Aranya Sen",
      role: "Ecologist & Climate Researcher",
      location: "Kolkata, India",
      quote: "EcoTrack's scientific approach to tree planting, prioritizing species richness and tracking sapling growth in the Western Ghats range using coordinate satellite data, makes them a model for modern ecological preservation in India.",
      stars: 5,
      avatarChar: "A",
      avatarColor: "bg-emerald-500 text-white"
    },
    {
      name: "Mahesh Shinde",
      role: "Lead Volunteer Coordinator",
      location: "Goa, India",
      quote: "Organizing coastal cleanup drives with EcoTrack has transformed our shores. The portal helps our local teams coordinate, log hours, and easily check our regional plastic recovery counts.",
      stars: 5,
      avatarChar: "M",
      avatarColor: "bg-blue-500 text-white"
    },
    {
      name: "Rajesh Gupta",
      role: "Corporate Sustainability Director",
      location: "Mumbai, India",
      quote: "The complete financial transparency displayed on EcoTrack's Impact Dashboard gives us total peace of mind. We can see precisely how our donations translate into acreage protected in the Sundarbans.",
      stars: 5,
      avatarChar: "R",
      avatarColor: "bg-amber-500 text-white"
    }
  ];

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
  };

  const current = testimonials[currentIndex];

  return (
    <div className="relative pt-24 min-h-screen max-w-4xl mx-auto px-4 z-10">
      <div className="py-12 space-y-12">
        
        {/* Title Header */}
        <div className="text-center space-y-4">
          <span className="text-xs uppercase tracking-[0.25em] text-forest-600 dark:text-forest-400 font-bold">
            Voices of Change
          </span>
          <h1 className="text-4xl sm:text-5xl font-heading font-black text-gray-900 dark:text-white">
            Community Testimonials
          </h1>
          <div className="w-16 h-1 bg-forest-500 mx-auto rounded-full" />
        </div>

        {/* Carousel Slider Block */}
        <div className="relative flex items-center justify-between">
          {/* Left Arrow */}
          <button
            onClick={handlePrev}
            className="p-3 bg-white/40 dark:bg-black/30 border border-gray-250 dark:border-forest-950/20 hover:bg-forest-500/10 text-gray-700 dark:text-gray-300 rounded-full transition-all shrink-0 mr-2 sm:mr-4"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          {/* Slide Window */}
          <div className="w-full min-h-[320px] flex items-center justify-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.35 }}
                className="w-full p-8 sm:p-12 rounded-3xl glass-panel border border-white/20 dark:border-forest-950/20 text-center flex flex-col items-center justify-between space-y-6"
              >
                {/* Quotation icon */}
                <div className="p-3 bg-forest-500/10 text-forest-500 rounded-2xl">
                  <Quote className="w-6 h-6 rotate-180" />
                </div>

                {/* Stars */}
                <div className="flex space-x-1 justify-center">
                  {Array.from({ length: current.stars }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400 stroke-amber-400" />
                  ))}
                </div>

                {/* Quote Text */}
                <p className="text-base sm:text-lg text-gray-700 dark:text-gray-250 italic leading-relaxed max-w-2xl">
                  "{current.quote}"
                </p>

                {/* Profile Card */}
                <div className="flex flex-col sm:flex-row items-center gap-3">
                  {/* Avatar circle */}
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center font-heading font-black text-lg shadow-sm shrink-0 ${current.avatarColor}`}>
                    {current.avatarChar}
                  </div>
                  <div className="text-center sm:text-left">
                    <h3 className="font-heading font-bold text-gray-900 dark:text-white text-base">
                      {current.name}
                    </h3>
                    <div className="text-xs text-gray-400">
                      {current.role} • <span className="font-medium text-forest-600 dark:text-forest-400">{current.location}</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Right Arrow */}
          <button
            onClick={handleNext}
            className="p-3 bg-white/40 dark:bg-black/30 border border-gray-250 dark:border-forest-950/20 hover:bg-forest-500/10 text-gray-700 dark:text-gray-300 rounded-full transition-all shrink-0 ml-2 sm:ml-4"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        {/* Bullet indicators */}
        <div className="flex justify-center space-x-2 pt-2">
          {testimonials.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentIndex(idx)}
              className={`w-2.5 h-2.5 rounded-full transition-all ${
                currentIndex === idx ? 'bg-forest-500 w-6' : 'bg-gray-300 dark:bg-forest-950'
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
};
