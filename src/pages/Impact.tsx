import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { motion } from 'framer-motion';
import { Leaf, Award, Users, MapPin } from 'lucide-react';

export const Impact: React.FC = () => {
  const { dashboardStats } = useApp();
  const [activeTooltip, setActiveTooltip] = useState<string | null>(null);

  // Custom SVG Chart Data (scaled realistically for a newly started NGO in India)
  const carbonHistory = [
    { month: "Jan", co2: 0.5 },
    { month: "Feb", co2: 1.2 },
    { month: "Mar", co2: 1.8 },
    { month: "Apr", co2: 2.4 },
    { month: "May", co2: 3.0 },
    { month: "Jun", co2: 3.5 }
  ];

  const fundsHistory = [
    { month: "Jan", funds: 2500 },
    { month: "Feb", funds: 5800 },
    { month: "Mar", funds: 9600 },
    { month: "Apr", funds: 12800 },
    { month: "May", funds: 16000 },
    { month: "Jun", funds: 18400 }
  ];

  const projectDistribution = [
    { category: "Western Ghats Reforestation", percentage: 40, trees: "61", color: "#10b981" },
    { category: "Indian Ocean Coastline", percentage: 25, trees: "38", color: "#06b6d4" },
    { category: "Sundarbans Mangrove Protection", percentage: 20, trees: "31", color: "#6366f1" },
    { category: "Urban Green Canopy Drive", percentage: 15, trees: "24", color: "#f59e0b" }
  ];

  const regionalHubs = [
    { name: "North India Hub (Delhi NCR)", coords: { x: 180, y: 60 }, volunteers: 10 },
    { name: "West India Hub (Mumbai & Goa)", coords: { x: 120, y: 120 }, volunteers: 12 },
    { name: "South India Hub (Bengaluru & Western Ghats)", coords: { x: 160, y: 165 }, volunteers: 15 },
    { name: "East India Hub (Sundarbans & Kolkata)", coords: { x: 260, y: 110 }, volunteers: 5 },
    { name: "Northeast India Hub (Assam)", coords: { x: 320, y: 90 }, volunteers: 3 },
    { name: "Central India Hub (Madhya Pradesh)", coords: { x: 190, y: 110 }, volunteers: 3 }
  ];

  // SVG Area Chart parameters
  const chartWidth = 500;
  const chartHeight = 200;
  const padding = 30;

  // Scale calculations for Carbon Offset Area Chart
  const getCarbonCoords = () => {
    const pointsCount = carbonHistory.length;
    const xInterval = (chartWidth - padding * 2) / (pointsCount - 1);
    const maxVal = 5;
    
    return carbonHistory.map((item, idx) => {
      const x = padding + idx * xInterval;
      const y = chartHeight - padding - (item.co2 / maxVal) * (chartHeight - padding * 2);
      return { x, y, label: item.month, val: item.co2 };
    });
  };

  const carbonPoints = getCarbonCoords();
  const carbonPath = carbonPoints.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ');
  const carbonAreaPath = `${carbonPath} L ${carbonPoints[carbonPoints.length - 1].x} ${chartHeight - padding} L ${carbonPoints[0].x} ${chartHeight - padding} Z`;

  // Scale calculations for Funds Bar Chart
  const maxFundsVal = 20000;
  const barWidth = 30;
  const barGap = 35;

  return (
    <div className="relative pt-24 min-h-screen max-w-6xl mx-auto px-4 z-10">
      <div className="py-12 space-y-12">
        
        {/* Title Header */}
        <div className="text-center space-y-4">
          <span className="text-xs uppercase tracking-[0.25em] text-forest-600 dark:text-forest-400 font-bold">
            Real Analytics
          </span>
          <h1 className="text-4xl sm:text-5xl font-heading font-black text-gray-900 dark:text-white">
            Impact Dashboard
          </h1>
          <div className="w-16 h-1 bg-forest-500 mx-auto rounded-full" />
        </div>

        {/* Global Summary Stats cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div className="p-6 rounded-2xl glass-card flex items-center space-x-4">
            <div className="p-3.5 bg-forest-500/10 text-forest-600 dark:text-forest-400 rounded-xl">
              <Leaf className="w-6 h-6 animate-float" />
            </div>
            <div className="text-left">
              <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Total CO2 Mitigated</span>
              <div className="text-2xl font-black font-heading text-gray-900 dark:text-white mt-0.5">
                {dashboardStats.carbonOffset} Tons
              </div>
            </div>
          </div>

          <div className="p-6 rounded-2xl glass-card flex items-center space-x-4">
            <div className="p-3.5 bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 rounded-xl">
              <Users className="w-6 h-6" />
            </div>
            <div className="text-left">
              <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Active Volunteers</span>
              <div className="text-2xl font-black font-heading text-gray-900 dark:text-white mt-0.5">
                {dashboardStats.volunteersCount.toLocaleString()}
              </div>
            </div>
          </div>

          <div className="p-6 rounded-2xl glass-card flex items-center space-x-4">
            <div className="p-3.5 bg-rose-500/10 text-rose-600 dark:text-rose-400 rounded-xl">
              <Award className="w-6 h-6" />
            </div>
            <div className="text-left">
              <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Trees In Safe Growth</span>
              <div className="text-2xl font-black font-heading text-gray-900 dark:text-white mt-0.5">
                {dashboardStats.treesPlanted.toLocaleString()}
              </div>
            </div>
          </div>
        </div>

        {/* Chart Rows */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          
          {/* Chart 1: Carbon Offset (Area) */}
          <div className="p-6 sm:p-8 rounded-3xl glass-panel border border-white/20 dark:border-forest-950/20 text-left space-y-4">
            <h2 className="text-xl font-heading font-bold text-gray-900 dark:text-white">
              Carbon Offset Growth (Tons CO2)
            </h2>
            <div className="w-full overflow-hidden">
              <svg viewBox={`0 0 ${chartWidth} ${chartHeight}`} className="w-full h-auto">
                <defs>
                  <linearGradient id="areaGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#10b981" stopOpacity="0.3" />
                    <stop offset="100%" stopColor="#10b981" stopOpacity="0.0" />
                  </linearGradient>
                </defs>
                {/* Horizontal gridlines */}
                {[0, 1, 2, 3, 4, 5].map((val) => {
                  const y = chartHeight - padding - (val / 5) * (chartHeight - padding * 2);
                  return (
                    <g key={val} className="opacity-10 dark:opacity-5">
                      <line x1={padding} y1={y} x2={chartWidth - padding} y2={y} stroke="#10b981" strokeWidth="1" />
                      <text x={padding - 5} y={y + 4} textAnchor="end" fontSize="10" fill="#fff" className="font-mono">{val}</text>
                    </g>
                  );
                })}

                {/* Filled Area */}
                <motion.path
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 1.2 }}
                  d={carbonAreaPath}
                  fill="url(#areaGrad)"
                />

                {/* Drawn path line */}
                <motion.path
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 1.2 }}
                  d={carbonPath}
                  fill="none"
                  stroke="#10b981"
                  strokeWidth="3.5"
                />

                {/* Dots along path */}
                {carbonPoints.map((pt, idx) => (
                  <circle
                    key={idx}
                    cx={pt.x}
                    cy={pt.y}
                    r="5"
                    fill="#10b981"
                    className="cursor-pointer hover:r-7 transition-all"
                    onMouseEnter={() => setActiveTooltip(`carbon-${idx}`)}
                    onMouseLeave={() => setActiveTooltip(null)}
                  />
                ))}

                {/* Labels */}
                {carbonPoints.map((pt, idx) => (
                  <text
                    key={idx}
                    x={pt.x}
                    y={chartHeight - padding + 15}
                    textAnchor="middle"
                    fontSize="10"
                    fill="currentColor"
                    className="text-gray-500 dark:text-gray-400 font-bold"
                  >
                    {pt.label}
                  </text>
                ))}
              </svg>
            </div>
            
            {/* Legend / Info */}
            <div className="flex justify-between items-center text-xs font-semibold text-gray-400">
              <span>Cumulative carbon offsets recorded across global initiatives.</span>
              {activeTooltip && activeTooltip.startsWith('carbon-') && (
                <span className="text-forest-600 dark:text-forest-400 font-bold font-heading">
                  {carbonPoints[parseInt(activeTooltip.split('-')[1])].val} Tons CO2
                </span>
              )}
            </div>
          </div>

          {/* Chart 2: Funds Raised (Bar) */}
          <div className="p-6 sm:p-8 rounded-3xl glass-panel border border-white/20 dark:border-forest-950/20 text-left space-y-4">
            <h2 className="text-xl font-heading font-bold text-gray-900 dark:text-white">
              Fundraising Progress (INR)
            </h2>
            <div className="w-full overflow-hidden">
              <svg viewBox={`0 0 ${chartWidth} ${chartHeight}`} className="w-full h-auto">
                {/* Horizontal lines and labels */}
                {[0, 4000, 8000, 12000, 16000, 20000].map((val) => {
                  const y = chartHeight - padding - (val / 20000) * (chartHeight - padding * 2);
                  return (
                    <g key={val}>
                      <line
                        x1={padding}
                        y1={y}
                        x2={chartWidth - padding}
                        y2={y}
                        stroke="currentColor"
                        className="text-gray-250 dark:text-forest-950 opacity-15"
                        strokeWidth="1"
                      />
                      <text x={padding - 5} y={y + 3} textAnchor="end" fontSize="9" fill="currentColor" className="text-gray-400 dark:text-gray-500 font-mono">
                        ₹{val >= 1000 ? `${val / 1000}k` : val}
                      </text>
                    </g>
                  );
                })}

                {/* Render Bars */}
                {fundsHistory.map((item, idx) => {
                  const x = padding + 20 + idx * (barWidth + barGap);
                  const h = (item.funds / maxFundsVal) * (chartHeight - padding * 2);
                  const y = chartHeight - padding - h;

                  return (
                    <g key={idx}>
                      <motion.rect
                        initial={{ height: 0, y: chartHeight - padding }}
                        animate={{ height: h, y }}
                        transition={{ duration: 0.8, delay: idx * 0.1 }}
                        x={x}
                        width={barWidth}
                        rx="4"
                        fill="#b48a4c"
                        className="cursor-pointer hover:opacity-85 transition-opacity"
                        onMouseEnter={() => setActiveTooltip(`funds-${idx}`)}
                        onMouseLeave={() => setActiveTooltip(null)}
                      />
                      <text
                        x={x + barWidth / 2}
                        y={chartHeight - padding + 15}
                        textAnchor="middle"
                        fontSize="10"
                        fill="currentColor"
                        className="text-gray-500 dark:text-gray-400 font-bold"
                      >
                        {item.month}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>
            
            {/* Tooltip feedback */}
            <div className="flex justify-between items-center text-xs font-semibold text-gray-400">
              <span>Financial support processed.</span>
              {activeTooltip && activeTooltip.startsWith('funds-') && (
                <span className="text-earth-500 font-bold font-heading">
                  ₹{fundsHistory[parseInt(activeTooltip.split('-')[1])].funds.toLocaleString()} INR
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Lower row: Donut & Map */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Donut Chart (5 Cols) */}
          <div className="lg:col-span-5 p-6 sm:p-8 rounded-3xl glass-panel border border-white/20 dark:border-forest-950/20 text-left space-y-6">
            <h2 className="text-xl font-heading font-bold text-gray-900 dark:text-white">
              Reforestation Distribution
            </h2>

            <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
              {/* SVG Donut */}
              <div className="relative w-40 h-40">
                <svg viewBox="0 0 100 100" className="w-full h-full transform -rotate-90">
                  <circle cx="50" cy="50" r="40" fill="transparent" stroke="rgba(0,0,0,0.05)" strokeWidth="12" />
                  
                  {/* Segment 1: Amazon (40%) */}
                  <motion.circle
                    initial={{ strokeDasharray: "0, 251.2" }}
                    animate={{ strokeDasharray: `${40 * 2.512}, 251.2` }}
                    transition={{ duration: 1 }}
                    cx="50" cy="50" r="40" fill="transparent" stroke="#10b981" strokeWidth="12"
                    strokeDashoffset={0}
                  />

                  {/* Segment 2: Reef (25%) */}
                  <motion.circle
                    initial={{ strokeDasharray: "0, 251.2" }}
                    animate={{ strokeDasharray: `${25 * 2.512}, 251.2` }}
                    transition={{ duration: 1, delay: 0.2 }}
                    cx="50" cy="50" r="40" fill="transparent" stroke="#06b6d4" strokeWidth="12"
                    strokeDashoffset={-(40 * 2.512)}
                  />

                  {/* Segment 3: Himalayas (20%) */}
                  <motion.circle
                    initial={{ strokeDasharray: "0, 251.2" }}
                    animate={{ strokeDasharray: `${20 * 2.512}, 251.2` }}
                    transition={{ duration: 1, delay: 0.4 }}
                    cx="50" cy="50" r="40" fill="transparent" stroke="#6366f1" strokeWidth="12"
                    strokeDashoffset={-((40 + 25) * 2.512)}
                  />

                  {/* Segment 4: Urban (15%) */}
                  <motion.circle
                    initial={{ strokeDasharray: "0, 251.2" }}
                    animate={{ strokeDasharray: `${15 * 2.512}, 251.2` }}
                    transition={{ duration: 1, delay: 0.6 }}
                    cx="50" cy="50" r="40" fill="transparent" stroke="#f59e0b" strokeWidth="12"
                    strokeDashoffset={-((40 + 25 + 20) * 2.512)}
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col justify-center items-center text-center">
                  <span className="text-xxs text-gray-400 font-bold uppercase tracking-wider">Initiatives</span>
                  <span className="text-lg font-heading font-black text-gray-900 dark:text-white">4 Main</span>
                </div>
              </div>

              {/* Legends list */}
              <div className="space-y-3 flex-grow text-xs font-semibold">
                {projectDistribution.map((item, idx) => (
                  <div key={idx} className="flex justify-between items-center">
                    <div className="flex items-center space-x-2">
                      <div className="w-3 h-3 rounded-full shrink-0" style={{ backgroundColor: item.color }} />
                      <span className="text-gray-600 dark:text-gray-400">{item.category}</span>
                    </div>
                    <span className="text-gray-900 dark:text-white">{item.percentage}%</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Regional Hubs Map (7 Cols) */}
          <div className="lg:col-span-7 p-6 sm:p-8 rounded-3xl glass-panel border border-white/20 dark:border-forest-950/20 text-left space-y-4">
            <h2 className="text-xl font-heading font-bold text-gray-900 dark:text-white">
              National Volunteer Network
            </h2>

            {/* Stylized Bubble Map Grid */}
            <div className="relative w-full h-48 bg-forest-500/5 dark:bg-black/50 border border-forest-500/10 rounded-2xl overflow-hidden neon-grid">
              <svg viewBox="0 0 450 200" className="w-full h-full">
                {/* Hub Dots */}
                {regionalHubs.map((hub, idx) => {
                  const size = 6 + (hub.volunteers / 15) * 14;
                  return (
                    <g key={idx}>
                      {/* Pulse ring */}
                      <circle
                        cx={hub.coords.x}
                        cy={hub.coords.y}
                        r={size + 8}
                        className="fill-forest-500/10 stroke-forest-500/20 stroke-[1.5] animate-ping"
                      />
                      {/* Core Dot */}
                      <circle
                        cx={hub.coords.x}
                        cy={hub.coords.y}
                        r={size}
                        fill="#10b981"
                        className="cursor-pointer hover:fill-amber-500 transition-colors"
                        onMouseEnter={() => setActiveTooltip(`hub-${idx}`)}
                        onMouseLeave={() => setActiveTooltip(null)}
                      />
                    </g>
                  );
                })}
              </svg>

              {/* Tooltip text box */}
              <div className="absolute bottom-3 left-3 bg-white/95 dark:bg-black/95 border border-forest-500/20 p-2.5 rounded-xl text-xxs font-bold text-gray-600 dark:text-gray-400 shadow-md">
                {activeTooltip && activeTooltip.startsWith('hub-') ? (
                  <div>
                    <div className="text-gray-900 dark:text-white text-xs">{regionalHubs[parseInt(activeTooltip.split('-')[1])].name}</div>
                    <div className="text-forest-600 mt-0.5">{regionalHubs[parseInt(activeTooltip.split('-')[1])].volunteers.toLocaleString()} Volunteers Active</div>
                  </div>
                ) : (
                  <div className="flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-forest-500" />
                    <span>Hover over any active hub node on the grid.</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
