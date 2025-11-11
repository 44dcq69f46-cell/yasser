"use client";

import { useState } from 'react';
import { motion } from 'framer-motion';
import { complements } from '@/data/complements';
import { useCart } from '@/context/CartContext';

export default function ComplementsPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedRegion, setSelectedRegion] = useState<string>('All');
  const { addToCart } = useCart();

  const regions = ['All', 'Asia', 'Europe', 'Latin America', 'Middle East', 'Africa'];

  const filteredComplements = complements.filter(complement => {
    const matchesSearch = complement.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         complement.region.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         complement.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesRegion = selectedRegion === 'All' || complement.region === selectedRegion;
    return matchesSearch && matchesRegion;
  });

  const handleAddToCart = (complement: typeof complements[0]) => {
    addToCart({
      id: complement.id,
      name: complement.name,
      price: complement.price,
      type: 'complement',
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-yellow-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-4">
            🍟 Perfect Complements
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Complete your meal with authentic sides and accompaniments. Every great dish deserves the perfect partner.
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
            placeholder="Search for complements or regions..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full px-6 py-4 rounded-full border-2 border-yellow-300 focus:border-yellow-500 focus:outline-none text-lg shadow-md"
          />
        </motion.div>

        {/* Region Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="mb-12"
        >
          <div className="flex flex-wrap gap-3 justify-center">
            {regions.map((region) => (
              <motion.button
                key={region}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setSelectedRegion(region)}
                className={`px-6 py-3 rounded-full font-semibold transition-all shadow-md ${
                  selectedRegion === region
                    ? 'bg-gradient-to-r from-yellow-500 to-orange-500 text-white shadow-lg'
                    : 'bg-white text-gray-700 hover:bg-yellow-100'
                }`}
              >
                {region}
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
          Showing {filteredComplements.length} {filteredComplements.length === 1 ? 'complement' : 'complements'}
        </motion.div>

        {/* Complements Grid */}
        {filteredComplements.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredComplements.map((complement, index) => (
              <motion.div
                key={complement.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05, duration: 0.5 }}
                whileHover={{ y: -8, scale: 1.02 }}
                className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-shadow"
              >
                <div className={`h-40 bg-gradient-to-br ${complement.imageGradient} relative`}>
                  <div className="absolute top-4 right-4">
                    <span className="bg-white text-gray-900 px-3 py-1 rounded-full text-xs font-bold shadow-md">
                      {complement.region}
                    </span>
                  </div>
                </div>

                <div className="p-6">
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">{complement.name}</h3>
                  
                  <p className="text-gray-700 text-sm mb-4">{complement.description}</p>

                  <div className="mb-4">
                    <p className="text-xs text-gray-500 font-semibold mb-2">Pairs well with:</p>
                    <div className="flex flex-wrap gap-1">
                      {complement.pairsWith.slice(0, 3).map((food, idx) => (
                        <span
                          key={idx}
                          className="bg-yellow-100 text-yellow-800 px-2 py-1 rounded-full text-xs"
                        >
                          {food}
                        </span>
                      ))}
                      {complement.pairsWith.length > 3 && (
                        <span className="text-yellow-600 text-xs px-2 py-1">
                          +{complement.pairsWith.length - 3} more
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="flex justify-between items-center">
                    <span className="text-2xl font-bold text-orange-600">${complement.price.toFixed(2)}</span>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => handleAddToCart(complement)}
                      className="bg-gradient-to-r from-yellow-500 to-orange-500 text-white px-6 py-2 rounded-full font-semibold shadow-md hover:shadow-lg transition-shadow"
                    >
                      Add to Cart
                    </motion.button>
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
            <h3 className="text-2xl font-bold text-gray-900 mb-2">No complements found</h3>
            <p className="text-gray-600">Try adjusting your search or filter criteria</p>
          </motion.div>
        )}
      </div>
    </div>
  );
}
