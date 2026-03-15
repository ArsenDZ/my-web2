import React from 'react';
import { motion } from 'motion/react';
import { SERVICES, STRIPE_TEST_LINK } from '@/src/constants';
import { useLanguage } from '../context/LanguageContext';

export const Services: React.FC = () => {
  const { t } = useLanguage();

  return (
    <div className="py-24 px-4">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-20"
        >
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">{t.services.title}</h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            {t.services.sub}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICES.map((service, i) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="p-8 bg-[#1a1a1a] rounded-2xl border border-white/5 hover:border-[#00ff7f]/30 transition-all group relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#00ff7f]/5 rounded-full -mr-16 -mt-16 blur-3xl group-hover:bg-[#00ff7f]/10 transition-colors" />
              
              <service.icon className="w-14 h-14 text-[#00ff7f] mb-6 group-hover:scale-110 transition-transform" />
              <h3 className="text-2xl font-bold text-white mb-4">{service.title}</h3>
              <p className="text-gray-400 mb-8 leading-relaxed">
                {service.description}
              </p>
              <div className="flex flex-col gap-4 mt-auto">
                <div className="flex items-center justify-between">
                  <span className="text-sm uppercase tracking-widest text-gray-500 font-bold">{t.services.startingAt}</span>
                  <span className="text-2xl font-mono text-[#00ff7f]">{service.price}</span>
                </div>
                <a
                  href={STRIPE_TEST_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3 bg-[#00ff7f] text-black font-bold rounded-xl text-center hover:shadow-[0_0_20px_rgba(0,255,127,0.4)] transition-all"
                >
                  {t.services.buyNow}
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};
