'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';
import { motion } from 'framer-motion';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const { user, logout } = useAuth();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/80 border-b border-gray-200'
          : 'bg-transparent'
      } backdrop-blur-md`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-blue-900 rounded-lg flex items-center justify-center group-hover:shadow-lg transition">
              <svg className="w-6 h-6" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M30 20L60 20L60 50L40 70L30 70Z" fill="white" />
                <path d="M60 40L80 40L80 80L70 80L70 50Z" fill="white" />
              </svg>
            </div>
            <span className="text-xl font-bold hidden sm:inline text-gray-900">
              Holsera
            </span>
          </Link>

          {/* Center Navigation */}
          <div className="hidden md:flex items-center space-x-8 text-gray-700">
            <Link href="#product" className="hover:text-blue-600 transition">
              Product
            </Link>
            <Link href="#security" className="hover:text-blue-600 transition">
              Security
            </Link>
            <Link href="#developers" className="hover:text-blue-600 transition">
              Developers
            </Link>
            <Link href="#usecases" className="hover:text-blue-600 transition">
              Use Cases
            </Link>
            <Link href="#company" className="hover:text-blue-600 transition">
              Company
            </Link>
            <Link href="/policy" className="hover:text-blue-600 transition">
              Policy
            </Link>
          </div>

          {/* Right Side - Auth & CTA */}
          <div className="flex items-center space-x-4">
            {user ? (
              <div className="relative">
                <button
                  onClick={() => setDropdownOpen(!dropdownOpen)}
                  className="flex items-center space-x-2 px-3 py-2 rounded-lg transition bg-gray-100 hover:bg-gray-200 text-gray-900"
                >
                  <div className="w-6 h-6 rounded-full bg-blue-600 flex items-center justify-center text-white text-xs font-bold">
                    {user.email?.charAt(0).toUpperCase()}
                  </div>
                  <span className="text-sm font-medium hidden sm:inline max-w-[100px] truncate">
                    {user.displayName || user.email?.split('@')[0]}
                  </span>
                  <svg className={`w-4 h-4 transition ${dropdownOpen ? 'rotate-180' : ''}`} fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                  </svg>
                </button>

                {/* Dropdown Menu */}
                {dropdownOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="absolute right-0 mt-2 w-48 rounded-lg shadow-lg bg-white border border-gray-200"
                  >
                    <div className="p-3 border-b border-gray-200">
                      <p className="text-sm font-medium text-gray-900">
                        {user.displayName || user.email}
                      </p>
                      <p className="text-xs text-gray-500">
                        {user.email}
                      </p>
                    </div>

                    <Link
                      href="/dashboard"
                      className="block w-full text-left px-4 py-2 text-sm transition text-gray-700 hover:bg-gray-100"
                      onClick={() => setDropdownOpen(false)}
                    >
                      📊 Dashboard
                    </Link>

                    <button
                      onClick={() => {
                        logout();
                        setDropdownOpen(false);
                      }}
                      className="block w-full text-left px-4 py-2 text-sm transition text-gray-700 hover:bg-gray-100"
                    >
                      🚪 Logout
                    </button>
                  </motion.div>
                )}
              </div>
            ) : (
              <>
                <Link href="/login" className="text-sm text-gray-700 hover:text-blue-600 transition">
                  Login
                </Link>
                <Link href="/signup" className="px-6 py-2 bg-gradient-to-r from-blue-600 to-blue-900 text-white rounded-lg hover:shadow-lg transition text-sm">
                  Get Early Access
                </Link>
              </>
            )}
          </div>
        </div>
      </div>

    </nav>
  );
}
