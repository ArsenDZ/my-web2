import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Mail, Phone, MapPin, Send, HelpCircle, Github, Instagram, MessageCircle } from 'lucide-react';
import { CONTACT_INFO } from '../constants';
import { useLanguage } from '../context/LanguageContext';

export const Contact: React.FC = () => {
  const { t } = useLanguage();
  const [formState, setFormState] = useState({ name: '', email: '', subject: '', message: '' });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    setTimeout(() => setIsSubmitted(false), 3000);
    setFormState({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <div className="py-24 px-4">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-20"
        >
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">{t.contact.title}</h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            {t.contact.sub}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-[#1a1a1a] p-8 md:p-12 rounded-3xl border border-white/5"
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-400 uppercase tracking-widest">{t.contact.formName}</label>
                  <input
                    required
                    type="text"
                    value={formState.name}
                    onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                    className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#00ff7f] transition-colors"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-400 uppercase tracking-widest">{t.contact.formEmail}</label>
                  <input
                    required
                    type="email"
                    value={formState.email}
                    onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                    className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#00ff7f] transition-colors"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-gray-400 uppercase tracking-widest">{t.contact.formSubject}</label>
                <input
                  required
                  type="text"
                  value={formState.subject}
                  onChange={(e) => setFormState({ ...formState, subject: e.target.value })}
                  className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#00ff7f] transition-colors"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-gray-400 uppercase tracking-widest">{t.contact.formMessage}</label>
                <textarea
                  required
                  rows={5}
                  value={formState.message}
                  onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                  className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#00ff7f] transition-colors resize-none"
                />
              </div>
              <button
                type="submit"
                className="w-full py-4 bg-[#00ff7f] text-black font-bold rounded-xl hover:shadow-[0_0_25px_rgba(0,255,127,0.5)] transition-all flex items-center justify-center gap-2"
              >
                {isSubmitted ? t.contact.formSent : t.contact.formSubmit} <Send className="w-5 h-5" />
              </button>
            </form>
          </motion.div>

          {/* Contact Info & Map */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-12"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              <a href={`tel:${CONTACT_INFO.phone}`} className="flex gap-4 group">
                <div className="w-12 h-12 bg-[#00ff7f]/10 rounded-xl flex items-center justify-center shrink-0 group-hover:bg-[#00ff7f] transition-colors">
                  <Phone className="text-[#00ff7f] w-6 h-6 group-hover:text-black transition-colors" />
                </div>
                <div>
                  <h4 className="text-white font-bold mb-1">{t.contact.callUs}</h4>
                  <p className="text-gray-400 group-hover:text-[#00ff7f] transition-colors">{CONTACT_INFO.phone}</p>
                </div>
              </a>
              <a href={`mailto:${CONTACT_INFO.email}`} className="flex gap-4 group">
                <div className="w-12 h-12 bg-[#00ff7f]/10 rounded-xl flex items-center justify-center shrink-0 group-hover:bg-[#00ff7f] transition-colors">
                  <Mail className="text-[#00ff7f] w-6 h-6 group-hover:text-black transition-colors" />
                </div>
                <div>
                  <h4 className="text-white font-bold mb-1">{t.contact.emailUs}</h4>
                  <p className="text-gray-400 group-hover:text-[#00ff7f] transition-colors">{CONTACT_INFO.email}</p>
                </div>
              </a>
              <div className="flex gap-4 sm:col-span-2">
                <div className="w-12 h-12 bg-[#00ff7f]/10 rounded-xl flex items-center justify-center shrink-0">
                  <MapPin className="text-[#00ff7f] w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-white font-bold mb-1">{t.contact.visitUs}</h4>
                  <p className="text-gray-400">{CONTACT_INFO.address}</p>
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div className="flex gap-4">
              <a href={CONTACT_INFO.telegram} target="_blank" rel="noopener noreferrer" className="w-12 h-12 bg-white/5 rounded-xl flex items-center justify-center hover:bg-[#00ff7f] hover:text-black transition-all group">
                <MessageCircle className="w-6 h-6" />
              </a>
              <a href={CONTACT_INFO.github} target="_blank" rel="noopener noreferrer" className="w-12 h-12 bg-white/5 rounded-xl flex items-center justify-center hover:bg-[#00ff7f] hover:text-black transition-all group">
                <Github className="w-6 h-6" />
              </a>
              <a href={CONTACT_INFO.instagram} target="_blank" rel="noopener noreferrer" className="w-12 h-12 bg-white/5 rounded-xl flex items-center justify-center hover:bg-[#00ff7f] hover:text-black transition-all group">
                <Instagram className="w-6 h-6" />
              </a>
            </div>

            {/* Map Embed */}
            <div className="w-full h-80 bg-[#1a1a1a] rounded-3xl border border-white/5 overflow-hidden relative">
              <iframe
                src={CONTACT_INFO.mapEmbed}
                width="100%"
                height="100%"
                style={{ border: 0, filter: 'invert(90%) hue-rotate(180deg) brightness(0.8)' }}
                allowFullScreen
                loading="lazy"
              />
            </div>

            {/* FAQ Section */}
            <div className="space-y-4">
              <h3 className="text-2xl font-bold text-white flex items-center gap-2">
                <HelpCircle className="text-[#00ff7f] w-6 h-6" /> {t.contact.faqTitle}
              </h3>
              {[
                { q: 'How long do repairs take?', a: 'Most repairs are done in 24-48 hours.' },
                { q: 'Do you offer a warranty?', a: 'Yes, all our services come with a 90-day warranty.' },
              ].map((faq, i) => (
                <div key={i} className="p-4 bg-white/5 rounded-xl border border-white/5">
                  <p className="text-white font-bold mb-1">{faq.q}</p>
                  <p className="text-gray-400 text-sm">{faq.a}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};
