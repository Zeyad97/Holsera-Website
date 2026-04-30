'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';

export default function Blog() {
  return (
    <div className="min-h-screen bg-white pt-32 pb-16 px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-6xl mx-auto"
      >
        <Link href="/" className="text-blue-600 hover:text-blue-700 text-sm font-semibold mb-8 inline-block">
          ← Back to home
        </Link>

        <div className="mb-12">
          <h1 className="text-5xl font-bold text-gray-900 mb-4">Blog</h1>
          <p className="text-xl text-gray-600">
            Coming soon. Insights about secure transactions and digital escrow.
          </p>
        </div>

        {/* Coming Soon Cards */}
        <div className="grid md:grid-cols-3 gap-8">
          {[1, 2, 3].map((i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="p-8 bg-gray-50 rounded-xl border border-gray-200 hover:border-blue-300 transition-all"
            >
              <div className="w-full h-48 bg-gradient-to-br from-blue-100 to-blue-200 rounded-lg mb-4"></div>
              <div className="h-6 bg-gray-300 rounded mb-3"></div>
              <div className="h-4 bg-gray-200 rounded mb-2"></div>
              <div className="h-4 bg-gray-200 rounded w-4/5"></div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
