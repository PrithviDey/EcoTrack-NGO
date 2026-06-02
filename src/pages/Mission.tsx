import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CloudRain, Trees, Trash2, ShieldAlert, ArrowRight, CheckCircle2 } from 'lucide-react';

interface MissionArea {
  id: string;
  icon: React.ReactNode;
  title: string;
  shortDesc: string;
  longDesc: string;
  goals: string[];
  metrics: { label: string; value: string }[];
  initiatives: string[];
  color: string;
}

export const Mission: React.FC = () => {
  const [activeTab, setActiveTab] = useState('climate');

  const missionAreas: MissionArea[] = [
    {
      id: 'climate',
      icon: <CloudRain className="w-6 h-6" />,
      title: "Climate Action",
      shortDesc: "Offsetting global emissions and leading transition efforts towards clean energy practices.",
      longDesc: "Climate action is the cornerstone of our sustainability efforts. We coordinate with local governments and energy consultants to replace carbon-heavy practices with sustainable models. By developing carbon offset calculators and local advocacy workshops, we empower communities to take active ownership of their ecological footprint.",
      goals: [
        "Facilitate transition of 20 communities to carbon-neutral grids",
        "Launch educational advocacy courses in 15 schools",
        "Directly offset 500 metric tons of greenhouse gases by 2028"
      ],
      metrics: [
        { label: "CO2 Offset", value: "35 Tons" },
        { label: "Community Grids", value: "3 Localized" },
        { label: "Advocacy Hubs", value: "8 Cities" }
      ],
      initiatives: [
        "Youth Climate Summit Series",
        "Urban Solar Transition Grants",
        "Green Commuter Partnerships"
      ],
      color: "from-emerald-500 to-teal-600"
    },
    {
      id: 'trees',
      icon: <Trees className="w-6 h-6" />,
      title: "Tree Plantation",
      shortDesc: "Rebuilding degraded ecosystems and tracking growth using satellite coordination.",
      longDesc: "We do not just plant trees; we grow forests. By collaborating with botanists, we select local species that enhance native soil properties. We monitor progress via drone coordinates and satellite data to ensure over 90% survival rates.",
      goals: [
        "Plant 5,000 native trees across active deforestation zones",
        "Revitalize 2 depleted water basins through riverbank buffer vegetation",
        "Create 3 wildlife bio-corridors to connect fragmented forest areas"
      ],
      metrics: [
        { label: "Planted Trees", value: "1,540+" },
        { label: "Survival Rate", value: "92.4%" },
        { label: "Acres Restored", value: "12 Acres" }
      ],
      initiatives: [
        "Western Ghats Bio-Corridor Project",
        "Million Canopies Challenge",
        "Riverbank Soil Shield Initiative"
      ],
      color: "from-forest-500 to-green-600"
    },
    {
      id: 'waste',
      icon: <Trash2 className="w-6 h-6" />,
      title: "Waste Management",
      shortDesc: "Reclaiming shorelines, eliminating microplastics, and training on composting.",
      longDesc: "Our waste initiatives target the entire lifecycle of plastics and synthetic materials. Through ocean cleanup drives and composting partnerships, we divert thousands of tons of litter away from landfills and water systems, returning them to organic loops.",
      goals: [
        "Collect and process 100 tons of ocean plastic debris",
        "Establish zero-waste composting networks in 3 urban centers",
        "Phase out single-use plastics from 50 partner retail stores"
      ],
      metrics: [
        { label: "Waste Removed", value: "24 Tons" },
        { label: "Cleanups Conducted", value: "32 Drives" },
        { label: "Recycled Plastic", value: "11 Tons" }
      ],
      initiatives: [
        "Great Coastline Rescue",
        "Urban Compost Loop",
        "Retail Plastic-Free Pledge"
      ],
      color: "from-amber-500 to-yellow-600"
    },
    {
      id: 'wildlife',
      icon: <ShieldAlert className="w-6 h-6" />,
      title: "Wildlife Conservation",
      shortDesc: "Protecting endangered fauna and establishing safe habitats.",
      longDesc: "Wildlife conservation is essential for preserving complex ecosystems. We establish security parameters, fund anti-poaching trackers, and rebuild habitats for threatened animals. Every species we protect ensures the stability of the surrounding biosphere.",
      goals: [
        "Expand protective surveillance across 3 critical wildlife reserves",
        "Increase regional populations of endangered snow leopards by 15%",
        "Fund 2 local wildlife rehabilitation centers"
      ],
      metrics: [
        { label: "Fauna Protected", value: "15 Species" },
        { label: "Rangers Supported", value: "12 Rangers" },
        { label: "Sanctuaries Built", value: "1 Center" }
      ],
      initiatives: [
        "Snow Leopard Pathwatch",
        "Avian Flight Corridors",
        "Ranger Patrol Support Fund"
      ],
      color: "from-rose-500 to-red-600"
    }
  ];

  const currentMission = missionAreas.find((m) => m.id === activeTab) || missionAreas[0];

  return (
    <div className="relative pt-24 min-h-screen max-w-6xl mx-auto px-4 z-10">
      <div className="py-12 space-y-12">
        
        {/* Title Header */}
        <div className="text-center space-y-4">
          <span className="text-xs uppercase tracking-[0.25em] text-forest-600 dark:text-forest-400 font-bold">
            How We Make a Difference
          </span>
          <h1 className="text-4xl sm:text-5xl font-heading font-black text-gray-900 dark:text-white">
            Our Core Missions
          </h1>
          <div className="w-16 h-1 bg-forest-500 mx-auto rounded-full" />
        </div>

        {/* Tab Selector buttons */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {missionAreas.map((m) => {
            const isActive = m.id === activeTab;
            return (
              <button
                key={m.id}
                onClick={() => setActiveTab(m.id)}
                className={`p-5 rounded-2xl flex flex-col items-center justify-center border text-center transition-all duration-300 ${
                  isActive
                    ? `bg-gradient-to-br ${m.color} text-white border-transparent shadow-lg scale-102`
                    : 'bg-white/40 dark:bg-black/30 border-gray-200 dark:border-forest-950/20 text-gray-600 dark:text-gray-400 hover:bg-white/60 dark:hover:bg-black/50'
                }`}
              >
                <div className={`p-2.5 rounded-xl mb-3 ${isActive ? 'bg-white/20' : 'bg-forest-500/10 text-forest-500'}`}>
                  {m.icon}
                </div>
                <span className="font-heading font-bold text-sm sm:text-base">{m.title}</span>
              </button>
            );
          })}
        </div>

        {/* Tab Content Display */}
        <div className="relative min-h-[400px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.4 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 p-8 sm:p-12 rounded-3xl glass-panel border border-white/20 dark:border-forest-950/20 text-left"
            >
              {/* Left description */}
              <div className="lg:col-span-7 space-y-6">
                <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full text-xs font-bold text-white bg-gradient-to-r from-forest-600 to-forest-500">
                  Mission Pillar
                </div>
                <h2 className="text-2xl sm:text-3xl font-heading font-black text-gray-900 dark:text-white">
                  {currentMission.title}
                </h2>
                <p className="text-gray-600 dark:text-gray-300 leading-relaxed text-sm sm:text-base">
                  {currentMission.longDesc}
                </p>

                {/* Sub initiatives */}
                <div className="space-y-3 pt-2">
                  <h3 className="font-heading font-bold text-gray-900 dark:text-white text-base">Key Initiatives:</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {currentMission.initiatives.map((ini, i) => (
                      <div key={i} className="flex items-center space-x-2 text-sm text-gray-600 dark:text-gray-400 font-medium">
                        <ArrowRight className="w-4 h-4 text-forest-500 shrink-0" />
                        <span>{ini}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right target goals & metrics */}
              <div className="lg:col-span-5 flex flex-col justify-between space-y-8 bg-forest-500/5 dark:bg-black/45 p-6 sm:p-8 rounded-2xl border border-forest-500/10">
                {/* Metrics grid */}
                <div className="grid grid-cols-3 gap-2 text-center pb-6 border-b border-gray-200 dark:border-gray-800">
                  {currentMission.metrics.map((met, i) => (
                    <div key={i} className="space-y-1">
                      <div className="text-xs text-gray-500 dark:text-gray-400 font-medium truncate uppercase">{met.label}</div>
                      <div className="text-sm sm:text-lg font-heading font-black text-forest-600 dark:text-forest-400">{met.value}</div>
                    </div>
                  ))}
                </div>

                {/* Goals checklist */}
                <div className="space-y-4 flex-grow">
                  <h3 className="font-heading font-bold text-gray-900 dark:text-white text-base">Future Goals:</h3>
                  <div className="space-y-3">
                    {currentMission.goals.map((goal, i) => (
                      <div key={i} className="flex items-start space-x-2.5 text-xs sm:text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
                        <CheckCircle2 className="w-4.5 h-4.5 text-emerald-500 shrink-0 mt-0.5" />
                        <span>{goal}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};
