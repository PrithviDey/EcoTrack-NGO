import React, { createContext, useContext, useState, useEffect } from 'react';

export type UserRole = 'volunteer' | 'donor' | 'member';

export interface Donation {
  id: string;
  amount: number;
  campaign: string;
  date: string;
  status: 'completed' | 'pending';
}

export interface Activity {
  id: string;
  type: 'volunteer' | 'donation' | 'campaign_join' | 'profile_update';
  title: string;
  description: string;
  date: string;
}

export interface User {
  name: string;
  email: string;
  phone: string;
  role: UserRole;
  donations: Donation[];
  activities: Activity[];
  campaignsJoined: string[];
}

export type PageView =
  | 'home'
  | 'about'
  | 'mission'
  | 'campaigns'
  | 'volunteer'
  | 'donate'
  | 'impact'
  | 'gallery'
  | 'testimonials'
  | 'contact'
  | 'login'
  | 'register'
  | 'dashboard';

interface AppContextType {
  theme: 'dark' | 'light';
  toggleTheme: () => void;
  currentPage: PageView;
  setCurrentPage: (page: PageView) => void;
  user: User | null;
  registerUser: (name: string, email: string, phone: string, role: UserRole) => boolean;
  loginUser: (email: string) => boolean;
  logoutUser: () => void;
  updateUserProfile: (name: string, phone: string) => void;
  submitDonation: (amount: number, campaignTitle: string) => void;
  submitVolunteerRegistration: (campaignTitle: string, interests: string[], message: string) => void;
  dashboardStats: {
    treesPlanted: number;
    volunteersCount: number;
    fundsRaised: number;
    citiesReached: number;
    carbonOffset: number;
  };
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Theme state locked to dark
  const [theme] = useState<'dark'>('dark');

  // Current page view
  const [currentPage, setCurrentPage] = useState<PageView>('home');

  // User auth state
  const [user, setUser] = useState<User | null>(() => {
    const saved = localStorage.getItem('user');
    return saved ? JSON.parse(saved) : null;
  });

  // NGO statistics (scaled realistically for a newly started NGO in India)
  const [dashboardStats, setDashboardStats] = useState({
    treesPlanted: 154,
    volunteersCount: 48,
    fundsRaised: 18400, // in INR (₹)
    citiesReached: 4,
    carbonOffset: 3.1, // in tons
  });

  // Force dark mode class permanently on root
  useEffect(() => {
    const root = window.document.documentElement;
    root.classList.add('dark');
    root.classList.remove('light');
    localStorage.setItem('theme', 'dark');
  }, []);

  // Sync user state to local storage
  useEffect(() => {
    if (user) {
      localStorage.setItem('user', JSON.stringify(user));
    } else {
      localStorage.removeItem('user');
    }
  }, [user]);

  const toggleTheme = () => {};

  // Auth Operations
  const registerUser = (name: string, email: string, phone: string, role: UserRole): boolean => {
    const mockUser: User = {
      name,
      email,
      phone,
      role,
      donations: [],
      activities: [
        {
          id: `act-${Date.now()}`,
          type: 'profile_update',
          title: 'Account Created',
          description: `Registered as a ${role} on EcoTrack NGO.`,
          date: new Date().toLocaleDateString(),
        },
      ],
      campaignsJoined: [],
    };
    setUser(mockUser);
    setDashboardStats((prev) => ({
      ...prev,
      volunteersCount: role === 'volunteer' ? prev.volunteersCount + 1 : prev.volunteersCount,
    }));
    return true;
  };

