"use client";

import { useState } from 'react';
import { motion } from 'framer-motion';
import { sauces } from '@/data/sauces';

export default function SaucesPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSpicyLevel, setSelectedSpicyLevel] = useState<number | null>(null);

  const filteredSauces = sauces.filter(sauce => {
    const matchesSearch = sauce.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         sauce.origin.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         sauce.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesSpicy = selectedSpicyLevel === null || sauce.spicyLevel === selectedSpicyLevel;
    return matchesSearch && matchesSpicy;
  });

  return (
    <div className="min-h-screen bg-gradient-to-b from-red-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-4">
            🥫 World Sauces & Condiments
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Elevate your street food experience with authentic sauces from around the globe. From mild to fiery, find the perfect complement.
          </p>
        </motion.div>

        {/* Search Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="mb-8"
        >
          <input
            type="text"
            placeholder="Search for sauces or origins..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full px-6 py-4 rounded-full border-2 border-red-300 focus:border-red-500 focus:outline-none text-lg shadow-md"
          />
        </motion.div>

        {/* Spicy Level Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="mb-12"
        >
          <div className="text-center mb-4">
            <h3 className="text-lg font-semibold text-gray-700">Filter by Heat Level</h3>
          </div>
          <div className="flex flex-wrap gap-3 justify-center">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setSelectedSpicyLevel(null)}
              className={`px-6 py-3 rounded-full font-semibold transition-all shadow-md ${
                selectedSpicyLevel === null
                  ? 'bg-gradient-to-r from-red-500 to-orange-500 text-white shadow-lg'
                  : 'bg-white text-gray-700 hover:bg-red-100'
              }`}
            >
              All Levels
            </motion.button>
            {[0, 1, 2, 3, 4, 5].map((level) => (
              <motion.button
                key={level}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setSelectedSpicyLevel(level)}
                className={`px-6 py-3 rounded-full font-semibold transition-all shadow-md ${
                  selectedSpicyLevel === level
                    ? 'bg-gradient-to-r from-red-500 to-orange-500 text-white shadow-lg'
                    : 'bg-white text-gray-700 hover:bg-red-100'
                }`}
              >
                {level === 0 ? 'Mild' : '🌶️'.repeat(level)}
              </motion.button>
            ))}
          </div>
        </motion.div>

        {/* Results Count */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="mb-6 text-center text-gray-600"
        >
          Showing {filteredSauces.length} {filteredSauces.length === 1 ? 'sauce' : 'sauces'}
        </motion.div>

        {/* Sauces Grid */}
        {filteredSauces.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredSauces.map((sauce, index) => (
              <motion.div
                key={sauce.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05, duration: 0.5 }}
                whileHover={{ y: -8, scale: 1.02 }}
                className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-shadow"
              >
                <div className={`h-40 bg-gradient-to-br ${sauce.imageGradient} relative`}>
                  <div className="absolute top-4 right-4">
                    <span className="bg-white text-gray-900 px-3 py-1 rounded-full text-xs font-bold shadow-md">
                      {sauce.origin}
                    </span>
                  </div>
                  <div className="absolute bottom-4 left-4">
                    <div className="flex gap-1">
                      {sauce.spicyLevel === 0 ? (
                        <span className="text-green-500 font-bold text-sm bg-white px-2 py-1 rounded-full">Mild</span>
                      ) : (
                        Array.from({ length: sauce.spicyLevel }).map((_, i) => (
                          <span key={i} className="text-red-500 text-xl">🌶️</span>
                        ))
                      )}
                    </div>
                  </div>
                </div>

                <div className="p-6">
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">{sauce.name}</h3>
                  
                  <p className="text-gray-700 text-sm mb-4">{sauce.description}</p>

                  <div className="mb-4">
                    <p className="text-xs text-gray-500 font-semibold mb-2">Ingredients:</p>
                    <div className="flex flex-wrap gap-1">
                      {sauce.ingredients.map((ingredient, idx) => (
                        <span
                          key={idx}
                          className="bg-red-100 text-red-800 px-2 py-1 rounded-full text-xs"
                        >
                          {ingredient}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div>
                    <p className="text-xs text-gray-500 font-semibold mb-2">Pairs well with:</p>
                    <div className="flex flex-wrap gap-1">
                      {sauce.pairsWith.slice(0, 3).map((food, idx) => (
                        <span
                          key={idx}
                          className="bg-orange-100 text-orange-800 px-2 py-1 rounded-full text-xs"
                        >
                          {food}
                        </span>
                      ))}
                      {sauce.pairsWith.length > 3 && (
                        <span className="text-orange-600 text-xs px-2 py-1">
                          +{sauce.pairsWith.length - 3} more
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-20"
          >
            <div className="text-6xl mb-4">🔍</div>
            <h3 className="text-2xl font-bold text-gray-900 mb-2">No sauces found</h3>
            <p className="text-gray-600">Try adjusting your search or filter criteria</p>
          </motion.div>
        )}
      </div>
    </div>
  );
}
