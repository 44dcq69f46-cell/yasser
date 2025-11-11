"use client";

import Link from 'next/link';
import { useCart } from '@/context/CartContext';
import { motion } from 'framer-motion';
import { useState } from 'react';

export default function Navbar() {
  const { getTotalItems } = useCart();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navLinks = [
    { href: '/', label: 'Home' },
    { href: '/foods', label: 'Street Foods' },
    { href: '/sauces', label: 'Sauces' },
    { href: '/complements', label: 'Complements' },
    { href: '/faq', label: 'FAQ' },
  ];

  return (
    <nav className="bg-gradient-to-r from-orange-600 via-red-600 to-pink-600 text-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link href="/" className="flex items-center space-x-2">
            <motion.div
              whileHover={{ scale: 1.1, rotate: 5 }}
              className="text-2xl font-bold"
            >
              🌮 Street Food World
            </motion.div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-6">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="hover:text-yellow-300 transition-colors duration-200 font-medium"
              >
                {link.label}
              </Link>
            ))}
            <Link href="/checkout">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-white text-orange-600 px-4 py-2 rounded-full font-semibold flex items-center space-x-2 shadow-md hover:shadow-lg transition-shadow"
              >
                <span>🛒 Cart</span>
                {getTotalItems() > 0 && (
                  <span className="bg-orange-600 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm">
                    {getTotalItems()}
                  </span>
                )}
              </motion.button>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2"
          >
            <div className="w-6 h-5 flex flex-col justify-between">
              <span className={`bg-white h-0.5 w-full transition-all ${isMenuOpen ? 'rotate-45 translate-y-2' : ''}`}></span>
              <span className={`bg-white h-0.5 w-full transition-all ${isMenuOpen ? 'opacity-0' : ''}`}></span>
              <span className={`bg-white h-0.5 w-full transition-all ${isMenuOpen ? '-rotate-45 -translate-y-2' : ''}`}></span>
            </div>
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="md:hidden pb-4"
          >
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="block py-2 hover:text-yellow-300 transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <Link href="/checkout" onClick={() => setIsMenuOpen(false)}>
              <button className="mt-2 bg-white text-orange-600 px-4 py-2 rounded-full font-semibold w-full flex items-center justify-center space-x-2">
                <span>🛒 Cart</span>
                {getTotalItems() > 0 && (
                  <span className="bg-orange-600 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm">
                    {getTotalItems()}
                  </span>
                )}
              </button>
            </Link>
          </motion.div>
        )}
      </div>
    </nav>
  );
}
