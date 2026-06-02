import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Maximize2, X, ChevronLeft, ChevronRight, Filter } from 'lucide-react';

interface GalleryItem {
  id: number;
  title: string;
  category: 'forests' | 'oceans' | 'wildlife' | 'cleanups';
  description: string;
  svgPath: React.ReactNode;
  bgGradient: string;
}

export const Gallery: React.FC = () => {
  const [selectedFilter, setSelectedFilter] = useState<'all' | 'forests' | 'oceans' | 'wildlife' | 'cleanups'>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const galleryItems: GalleryItem[] = [
    {
      id: 0,
      title: "Western Ghats Reforestation",
      category: "forests",
      description: "Young saplings planted by our volunteers in Western Ghats, Maharashtra, helping recover native tropical tree canopy.",
      bgGradient: "from-emerald-600 to-teal-800",
      svgPath: (
        <svg viewBox="0 0 100 100" className="w-full h-full opacity-40">
          <path d="M10,90 Q30,60 50,90 T90,90 M30,90 Q50,40 70,90" fill="none" stroke="#fff" strokeWidth="2" />
          <circle cx="50" cy="30" r="10" fill="#fff" />
        </svg>
      )
    },
    {
      id: 1,
      title: "Indian Ocean Coastal Cleanup",
      category: "cleanups",
      description: "Over 500 lbs of plastic bottles and discarded ghost fishing nets cleared from Goa coastline reef structures.",
      bgGradient: "from-cyan-600 to-blue-800",
      svgPath: (
        <svg viewBox="0 0 100 100" className="w-full h-full opacity-40">
          <path d="M10,50 C20,40 30,60 40,50 C50,40 60,60 70,50 C80,40 90,60 100,50 L100,100 L0,100 Z" fill="#fff" />
        </svg>
      )
    },
    {
      id: 2,
      title: "Olive Ridley Turtle Release",
      category: "wildlife",
      description: "Hatchling release protection program in Rushikulya, Odisha, successfully guiding over 200 Olive Ridley turtles to the sea.",
      bgGradient: "from-teal-600 to-emerald-800",
      svgPath: (
        <svg viewBox="0 0 100 100" className="w-full h-full opacity-40">
          <ellipse cx="50" cy="50" rx="20" ry="15" fill="none" stroke="#fff" strokeWidth="2" />
          <circle cx="75" cy="50" r="6" fill="#fff" />
          <path d="M40,30 L30,20 M40,70 L30,80 M60,30 L70,20 M60,70 L70,80" stroke="#fff" strokeWidth="2" />
        </svg>
      )
    },
    {
      id: 3,
      title: "Western Himalayas Monitoring",
      category: "forests",
      description: "Rangers checking camera traps installed in snow leopard corridors in Hemis National Park, Ladakh, India.",
      bgGradient: "from-emerald-800 to-slate-900",
      svgPath: (
        <svg viewBox="0 0 100 100" className="w-full h-full opacity-40">
          <polygon points="10,90 50,20 90,90" fill="none" stroke="#fff" strokeWidth="2" />
          <polygon points="30,90 60,40 90,90" fill="none" stroke="#fff" strokeWidth="2" />
        </svg>
      )
    },
    {
      id: 4,
      title: "Lakshadweep Coral Planting",
      category: "oceans",
      description: "Attaching coral fragments to nursery grids on degraded reef structures in Lakshadweep to stimulate lagoon biodiversity.",
      bgGradient: "from-blue-700 to-indigo-900",
      svgPath: (
        <svg viewBox="0 0 100 100" className="w-full h-full opacity-40">
          <path d="M50,90 L50,50 M50,70 L30,60 M50,60 L70,50 M30,60 L20,70 M70,50 L80,60" stroke="#fff" strokeWidth="3" strokeLinecap="round" />
        </svg>
      )
    },
    {
      id: 5,
      title: "Miyawaki Seedling Exchange",
      category: "cleanups",
      description: "Distributing 1,200 native tree seedlings to residents in Delhi NCR and Bengaluru to build pocket mini-forests.",
      bgGradient: "from-amber-600 to-orange-800",
      svgPath: (
        <svg viewBox="0 0 100 100" className="w-full h-full opacity-40">
          <rect x="40" y="70" width="20" height="20" fill="none" stroke="#fff" strokeWidth="2" />
          <path d="M50,70 Q40,40 50,20 Q60,40 50,70" fill="none" stroke="#fff" strokeWidth="2" />
        </svg>
      )
    }
  ];

  const filteredItems = galleryItems.filter((item) => {
    return selectedFilter === 'all' || item.category === selectedFilter;
  });

  const handlePrev = () => {
    if (lightboxIndex === null) return;
    setLightboxIndex((prev) => {
      if (prev === null) return null;
      return prev === 0 ? filteredItems.length - 1 : prev - 1;
    });
  };

  const handleNext = () => {
    if (lightboxIndex === null) return;
    setLightboxIndex((prev) => {
      if (prev === null) return null;
      return prev === filteredItems.length - 1 ? 0 : prev + 1;
    });
  };

  const currentLightboxItem = lightboxIndex !== null ? filteredItems[lightboxIndex] : null;

  return (
    <div className="relative pt-24 min-h-screen max-w-6xl mx-auto px-4 z-10">
      <div className="py-12 space-y-10">
        
        {/* Title Header */}
        <div className="text-center space-y-4">
          <span className="text-xs uppercase tracking-[0.25em] text-forest-600 dark:text-forest-400 font-bold">
            Moments in Action
          </span>
          <h1 className="text-4xl sm:text-5xl font-heading font-black text-gray-900 dark:text-white">
            Project Gallery
          </h1>
          <div className="w-16 h-1 bg-forest-500 mx-auto rounded-full" />
        </div>

        {/* Filter bar */}
        <div className="flex flex-wrap gap-2 justify-center items-center">
          <Filter className="w-4 h-4 text-gray-400 mr-1 hidden sm:block" />
          {(['all', 'forests', 'oceans', 'wildlife', 'cleanups'] as const).map((filter) => (
            <button
              key={filter}
              onClick={() => {
                setSelectedFilter(filter);
                setLightboxIndex(null);
              }}
              className={`px-4.5 py-2 rounded-xl text-xs sm:text-sm font-semibold capitalize transition-all duration-300 ${
                selectedFilter === filter
                  ? 'bg-forest-600 text-white shadow-md'
                  : 'bg-white/40 dark:bg-black/30 border border-gray-250 dark:border-forest-950/20 text-gray-600 dark:text-gray-400 hover:bg-white/60 dark:hover:bg-black/50'
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        {/* Masonry / Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item, idx) => (
            <motion.div
              key={item.id}
              layout
              whileHover={{ scale: 1.02 }}
              onClick={() => setLightboxIndex(idx)}
              className="relative rounded-3xl overflow-hidden cursor-pointer shadow-md group h-64 border border-white/20 dark:border-forest-900/10"
            >
              {/* Card Banner */}
              <div className={`absolute inset-0 bg-gradient-to-br ${item.bgGradient} p-6 flex flex-col justify-between text-white`}>
                <div className="flex justify-between items-start">
                  <span className="px-2.5 py-0.5 bg-white/25 backdrop-blur-md rounded-full text-xxs font-bold uppercase tracking-wider">
                    {item.category}
                  </span>
                  <div className="p-2 bg-white/10 opacity-0 group-hover:opacity-100 rounded-xl transition-opacity">
                    <Maximize2 className="w-4 h-4 text-white" />
                  </div>
                </div>

                <div className="absolute inset-0 flex items-center justify-center pointer-events-none p-4">
                  {item.svgPath}
                </div>

                <div className="relative z-10">
                  <h3 className="font-heading font-black text-lg sm:text-xl truncate mb-1">
                    {item.title}
                  </h3>
                  <p className="text-xxs sm:text-xs text-white/80 line-clamp-2 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {currentLightboxItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-99999 bg-black/90 backdrop-blur-md flex flex-col items-center justify-center p-4 sm:p-6"
          >
            {/* Close Button */}
            <button
              onClick={() => setLightboxIndex(null)}
              className="absolute top-6 right-6 p-3 bg-white/10 hover:bg-white/20 text-white rounded-full transition-colors z-50"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Lightbox Container */}
            <div className="relative w-full max-w-4xl flex flex-col items-center gap-6">
              
              {/* Media slider block */}
              <div className="relative w-full flex items-center justify-between">
                {/* Prev */}
                <button
                  onClick={handlePrev}
                  className="p-3 bg-white/10 hover:bg-white/20 text-white rounded-full transition-colors shrink-0 mr-4"
                >
                  <ChevronLeft className="w-6 h-6" />
                </button>

                {/* Display Area */}
                <div className={`w-full max-w-2xl h-80 sm:h-96 rounded-3xl bg-gradient-to-br ${currentLightboxItem.bgGradient} relative flex items-center justify-center text-white overflow-hidden p-8 border border-white/10 shadow-2xl`}>
                  <div className="absolute inset-0 flex items-center justify-center p-12">
                    {currentLightboxItem.svgPath}
                  </div>
                  <div className="relative z-10 text-center space-y-4">
                    <span className="px-3.5 py-1 bg-white/20 backdrop-blur-md rounded-full text-xs font-bold uppercase tracking-wider">
                      {currentLightboxItem.category}
                    </span>
                    <h3 className="font-heading font-black text-2xl sm:text-4xl">
                      {currentLightboxItem.title}
                    </h3>
                  </div>
                </div>

                {/* Next */}
                <button
                  onClick={handleNext}
                  className="p-3 bg-white/10 hover:bg-white/20 text-white rounded-full transition-colors shrink-0 ml-4"
                >
                  <ChevronRight className="w-6 h-6" />
                </button>
              </div>

              {/* Text Description Box */}
              <div className="max-w-2xl text-center space-y-3 text-white px-4">
                <p className="text-sm sm:text-base text-gray-300 leading-relaxed">
                  {currentLightboxItem.description}
                </p>
                <div className="text-xs text-gray-500 font-semibold font-mono">
                  Image {lightboxIndex! + 1} of {filteredItems.length}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
