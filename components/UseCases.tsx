'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const useCases = [
  {
    title: 'Freelancers & Clients',
    description:
      'Secure payment protection for project-based work with milestone-based releases',
    icon: '👨‍💼',
  },
  {
    title: 'SaaS Transactions',
    description: 'Guaranteed service delivery and license activation',
    icon: '☁️',
  },
  {
    title: 'Digital Services',
    description:
      'Escrow protection for design, development, and consulting work',
    icon: '💻',
  },
  {
    title: 'Marketplaces',
    description:
      'Multi-party transactions with built-in protection for buyers and sellers',
    icon: '🛍️',
  },
];

export default function UseCases() {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.2,
  });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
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
    <section id="usecases" className="py-32 px-4 bg-white">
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
            Use Cases
          </motion.h2>

          {/* Use Cases Grid */}
          <div className="grid md:grid-cols-2 gap-8">
            {useCases.map((useCase, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                whileHover={{ x: 5 }}
                className="p-8 bg-gray-50 rounded-xl border border-gray-200 hover:border-blue-300 hover:shadow-lg transition-all"
              >
                <div className="text-5xl mb-4">{useCase.icon}</div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">
                  {useCase.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {useCase.description}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