  const loginUser = (email: string): boolean => {
    // If user registration details exist in localStorage, fetch them; otherwise, create a mock user
    const savedUser = localStorage.getItem('user');
    if (savedUser) {
      const parsed = JSON.parse(savedUser);
      if (parsed.email === email) {
        setUser(parsed);
        return true;
      }
    }
    
    // Fallback: Create mock user if logging in with new details for demonstration
    const mockUser: User = {
      name: 'Aarav Sharma',
      email: email,
      phone: '+91 98765 43210',
      role: 'volunteer',
      donations: [
        {
          id: 'don-1',
          amount: 500,
          campaign: 'Western Ghats Reforestation',
          date: '2026-05-15',
          status: 'completed',
        },
        {
          id: 'don-2',
          amount: 250,
          campaign: 'Indian Ocean Coastal Cleanup',
          date: '2026-05-28',
          status: 'completed',
        },
      ],
      activities: [
        {
          id: 'act-1',
          type: 'donation',
          title: 'Donated ₹500',
          description: 'Contributed to the Western Ghats Reforestation campaign.',
          date: '2026-05-15',
        },
        {
          id: 'act-2',
          type: 'donation',
          title: 'Donated ₹250',
          description: 'Contributed to the Indian Ocean Coastal Cleanup campaign.',
          date: '2026-05-28',
        },
      ],
      campaignsJoined: ['Western Ghats Reforestation', 'Indian Ocean Coastal Cleanup'],
    };
    setUser(mockUser);
    return true;
  };

  const logoutUser = () => {
    setUser(null);
    setCurrentPage('home');
  };

  const updateUserProfile = (name: string, phone: string) => {
    if (!user) return;
    setUser((prev) => {
      if (!prev) return null;
      return {
        ...prev,
        name,
        phone,
        activities: [
          {
            id: `act-${Date.now()}`,
            type: 'profile_update',
            title: 'Profile Updated',
            description: 'Updated profile information (Name and Phone).',
            date: new Date().toLocaleDateString(),
          },
          ...prev.activities,
        ],
      };
    });
  };

  const submitDonation = (amount: number, campaignTitle: string) => {
    const newDonation: Donation = {
      id: `don-${Date.now()}`,
      amount,
      campaign: campaignTitle,
      date: new Date().toLocaleDateString(),
      status: 'completed',
    };

    setDashboardStats((prev) => {
      const isTreeCampaign = campaignTitle.includes('Tree') || campaignTitle.includes('Ghats') || campaignTitle.includes('Canopy');
      const extraTrees = isTreeCampaign ? Math.floor(amount / 100) : 0;
      const extraCarbon = isTreeCampaign ? parseFloat((extraTrees * 0.02).toFixed(2)) : 0;

      return {
        ...prev,
        fundsRaised: prev.fundsRaised + amount,
        treesPlanted: prev.treesPlanted + extraTrees,
        carbonOffset: parseFloat((prev.carbonOffset + extraCarbon).toFixed(2)),
      };
    });

    if (user) {
      setUser((prev) => {
        if (!prev) return null;
        const campaignsJoined = prev.campaignsJoined.includes(campaignTitle)
          ? prev.campaignsJoined
          : [...prev.campaignsJoined, campaignTitle];
        return {
          ...prev,
          donations: [newDonation, ...prev.donations],
          campaignsJoined,
          activities: [
            {
              id: `act-${Date.now()}`,
              type: 'donation',
              title: `Donated ₹${amount}`,
              description: `Contributed to the ${campaignTitle} campaign.`,
              date: new Date().toLocaleDateString(),
            },
            ...prev.activities,
          ],
        };
      });
    }
  };

  const submitVolunteerRegistration = (campaignTitle: string, interests: string[], message: string) => {
    if (user) {
      setUser((prev) => {
        if (!prev) return null;
        const campaignsJoined = prev.campaignsJoined.includes(campaignTitle)
          ? prev.campaignsJoined
          : [...prev.campaignsJoined, campaignTitle];
        return {
          ...prev,
          campaignsJoined,
          activities: [
            {
              id: `act-${Date.now()}`,
              type: 'volunteer',
              title: `Registered as Volunteer`,
              description: `Joined ${campaignTitle} campaign. Focus interests: ${interests.join(', ')}.${
                message ? ' Msg: ' + message.slice(0, 30) + '...' : ''
              }`,
              date: new Date().toLocaleDateString(),
            },
            ...prev.activities,
          ],
        };
      });
    }
  };

  return (
    <AppContext.Provider
      value={{
        theme,
        toggleTheme,
        currentPage,
        setCurrentPage,
        user,
        registerUser,
        loginUser,
        logoutUser,
        updateUserProfile,
        submitDonation,
        submitVolunteerRegistration,
        dashboardStats,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
