'use client';

import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';

export default function Dashboard() {
  const { user, userProfile, loading, logout } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && !user) {
      router.push('/login');
    }
  }, [user, loading, router]);

  const handleLogout = async () => {
    await logout();
    router.push('/');
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-white flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (!user) return null;

  // Get initials for avatar if no photo URL
  const getInitials = (name: string | null) => {
    if (!name) return 'U';
    return name
      .split(' ')
      .map((n) => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  const displayName = userProfile?.displayName || user.email?.split('@')[0] || 'User';
  const photoURL = userProfile?.photoURL;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-white pt-32 pb-16 px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-4xl mx-auto"
      >
        <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-200">
          {/* Header with Profile */}
          <div className="flex items-center justify-between mb-8 pb-8 border-b border-gray-200">
            <div className="flex items-center gap-6">
              {/* Profile Picture or Avatar */}
              {photoURL ? (
                <img
                  src={photoURL}
                  alt={displayName}
                  className="w-20 h-20 rounded-full object-cover border-4 border-blue-600"
                />
              ) : (
                <div className="w-20 h-20 bg-gradient-to-br from-blue-600 to-blue-900 rounded-full flex items-center justify-center text-white text-2xl font-bold border-4 border-blue-400">
                  {getInitials(displayName)}
                </div>
              )}

              {/* User Info */}
              <div>
                <h1 className="text-3xl font-bold text-gray-900">{displayName}</h1>
                <p className="text-gray-600 mt-1">{userProfile?.email || user.email}</p>
                <p className="text-sm text-green-600 mt-2">✓ Account Verified</p>
              </div>
            </div>

            {/* Logout Button */}
            <button
              onClick={handleLogout}
              className="px-6 py-2 bg-red-50 text-red-600 font-bold rounded-lg hover:bg-red-100 border border-red-200 transition"
            >
              Logout
            </button>
          </div>

          {/* Quick Stats */}
          <div className="grid md:grid-cols-3 gap-6 mb-12">
            <motion.div
              whileHover={{ y: -5 }}
              className="p-6 bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl border border-blue-200"
            >
              <p className="text-sm text-gray-600 mb-2">Account Status</p>
              <p className="text-2xl font-bold text-gray-900">Active</p>
              <p className="text-xs text-green-600 mt-2">✓ Verified</p>
            </motion.div>

            <motion.div
              whileHover={{ y: -5 }}
              className="p-6 bg-gradient-to-br from-green-50 to-green-100 rounded-xl border border-green-200"
            >
              <p className="text-sm text-gray-600 mb-2">Transactions</p>
              <p className="text-2xl font-bold text-gray-900">0</p>
              <p className="text-xs text-gray-600 mt-2">Ready to transact</p>
            </motion.div>

            <motion.div
              whileHover={{ y: -5 }}
              className="p-6 bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl border border-purple-200"
            >
              <p className="text-sm text-gray-600 mb-2">Access Tier</p>
              <p className="text-2xl font-bold text-gray-900">Early</p>
              <p className="text-xs text-purple-600 mt-2">Priority access</p>
            </motion.div>
          </div>

          {/* Features */}
          <div className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">
              Available Features
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              {[
                'Secure Escrow Management',
                'Transaction Verification',
                'Dispute Resolution',
                'Identity Verification',
              ].map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-center gap-4 p-4 bg-gray-50 rounded-lg border border-gray-200"
                >
                  <div className="w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-bold">
                    ✓
                  </div>
                  <span className="text-gray-700">{feature}</span>
                </motion.div>
              ))}
            </div>
          </div>

          {/* CTA */}
          <div className="bg-gradient-to-r from-blue-600 to-blue-900 text-white rounded-xl p-8 text-center">
            <h3 className="text-2xl font-bold mb-4">Ready to get started?</h3>
            <p className="mb-6">
              Contact our team to set up your first transaction.
            </p>
            <a
              href="mailto:team@holsera.io"
              className="inline-block px-8 py-3 bg-white text-blue-600 font-bold rounded-lg hover:bg-blue-50 transition"
            >
              Get Support
            </a>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
