'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

export default function Problem() {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.2,
  });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -30 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.6 },
    },
  };

  return (
    <section className="py-32 px-4 bg-white">
      <div className="max-w-6xl mx-auto">
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
        >
          {/* Headline */}
          <motion.h2
            variants={itemVariants}
            className="text-4xl md:text-5xl font-bold text-gray-900 mb-16 text-center"
          >
            Digital transactions were never built for trust.
          </motion.h2>

          {/* Problem Cards */}
          <div className="grid md:grid-cols-3 gap-8">
            <motion.div
              variants={itemVariants}
              className="p-8 bg-gray-50 rounded-xl border border-gray-200 hover:border-red-300 transition"
            >
              <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center mb-4">
                <svg
                  className="w-6 h-6 text-red-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 8v4m0 4v.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                Payments sent without guarantees
              </h3>
              <p className="text-gray-600">
                Funds leave immediately with no assurance of delivery or
                completion.
              </p>
            </motion.div>

            <motion.div
              variants={itemVariants}
              className="p-8 bg-gray-50 rounded-xl border border-gray-200 hover:border-red-300 transition"
            >
              <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center mb-4">
                <svg
                  className="w-6 h-6 text-red-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M13 10V3L4 14h7v7l9-11h-7z"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                Services delivered without accountability
              </h3>
              <p className="text-gray-600">
                No way to verify quality or completion before payment is
                finalized.
              </p>
            </motion.div>

            <motion.div
              variants={itemVariants}
              className="p-8 bg-gray-50 rounded-xl border border-gray-200 hover:border-red-300 transition"
            >
              <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center mb-4">
                <svg
                  className="w-6 h-6 text-red-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M8 7h12M8 11h12M8 15h12M3 7h.01M3 11h.01M3 15h.01"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                Disputes lack structure
              </h3>
              <p className="text-gray-600">
                Unclear resolution processes lead to conflict and financial
                loss.
              </p>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
