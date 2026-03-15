import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Wrench, Globe } from 'lucide-react';
import { cn } from '@/src/lib/utils';
import { useLanguage } from '../context/LanguageContext';

export const Navbar: React.FC = () => {
  const location = useLocation();
  const { language, setLanguage, t } = useLanguage();

  const navItems = [
    { name: t.nav.home, path: '/' },
    { name: t.nav.services, path: '/services' },
    { name: t.nav.pricing, path: '/pricing' },
    { name: t.nav.store, path: '/store' },
    { name: t.nav.contact, path: '/contact' },
  ];

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-white/10 bg-[#0d0d0d]/80 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-10 h-10 bg-[#00ff7f] rounded-lg flex items-center justify-center shadow-[0_0_15px_rgba(0,255,127,0.4)] group-hover:shadow-[0_0_25px_rgba(0,255,127,0.6)] transition-all duration-300">
              <Wrench className="text-black w-6 h-6" />
            </div>
            <span className="text-xl font-bold tracking-tighter text-white">
              FIXAS <span className="text-[#00ff7f]">COMP</span>
            </span>
          </Link>

          <div className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={cn(
                  "text-sm font-medium transition-colors hover:text-[#00ff7f]",
                  location.pathname === item.path ? "text-[#00ff7f]" : "text-gray-400"
                )}
              >
                {item.name}
              </Link>
            ))}
            
            <div className="flex items-center gap-2 border-l border-white/10 pl-6 ml-2">
              <Globe className="w-4 h-4 text-gray-500" />
              <button
                onClick={() => setLanguage('en')}
                className={cn(
                  "text-xs font-bold transition-colors",
                  language === 'en' ? "text-[#00ff7f]" : "text-gray-500 hover:text-white"
                )}
              >
                EN
              </button>
              <span className="text-gray-700 text-xs">|</span>
              <button
                onClick={() => setLanguage('ru')}
                className={cn(
                  "text-xs font-bold transition-colors",
                  language === 'ru' ? "text-[#00ff7f]" : "text-gray-500 hover:text-white"
                )}
              >
                RU
              </button>
            </div>
          </div>

          <div className="md:hidden flex items-center gap-4">
            <button
              onClick={() => setLanguage(language === 'en' ? 'ru' : 'en')}
              className="p-2 bg-white/5 rounded-lg text-[#00ff7f]"
            >
              <Globe className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};
