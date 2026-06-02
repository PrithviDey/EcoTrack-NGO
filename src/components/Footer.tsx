import React, { useState } from 'react';
import { useApp, type PageView } from '../context/AppContext';
import { Leaf, Mail, Phone, MapPin, Send, Heart } from 'lucide-react';

export const Footer: React.FC = () => {
  const { setCurrentPage } = useApp();
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleNavClick = (view: PageView) => {
    setCurrentPage(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes('@')) return;
    setSubscribed(true);
    setEmail('');
    setTimeout(() => setSubscribed(false), 3000);
  };

  return (
    <footer className="relative mt-20 border-t border-gray-200 dark:border-forest-950 bg-white/40 dark:bg-black/35 backdrop-blur-md pt-16 pb-8 z-10 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          
          {/* Column 1: Info and Socials */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2 cursor-pointer" onClick={() => handleNavClick('home')}>
              <div className="p-1.5 bg-forest-500 rounded-lg text-white">
                <Leaf className="w-4 h-4" />
              </div>
              <span className="font-heading text-lg font-bold text-gray-800 dark:text-white">EcoTrack</span>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
              We are a national movement in India committed to restoring the Earth, protecting biodiversity, and raising environmental awareness.
            </p>
            <div className="flex space-x-3 pt-2">
              <a href="#" className="p-2.5 bg-gray-100 dark:bg-forest-950 hover:bg-forest-500 hover:text-white text-gray-600 dark:text-gray-400 rounded-lg transition-all duration-300" aria-label="Twitter">
                <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"><path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"></path></svg>
              </a>
              <a href="#" className="p-2.5 bg-gray-100 dark:bg-forest-950 hover:bg-forest-500 hover:text-white text-gray-600 dark:text-gray-400 rounded-lg transition-all duration-300" aria-label="Instagram">
                <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
              </a>
              <a href="#" className="p-2.5 bg-gray-100 dark:bg-forest-950 hover:bg-forest-500 hover:text-white text-gray-600 dark:text-gray-400 rounded-lg transition-all duration-300" aria-label="GitHub">
                <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path></svg>
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h3 className="font-heading font-semibold text-gray-800 dark:text-white mb-4 text-base tracking-wider uppercase">Quick Links</h3>
            <ul className="space-y-2.5">
              <li>
                <button onClick={() => handleNavClick('home')} className="text-sm text-gray-600 dark:text-gray-400 hover:text-forest-500 dark:hover:text-forest-400 transition-colors">Home</button>
              </li>
              <li>
                <button onClick={() => handleNavClick('about')} className="text-sm text-gray-600 dark:text-gray-400 hover:text-forest-500 dark:hover:text-forest-400 transition-colors">About Us</button>
              </li>
              <li>
                <button onClick={() => handleNavClick('mission')} className="text-sm text-gray-600 dark:text-gray-400 hover:text-forest-500 dark:hover:text-forest-400 transition-colors">Our Mission</button>
              </li>
              <li>
                <button onClick={() => handleNavClick('campaigns')} className="text-sm text-gray-600 dark:text-gray-400 hover:text-forest-500 dark:hover:text-forest-400 transition-colors">Campaigns</button>
              </li>
              <li>
                <button onClick={() => handleNavClick('impact')} className="text-sm text-gray-600 dark:text-gray-400 hover:text-forest-500 dark:hover:text-forest-400 transition-colors">Impact Dashboard</button>
              </li>
            </ul>
          </div>

          {/* Column 3: Contact Info */}
          <div>
            <h3 className="font-heading font-semibold text-gray-800 dark:text-white mb-4 text-base tracking-wider uppercase">Contact Us</h3>
            <ul className="space-y-3">
              <li className="flex items-start space-x-2 text-sm text-gray-600 dark:text-gray-400">
                <MapPin className="w-4.5 h-4.5 text-forest-500 shrink-0 mt-0.5" />
                <span>Mahesh, Shrirampur, Kolkata, 712250</span>
              </li>
              <li className="flex items-center space-x-2 text-sm text-gray-600 dark:text-gray-400">
                <Phone className="w-4.5 h-4.5 text-forest-500 shrink-0" />
                <span>+91 62917 78085</span>
              </li>
              <li className="flex items-center space-x-2 text-sm text-gray-600 dark:text-gray-400">
                <Mail className="w-4.5 h-4.5 text-forest-500 shrink-0" />
                <span>prithvi2005dey@gmail.com</span>
              </li>
            </ul>
          </div>

          {/* Column 4: Newsletter */}
          <div>
            <h3 className="font-heading font-semibold text-gray-800 dark:text-white mb-4 text-base tracking-wider uppercase">Newsletter</h3>
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-4 leading-relaxed">
              Stay updated with our weekly achievements and upcoming events.
            </p>
            <form onSubmit={handleSubscribe} className="flex gap-2">
              <input
                type="email"
                placeholder="Your email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-3.5 py-2 text-sm bg-white dark:bg-black/50 border border-gray-200 dark:border-gray-800 rounded-xl focus:outline-none focus:border-forest-500 dark:text-white transition-colors"
                required
              />
              <button
                type="submit"
                className="p-2.5 bg-forest-600 hover:bg-forest-700 text-white rounded-xl shadow-md shadow-forest-600/10 hover:scale-105 transition-all duration-300"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
            {subscribed && (
              <p className="text-xs text-forest-500 mt-2 font-medium">Thank you for subscribing! 🌱</p>
            )}
          </div>
        </div>

        {/* Bottom copyright block */}
        <div className="border-t border-gray-200 dark:border-gray-900 pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-gray-500">
          <p>© {new Date().getFullYear()} EcoTrack NGO. All rights reserved.</p>
          <p className="flex items-center gap-1 mt-2 sm:mt-0">
            Made with <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500" /> for a healthier, greener planet.
          </p>
        </div>
      </div>
    </footer>
  );
};
