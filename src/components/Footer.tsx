import React from 'react';
import { Link } from 'react-router-dom';
import { Wrench, Github, Instagram, Send } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { CONTACT_INFO } from '../constants';

export const Footer: React.FC = () => {
  const { t } = useLanguage();

  return (
    <footer className="bg-black/80 border-t border-white/5 py-12 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-2">
            <Link to="/" className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 bg-[#00ff7f] rounded-lg flex items-center justify-center">
                <Wrench className="text-black w-5 h-5" />
              </div>
              <span className="text-xl font-bold tracking-tighter text-white">
                FIXAS <span className="text-[#00ff7f]">COMP</span>
              </span>
            </Link>
            <p className="text-gray-400 max-w-sm mb-6">
              {t.footer.description}
            </p>
            <div className="flex gap-4">
              <a href={CONTACT_INFO.telegram} target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center hover:bg-[#00ff7f] hover:text-black transition-all">
                <Send className="w-5 h-5" />
              </a>
              <a href={CONTACT_INFO.instagram} target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center hover:bg-[#00ff7f] hover:text-black transition-all">
                <Instagram className="w-5 h-5" />
              </a>
              <a href={CONTACT_INFO.github} target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center hover:bg-[#00ff7f] hover:text-black transition-all">
                <Github className="w-5 h-5" />
              </a>
            </div>
          </div>
          
          <div>
            <h4 className="text-white font-bold mb-6 uppercase tracking-widest text-sm">{t.footer.quickLinks}</h4>
            <ul className="space-y-4">
              <li><Link to="/services" className="text-gray-400 hover:text-[#00ff7f] transition-colors">{t.nav.services}</Link></li>
              <li><Link to="/pricing" className="text-gray-400 hover:text-[#00ff7f] transition-colors">{t.nav.pricing}</Link></li>
              <li><Link to="/store" className="text-gray-400 hover:text-[#00ff7f] transition-colors">{t.nav.store}</Link></li>
              <li><Link to="/contact" className="text-gray-400 hover:text-[#00ff7f] transition-colors">{t.nav.contact}</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6 uppercase tracking-widest text-sm">{t.footer.contactInfo}</h4>
            <ul className="space-y-4 text-gray-400">
              <li>{CONTACT_INFO.address}</li>
              <li>{CONTACT_INFO.phone}</li>
              <li>{CONTACT_INFO.email}</li>
              <li>{CONTACT_INFO.hours}</li>
            </ul>
          </div>
        </div>
        
        <div className="pt-8 border-t border-white/5 text-center text-gray-500 text-sm">
          <p>© {new Date().getFullYear()} Fixas Comp. {t.footer.rights}</p>
        </div>
      </div>
    </footer>
  );
};
