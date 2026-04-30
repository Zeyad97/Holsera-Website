'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const steps = [
  {
    title: 'Transaction Initiated',
    description: 'Funds are secured within Holsera',
    icon: '→',
  },
  {
    title: 'Service Delivery',
    description: 'Seller fulfills agreed terms',
    icon: '📦',
  },
  {
    title: 'Verification Layer',
    description: 'Buyer confirms outcome',
    icon: '✓',
  },
  {
    title: 'Settlement',
    description: 'Funds are released securely',
    icon: '✨',
  },
];

export default function HowItWorks() {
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
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  };

  return (
    <section id="how-it-works" className="py-32 px-4 bg-white">
      <div className="max-w-6xl mx-auto">
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
        >
          <motion.h2
            variants={itemVariants}
            className="text-4xl md:text-5xl font-bold text-gray-900 mb-16 text-center"
          >
            How It Works
          </motion.h2>

          {/* Process Steps */}
          <div className="grid md:grid-cols-4 gap-8">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className="relative"
              >
                {/* Step Card */}
                <div className="p-8 bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl border border-blue-200 hover:shadow-lg transition-all">
                  {/* Step Number */}
                  <div className="w-12 h-12 bg-gradient-to-r from-blue-600 to-blue-900 text-white rounded-full flex items-center justify-center font-bold mb-4 text-lg">
                    {index + 1}
                  </div>

                  <h3 className="text-lg font-bold text-gray-900 mb-2">
                    {step.title}
                  </h3>
                  <p className="text-gray-600 mb-4">{step.description}</p>

                  {/* Animated indicator */}
                  <motion.div
                    animate={{ scale: [1, 1.1, 1] }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      delay: index * 0.2,
                    }}
                    className="w-8 h-8 mx-auto bg-blue-200 rounded-full flex items-center justify-center text-2xl"
                  >
                    {step.icon}
                  </motion.div>
                </div>

                {/* Connector Line */}
                {index < steps.length - 1 && (
                  <div className="hidden md:block absolute top-1/2 -right-4 w-8 h-0.5 bg-gradient-to-r from-blue-400 to-transparent"></div>
                )}
              </motion.div>
            ))}
          </div>

          {/* Mobile Vertical Connector */}
          <div className="md:hidden mt-8 pl-6 border-l-2 border-blue-300">
            <p className="text-gray-600 text-sm">
              Each step flows seamlessly to the next, ensuring transaction
              integrity.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
