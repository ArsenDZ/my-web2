import React from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Star } from 'lucide-react';
import { SERVICES, TESTIMONIALS, STRIPE_TEST_LINK } from '@/src/constants';
import { useLanguage } from '../context/LanguageContext';

export const Home: React.FC = () => {
  const { t } = useLanguage();

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative h-[90vh] flex items-center justify-center text-center px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl"
        >
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 tracking-tight">
            {t.home.heroTitle} <br />
            <span className="text-[#00ff7f] drop-shadow-[0_0_15px_rgba(0,255,127,0.3)]">{t.home.heroTitleAccent}</span>
          </h1>
          <p className="text-xl text-gray-400 mb-10 max-w-2xl mx-auto">
            {t.home.heroSub}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/services"
              className="px-8 py-4 bg-[#00ff7f] text-black font-bold rounded-xl hover:shadow-[0_0_25px_rgba(0,255,127,0.5)] hover:scale-105 transition-all flex items-center justify-center gap-2"
            >
              {t.home.btnServices} <ArrowRight className="w-5 h-5" />
            </Link>
            <Link
              to="/contact"
              className="px-8 py-4 bg-transparent border border-white/20 text-white font-bold rounded-xl hover:bg-white/5 transition-all"
            >
              {t.home.btnContact}
            </Link>
          </div>
        </motion.div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 bg-black/40 backdrop-blur-sm border-y border-white/5">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">{t.home.whyTitle}</h2>
            <p className="text-gray-400">{t.home.whySub}</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: t.home.whyFast, desc: t.home.whyFastDesc },
              { title: t.home.whyReliable, desc: t.home.whyReliableDesc },
              { title: t.home.whyAffordable, desc: t.home.whyAffordableDesc },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-8 bg-[#1a1a1a] rounded-2xl border border-white/5 hover:border-[#00ff7f]/30 transition-colors group"
              >
                <CheckCircle2 className="w-10 h-10 text-[#00ff7f] mb-4 group-hover:scale-110 transition-transform" />
                <h3 className="text-xl font-bold text-white mb-2">{item.title}</h3>
                <p className="text-gray-400">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Services */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">{t.home.mainServicesTitle}</h2>
              <p className="text-gray-400">{t.home.mainServicesSub}</p>
            </div>
            <Link to="/services" className="text-[#00ff7f] hover:underline flex items-center gap-1 mb-2">
              {t.nav.services} <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICES.slice(0, 3).map((service, i) => (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-8 bg-[#1a1a1a] rounded-2xl border border-white/5 hover:border-[#00ff7f]/30 transition-all group"
              >
                <service.icon className="w-12 h-12 text-[#00ff7f] mb-6 group-hover:rotate-12 transition-transform" />
                <h3 className="text-xl font-bold text-white mb-3">{service.title}</h3>
                <p className="text-gray-400 mb-6 line-clamp-2">{service.description}</p>
                <div className="flex items-center justify-between">
                  <div className="text-[#00ff7f] font-mono text-lg">{service.price}</div>
                  <a href={STRIPE_TEST_LINK} target="_blank" rel="noopener noreferrer" className="text-xs bg-[#00ff7f] text-black px-3 py-1 rounded font-bold hover:shadow-[0_0_10px_rgba(0,255,127,0.5)] transition-all">
                    BUY
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-black/40 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-12 text-center">{t.home.testimonialsTitle}</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {TESTIMONIALS.map((t, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-8 bg-[#1a1a1a] rounded-2xl border border-white/5"
              >
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: t.rating }).map((_, j) => (
                    <Star key={j} className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                  ))}
                </div>
                <p className="text-gray-300 italic mb-6">"{t.text}"</p>
                <p className="text-white font-bold">— {t.name}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
