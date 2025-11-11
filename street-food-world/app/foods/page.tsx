"use client";

import { useState, useEffect, Suspense } from 'react';
import { motion } from 'framer-motion';
import { streetFoods } from '@/data/foods';
import FoodCard from '@/components/FoodCard';
import { useSearchParams } from 'next/navigation';

function FoodsContent() {
  const searchParams = useSearchParams();
  const regionParam = searchParams.get('region');
  
  const [selectedRegion, setSelectedRegion] = useState<string>(regionParam || 'All');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    if (regionParam) {
      setSelectedRegion(regionParam);
    }
  }, [regionParam]);

  const regions = ['All', 'Asia', 'Europe', 'Latin America', 'Middle East', 'Africa'];

  const filteredFoods = streetFoods.filter(food => {
    const matchesRegion = selectedRegion === 'All' || food.region === selectedRegion;
    const matchesSearch = food.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         food.country.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         food.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesRegion && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-gradient-to-b from-orange-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-4">
            🌮 Global Street Foods
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Discover authentic street food from every corner of the world. Each dish tells a story of culture, tradition, and flavor.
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
            placeholder="Search for foods, countries, or ingredients..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full px-6 py-4 rounded-full border-2 border-orange-300 focus:border-orange-500 focus:outline-none text-lg shadow-md"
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
                    ? 'bg-gradient-to-r from-orange-500 to-red-500 text-white shadow-lg'
                    : 'bg-white text-gray-700 hover:bg-orange-100'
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
          Showing {filteredFoods.length} {filteredFoods.length === 1 ? 'food' : 'foods'}
        </motion.div>

        {/* Food Grid */}
        {filteredFoods.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredFoods.map((food, index) => (
              <motion.div
                key={food.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05, duration: 0.5 }}
              >
                <FoodCard food={food} />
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
            <h3 className="text-2xl font-bold text-gray-900 mb-2">No foods found</h3>
            <p className="text-gray-600">Try adjusting your search or filter criteria</p>
          </motion.div>
        )}
      </div>
    </div>
  );
}

export default function FoodsPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-gradient-to-b from-orange-50 to-white flex items-center justify-center">
        <div className="text-center">
          <div className="text-6xl mb-4 animate-bounce">🌮</div>
          <p className="text-xl text-gray-600">Loading delicious foods...</p>
        </div>
      </div>
    }>
      <FoodsContent />
    </Suspense>
  );
}
