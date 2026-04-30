'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { useInView } from 'react-intersection-observer';
import { useState, useEffect } from 'react';

export default function Hero() {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const [rotatingWord, setRotatingWord] = useState(0);
  
  const words = ['transaction', 'payment', 'agreement', 'contract', 'deal'];

  useEffect(() => {
    const interval = setInterval(() => {
      setRotatingWord((prev) => (prev + 1) % words.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [words.length]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
      },
    },
  };

  return (
    <section className="min-h-screen bg-gradient-to-b from-white to-gray-50 pt-32 pb-20 px-4">
      <div className="max-w-6xl mx-auto">
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="text-center"
        >
          {/* Headline */}
          <motion.h1
            variants={itemVariants}
            className="text-5xl md:text-6xl lg:text-7xl font-bold text-gray-900 mb-6 leading-tight"
          >
            Trust, engineered into every{' '}
            <motion.span
              key={rotatingWord}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.5 }}
              className="inline-block text-blue-900 min-w-fit"
            >
              {words[rotatingWord]}
            </motion.span>
            .
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            variants={itemVariants}
            className="text-xl md:text-2xl text-gray-600 max-w-3xl mx-auto mb-12 leading-relaxed"
          >
            Holsera is a secure escrow infrastructure that ensures digital
            transactions are verified, protected, and completed with certainty.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row justify-center gap-4 mb-16"
          >
            <Link
              href="/signup"
              className="px-8 py-4 bg-gradient-to-r from-blue-600 to-blue-900 text-white rounded-lg font-semibold hover:shadow-2xl transition-all duration-300 transform hover:scale-105 text-center"
            >
              Get Early Access
            </Link>
            <Link
              href="#how-it-works"
              className="px-8 py-4 border-2 border-gray-300 text-gray-900 rounded-lg font-semibold hover:border-blue-600 hover:text-blue-600 transition text-center"
            >
              View How It Works
            </Link>
          </motion.div>

          {/* Visual Diagram */}
          <motion.div
            variants={itemVariants}
            className="mt-20 p-8 bg-white rounded-2xl shadow-lg border border-gray-200"
          >
            <div className="flex flex-col md:flex-row items-center justify-center gap-4 md:gap-8">
              {/* Buyer */}
              <div className="flex flex-col items-center">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-2">
                  <svg
                    className="w-8 h-8 text-blue-600"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" />
                  </svg>
                </div>
                <p className="text-sm font-semibold text-gray-700">Buyer</p>
              </div>

              {/* Arrow */}
              <div className="hidden md:block text-2xl text-gray-400">→</div>
              <div className="md:hidden text-2xl text-gray-400">↓</div>

              {/* Secure Layer */}
              <div className="flex flex-col items-center">
                <div className="px-6 py-3 bg-gradient-to-r from-blue-600 to-blue-900 text-white rounded-lg mb-2 font-semibold">
                  Holsera Escrow
                </div>
                <p className="text-xs text-gray-600 text-center">
                  Funds Locked & Verified
                </p>
              </div>

              {/* Arrow */}
              <div className="hidden md:block text-2xl text-gray-400">→</div>
              <div className="md:hidden text-2xl text-gray-400">↓</div>

              {/* Seller */}
              <div className="flex flex-col items-center">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-2">
                  <svg
                    className="w-8 h-8 text-green-600"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" />
                  </svg>
                </div>
                <p className="text-sm font-semibold text-gray-700">Seller</p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
