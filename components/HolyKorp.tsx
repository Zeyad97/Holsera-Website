'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

export default function HolyKorp() {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.3,
  });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8 },
    },
  };

  return (
    <section id="company" className="py-32 px-4 bg-white">
      <div className="max-w-6xl mx-auto">
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="text-center"
        >
          <motion.h2
            variants={itemVariants}
            className="text-4xl md:text-5xl font-bold text-gray-900 mb-8"
          >
            Powered by HolyKorp
          </motion.h2>

          <motion.div
            variants={itemVariants}
            className="max-w-3xl mx-auto bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl p-12 border border-blue-200"
          >
            <p className="text-xl text-gray-700 leading-relaxed mb-8">
              Holsera is developed under <span className="font-bold">HolyKorp</span>, a
              cybersecurity company focused on securing digital systems and
              infrastructure.
            </p>

            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-left">
                <div className="text-3xl font-bold text-blue-600 mb-2">🔐</div>
                <h3 className="font-bold text-gray-900 mb-1">
                  Cybersecurity Core
                </h3>
                <p className="text-sm text-gray-600">
                  30+ years of expertise in digital defense
                </p>
              </div>
              <div className="text-left">
                <div className="text-3xl font-bold text-blue-600 mb-2">🏛️</div>
                <h3 className="font-bold text-gray-900 mb-1">
                  Enterprise Trust
                </h3>
                <p className="text-sm text-gray-600">
                  Trusted by Fortune 500 companies
                </p>
              </div>
              <div className="text-left">
                <div className="text-3xl font-bold text-blue-600 mb-2">🚀</div>
                <h3 className="font-bold text-gray-900 mb-1">
                  Innovation Leader
                </h3>
                <p className="text-sm text-gray-600">
                  Pioneering next-generation security
                </p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
