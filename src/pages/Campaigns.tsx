import React, { useState } from 'react';
import { useApp, type PageView } from '../context/AppContext';
import { motion } from 'framer-motion';
import { Search, MapPin, Heart, Users, Target } from 'lucide-react';

interface CampaignItem {
  id: string;
  title: string;
  category: 'forests' | 'oceans' | 'wildlife' | 'urban';
  desc: string;
  location: string;
  raised: number;
  goal: number;
  volunteers: number;
  imgGradient: string;
}

export const Campaigns: React.FC = () => {
  const { setCurrentPage } = useApp();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedFilter, setSelectedFilter] = useState<'all' | 'forests' | 'oceans' | 'wildlife' | 'urban'>('all');

  const campaigns: CampaignItem[] = [
    {
      id: 'western-ghats',
      title: "Western Ghats Reforestation",
      category: "forests",
      desc: "Planting native tree saplings to restore the highly biodiverse and degraded forest patches in the Western Ghats range, restoring biodiversity corridors.",
      location: "Western Ghats, Maharashtra, India",
      raised: 6400,
      goal: 15000,
      volunteers: 15,
      imgGradient: "from-emerald-800 to-green-950"
    },
    {
      id: 'indian-ocean',
      title: "Indian Ocean Coastal Cleanup",
      category: "oceans",
      desc: "Deploying reef cleanup teams to retrieve microplastics, ghost nets, and coastal waste from coastal reefs and beaches to protect marine fauna.",
      location: "Mumbai & Goa Coastlines, India",
      raised: 4800,
      goal: 10000,
      volunteers: 12,
      imgGradient: "from-blue-800 to-teal-950"
    },
    {
      id: 'begal-tiger',
      title: "Save the Royal Bengal Tiger",
      category: "wildlife",
      desc: "Funding wildlife trackers, local ranger patrols, and community advocacy programs to protect Royal Bengal Tigers in the mangrove reserve corridors.",
      location: "Sundarbans Tiger Reserve, West Bengal, India",
      raised: 3800,
      goal: 8000,
      volunteers: 11,
      imgGradient: "from-neutral-700 to-slate-900"
    },
    {
      id: 'urban-canopy',
      title: "Urban Green Canopy Drive",
      category: "urban",
      desc: "Greening metropolitan zones using the Miyawaki mini-forest methodology, planting native trees on highway corridors, parkways, and school rooftops.",
      location: "Delhi NCR & Bengaluru, India",
      raised: 3400,
      goal: 6000,
      volunteers: 10,
      imgGradient: "from-amber-800 to-emerald-950"
    }
  ];

  const handleAction = (page: PageView, campaignTitle: string) => {
    // Save chosen campaign title to session storage so registration/donation page can retrieve it
    sessionStorage.setItem('selectedCampaign', campaignTitle);
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const filteredCampaigns = campaigns.filter((c) => {
    const matchesSearch = c.title.toLowerCase().includes(searchTerm.toLowerCase()) || c.desc.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = selectedFilter === 'all' || c.category === selectedFilter;
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="relative pt-24 min-h-screen max-w-6xl mx-auto px-4 z-10">
      <div className="py-12 space-y-10">
        
        {/* Title Header */}
        <div className="text-center space-y-4">
          <span className="text-xs uppercase tracking-[0.25em] text-forest-600 dark:text-forest-400 font-bold">
            Take Action Today
          </span>
          <h1 className="text-4xl sm:text-5xl font-heading font-black text-gray-900 dark:text-white">
            Ongoing Campaigns
          </h1>
          <div className="w-16 h-1 bg-forest-500 mx-auto rounded-full" />
        </div>

        {/* Search and Filters bar */}
        <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
          {/* Search box */}
          <div className="relative w-full md:w-80">
            <Search className="absolute left-3.5 top-3 w-4.5 h-4.5 text-gray-400" />
            <input
              type="text"
              placeholder="Search campaigns..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 text-sm bg-white dark:bg-black/50 border border-gray-200 dark:border-forest-950/20 rounded-xl focus:outline-none focus:border-forest-500 dark:text-white transition-colors"
            />
          </div>

          {/* Filters */}
          <div className="flex flex-wrap gap-2 justify-center">
            {(['all', 'forests', 'oceans', 'wildlife', 'urban'] as const).map((filter) => (
              <button
                key={filter}
                onClick={() => setSelectedFilter(filter)}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold capitalize transition-all duration-300 ${
                  selectedFilter === filter
                    ? 'bg-forest-600 text-white shadow-md'
                    : 'bg-white/40 dark:bg-black/30 border border-gray-200 dark:border-forest-950/20 text-gray-600 dark:text-gray-400 hover:bg-white/60 dark:hover:bg-black/50'
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        {/* Campaigns Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredCampaigns.map((camp) => {
            const percentage = Math.min(Math.round((camp.raised / camp.goal) * 100), 100);
            return (
              <motion.div
                key={camp.id}
                layout
                whileHover={{ y: -4 }}
                className="rounded-3xl glass-card border border-white/40 dark:border-forest-900/10 overflow-hidden flex flex-col justify-between text-left"
              >
                <div>
                  {/* Decorative Gradient Block representing banner */}
                  <div className={`h-40 bg-gradient-to-br ${camp.imgGradient} relative p-6 flex flex-col justify-end text-white`}>
                    <div className="absolute top-4 right-4 px-3 py-1 rounded-full text-xs font-bold bg-white/20 backdrop-blur-md uppercase">
                      {camp.category}
                    </div>
                    <div className="flex items-center space-x-1.5 text-xs text-emerald-300 font-semibold mb-1">
                      <MapPin className="w-3.5 h-3.5" />
                      <span>{camp.location}</span>
                    </div>
                    <h3 className="text-xl sm:text-2xl font-heading font-black tracking-tight leading-tight">
                      {camp.title}
                    </h3>
                  </div>

                  {/* Campaign stats & content */}
                  <div className="p-6 space-y-6">
                    <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">
                      {camp.desc}
                    </p>

                    {/* Progress details */}
                    <div className="space-y-2">
                      <div className="flex justify-between items-center text-xs font-bold text-gray-500 dark:text-gray-400">
                        <div className="flex items-center space-x-1">
                          <Target className="w-3.5 h-3.5 text-forest-500" />
                          <span>Goal: ₹{camp.goal.toLocaleString()}</span>
                        </div>
                        <span className="text-forest-600 dark:text-forest-400">{percentage}%</span>
                      </div>
                      
                      {/* Bar indicator */}
                      <div className="w-full h-2 bg-gray-200 dark:bg-black/50 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-gradient-to-r from-forest-500 to-emerald-400 rounded-full"
                          style={{ width: `${percentage}%` }}
                        />
                      </div>

                      <div className="flex justify-between text-xs font-medium text-gray-400 pt-1">
                        <span>Raised: ₹{camp.raised.toLocaleString()}</span>
                        <span className="flex items-center gap-1">
                          <Users className="w-3.5 h-3.5 text-indigo-400" />
                          {camp.volunteers} Volunteers
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Actions bottom footer */}
                <div className="p-6 border-t border-gray-150 dark:border-forest-950/20 bg-gray-50/50 dark:bg-black/20 flex gap-4">
                  <button
                    onClick={() => handleAction('volunteer', camp.title)}
                    className="flex-1 py-3 text-center text-xs sm:text-sm font-bold border border-forest-500/30 text-forest-600 dark:text-forest-400 hover:bg-forest-500/10 rounded-xl transition-all"
                  >
                    Volunteer
                  </button>
                  <button
                    onClick={() => handleAction('donate', camp.title)}
                    className="flex-1 py-3 text-center text-xs sm:text-sm font-bold bg-forest-600 text-white hover:bg-forest-700 rounded-xl shadow-md shadow-forest-600/10 transition-all flex items-center justify-center space-x-2"
                  >
                    <Heart className="w-4 h-4 fill-current text-white border-none" />
                    <span>Donate</span>
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
