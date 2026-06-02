import React, { useState, useEffect } from 'react';
import { useApp, type PageView } from '../context/AppContext';
import { Menu, X, Leaf, User as UserIcon, LogOut } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const Navbar: React.FC = () => {
  const { currentPage, setCurrentPage, user, logoutUser } = useApp();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Monitor page scroll to apply denser styling
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems: { label: string; view: PageView }[] = [
    { label: 'Home', view: 'home' },
    { label: 'About Us', view: 'about' },
    { label: 'Our Mission', view: 'mission' },
    { label: 'Campaigns', view: 'campaigns' },
    { label: 'Impact', view: 'impact' },
    { label: 'Gallery', view: 'gallery' },
    { label: 'Contact', view: 'contact' },
  ];

  const handleNavClick = (view: PageView) => {
    setCurrentPage(view);
    setIsOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'py-3 bg-white/70 dark:bg-black/70 border-b border-black/5 dark:border-white/5 shadow-md backdrop-blur-xl'
          : 'py-5 bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-12">
          {/* Logo */}
          <div
            onClick={() => handleNavClick('home')}
            className="flex items-center space-x-2 cursor-pointer group"
          >
            <div className="p-2 bg-forest-500 rounded-xl text-white shadow-lg shadow-forest-500/20 group-hover:scale-105 transition-transform duration-300">
              <Leaf className="w-5 h-5" />
            </div>
            <span className="font-heading text-xl font-bold tracking-tight bg-gradient-to-r from-forest-700 to-forest-500 dark:from-white dark:to-forest-400 bg-clip-text text-transparent">
              EcoTrack
            </span>
          </div>

          {/* Desktop Links */}
          <div className="hidden lg:flex items-center space-x-1">
            {navItems.map((item) => (
              <button
                key={item.view}
                onClick={() => handleNavClick(item.view)}
                className={`relative px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
                  currentPage === item.view
                    ? 'text-forest-600 dark:text-forest-400 bg-forest-500/10'
                    : 'text-gray-600 dark:text-gray-300 hover:text-forest-600 dark:hover:text-forest-400 hover:bg-forest-500/5'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          {/* Desktop Right Side CTA & Theme toggler */}
          <div className="hidden lg:flex items-center space-x-4">
            {/* Auth CTAs */}
            {user ? (
              <div className="flex items-center space-x-3">
                <button
                  onClick={() => handleNavClick('dashboard')}
                  className={`flex items-center space-x-2 px-4 py-2 rounded-xl text-sm font-semibold transition-all duration-300 border ${
                    currentPage === 'dashboard'
                      ? 'bg-forest-600 text-white border-forest-600 shadow-md shadow-forest-600/10'
                      : 'border-forest-500/20 text-forest-600 dark:text-forest-400 hover:bg-forest-500/10'
                  }`}
                >
                  <UserIcon className="w-4 h-4" />
                  <span>Dashboard</span>
                </button>
                <button
                  onClick={logoutUser}
                  className="p-2.5 rounded-xl border border-rose-500/20 text-rose-500 hover:bg-rose-500/10 transition-all duration-300"
                  title="Logout"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => handleNavClick('login')}
                  className="px-4 py-2 text-sm font-semibold text-gray-600 dark:text-gray-300 hover:text-forest-500 hover:bg-forest-500/5 rounded-xl transition-all duration-300"
                >
                  Login
                </button>
                <button
                  onClick={() => handleNavClick('register')}
                  className="px-4 py-2 text-sm font-semibold bg-forest-600 text-white hover:bg-forest-700 rounded-xl shadow-lg shadow-forest-600/20 hover:shadow-xl transition-all duration-300"
                >
                  Join Us
                </button>
              </div>
            )}
          </div>

          {/* Mobile Menu & Theme Controls */}
          <div className="flex items-center lg:hidden space-x-2">
            {/* Hamburger Button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-lg border border-gray-200 dark:border-gray-800 text-gray-700 dark:text-gray-300"
            >
              {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden border-b border-black/5 dark:border-white/5 bg-white/95 dark:bg-black/95 backdrop-blur-2xl overflow-hidden"
          >
            <div className="px-4 pt-2 pb-6 space-y-1">
              {navItems.map((item) => (
                <button
                  key={item.view}
                  onClick={() => handleNavClick(item.view)}
                  className={`block w-full text-left px-4 py-3 rounded-xl text-base font-medium transition-all ${
                    currentPage === item.view
                      ? 'text-forest-600 dark:text-forest-400 bg-forest-500/10'
                      : 'text-gray-600 dark:text-gray-300 hover:text-forest-600 dark:hover:text-forest-400 hover:bg-forest-500/5'
                  }`}
                >
                  {item.label}
                </button>
              ))}
              <div className="pt-4 border-t border-gray-200 dark:border-gray-800 flex flex-col space-y-2 px-4">
                {user ? (
                  <>
                    <button
                      onClick={() => handleNavClick('dashboard')}
                      className="flex items-center justify-center space-x-2 w-full py-3 bg-forest-600 text-white rounded-xl font-semibold shadow-md shadow-forest-600/15"
                    >
                      <UserIcon className="w-5 h-5" />
                      <span>My Dashboard</span>
                    </button>
                    <button
                      onClick={() => {
                        logoutUser();
                        setIsOpen(false);
                      }}
                      className="flex items-center justify-center space-x-2 w-full py-3 border border-rose-500/20 text-rose-500 rounded-xl font-semibold hover:bg-rose-500/10"
                    >
                      <LogOut className="w-5 h-5" />
                      <span>Logout</span>
                    </button>
                  </>
                ) : (
                  <>
                    <button
                      onClick={() => handleNavClick('login')}
                      className="w-full py-3 text-center text-gray-600 dark:text-gray-300 font-semibold border border-gray-200 dark:border-gray-800 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-900"
                    >
                      Login
                    </button>
                    <button
                      onClick={() => handleNavClick('register')}
                      className="w-full py-3 text-center bg-forest-600 text-white font-semibold rounded-xl shadow-md"
                    >
                      Join Us
                    </button>
                  </>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};
