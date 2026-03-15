import React from 'react';
import { motion } from 'motion/react';
import { Check } from 'lucide-react';
import { STRIPE_TEST_LINK } from '@/src/constants';
import { useLanguage } from '../context/LanguageContext';

export const Pricing: React.FC = () => {
  const { t } = useLanguage();

  const plans = [
    {
      name: t.pricing.basic,
      price: '$29',
      features: [
        t.pricing.featureDiagnostics,
        t.pricing.featureVirusRemoval,
        t.pricing.featureSoftwareInstall,
        t.pricing.featureRemoteSupport,
      ],
      recommended: false,
    },
    {
      name: t.pricing.pro,
      price: '$79',
      features: [
        t.pricing.featureHardwareRepair,
        t.pricing.featureDataRecovery,
        t.pricing.featureOsReinstall,
        t.pricing.featurePriorityService,
        t.pricing.featureRemoteSupport,
      ],
      recommended: true,
    },
    {
      name: t.pricing.custom,
      price: t.pricing.customPrice,
      features: [
        t.pricing.featureCustomBuilds,
        t.pricing.featureNetworkSetup,
        t.pricing.featureBusinessSupport,
        t.pricing.featureConsultation,
      ],
      recommended: false,
    },
  ];

  return (
    <div className="py-24 px-4">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-20"
        >
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">{t.pricing.title}</h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            {t.pricing.sub}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {plans.map((plan, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className={`p-8 rounded-3xl border ${
                plan.recommended
                  ? 'bg-[#1a1a1a] border-[#00ff7f] shadow-[0_0_30px_rgba(0,255,127,0.1)] scale-105 z-10'
                  : 'bg-[#1a1a1a] border-white/5'
              } flex flex-col`}
            >
              {plan.recommended && (
                <div className="bg-[#00ff7f] text-black text-xs font-bold px-3 py-1 rounded-full self-start mb-6 uppercase tracking-wider">
                  {t.pricing.mostPopular}
                </div>
              )}
              <h3 className="text-2xl font-bold text-white mb-2">{plan.name}</h3>
              <div className="flex items-baseline gap-1 mb-8">
                <span className="text-4xl font-bold text-white">{plan.price}</span>
                {plan.price !== t.pricing.customPrice && <span className="text-gray-500">/{t.pricing.service}</span>}
              </div>
              <ul className="space-y-4 mb-10 flex-grow">
                {plan.features.map((feature, j) => (
                  <li key={j} className="flex items-center gap-3 text-gray-300">
                    <Check className="w-5 h-5 text-[#00ff7f]" />
                    {feature}
                  </li>
                ))}
              </ul>
              <a
                href={STRIPE_TEST_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className={`w-full py-4 rounded-xl font-bold transition-all text-center ${
                  plan.recommended
                    ? 'bg-[#00ff7f] text-black hover:shadow-[0_0_20px_rgba(0,255,127,0.5)]'
                    : 'bg-white/10 text-white hover:bg-white/20'
                }`}
              >
                {t.pricing.bookNow}
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};
