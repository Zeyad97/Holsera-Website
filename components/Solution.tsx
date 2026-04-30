'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

export default function Solution() {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.2,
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
      transition: { duration: 0.6 },
    },
  };

  return (
    <section className="py-32 px-4 bg-gradient-to-b from-gray-50 to-white">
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
            Holsera introduces a new transaction standard.
          </motion.h2>

          <motion.p
            variants={itemVariants}
            className="text-xl text-gray-600 max-w-3xl mx-auto mb-16 leading-relaxed"
          >
            Holsera replaces trust-based transactions with a structured,
            escrow-backed system that enforces verification before settlement.
            Every transaction is secured, verified, and completed with
            certainty.
          </motion.p>

          {/* Solution Visual */}
          <motion.div
            variants={itemVariants}
            className="mt-12 p-8 bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl border border-blue-200"
          >
            <div className="space-y-4">
              <div className="flex items-center gap-4 p-4 bg-white rounded-lg">
                <div className="w-10 h-10 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold flex-shrink-0">
                  ✓
                </div>
                <p className="text-gray-700 font-medium">
                  Structured verification requirements before fund release
                </p>
              </div>
              <div className="flex items-center gap-4 p-4 bg-white rounded-lg">
                <div className="w-10 h-10 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold flex-shrink-0">
                  ✓
                </div>
                <p className="text-gray-700 font-medium">
                  Enforced accountability for both buyers and sellers
                </p>
              </div>
              <div className="flex items-center gap-4 p-4 bg-white rounded-lg">
                <div className="w-10 h-10 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold flex-shrink-0">
                  ✓
                </div>
                <p className="text-gray-700 font-medium">
                  Evidence-based dispute resolution with clear outcomes
                </p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
