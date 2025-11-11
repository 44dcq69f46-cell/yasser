"use client";

import { motion } from 'framer-motion';
import Link from 'next/link';
import { streetFoods } from '@/data/foods';
import FoodCard from '@/components/FoodCard';

export default function Home() {
  const popularFoods = streetFoods.filter(food => food.popular).slice(0, 6);
  const regions = ['Asia', 'Europe', 'Latin America', 'Middle East', 'Africa'];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-orange-500 via-red-500 to-pink-600 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 text-9xl">🌮</div>
          <div className="absolute top-40 right-20 text-8xl">🍜</div>
          <div className="absolute bottom-20 left-1/4 text-7xl">🥙</div>
          <div className="absolute bottom-40 right-1/3 text-9xl">🍕</div>
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <motion.h1
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.5 }}
              className="text-5xl md:text-7xl font-bold mb-6"
            >
              🌍 Street Food World
            </motion.h1>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto"
            >
              Embark on a culinary journey across continents. Discover authentic street food flavors from Asia, Europe, Latin America, Middle East, and Africa.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.8 }}
              className="flex flex-col sm:flex-row gap-4 justify-center"
            >
              <Link href="/foods">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-white text-orange-600 px-8 py-4 rounded-full text-lg font-bold shadow-2xl hover:shadow-3xl transition-shadow"
                >
                  Explore Foods 🍴
                </motion.button>
              </Link>
              <Link href="/checkout">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-yellow-400 text-gray-900 px-8 py-4 rounded-full text-lg font-bold shadow-2xl hover:shadow-3xl transition-shadow"
                >
                  Order Now 🛒
                </motion.button>
              </Link>
            </motion.div>
          </motion.div>
        </div>

        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M0 120L60 105C120 90 240 60 360 45C480 30 600 30 720 37.5C840 45 960 60 1080 67.5C1200 75 1320 75 1380 75L1440 75V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z" fill="white"/>
          </svg>
        </div>
      </section>

      {/* Regions Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Explore by Region
            </h2>
            <p className="text-xl text-gray-600">
              Travel the world through authentic street food
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
            {regions.map((region, index) => (
              <motion.div
                key={region}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                whileHover={{ scale: 1.05, y: -5 }}
              >
                <Link href={`/foods?region=${encodeURIComponent(region)}`}>
                  <div className="bg-gradient-to-br from-orange-400 to-red-500 rounded-2xl p-8 text-center text-white shadow-lg hover:shadow-2xl transition-shadow cursor-pointer">
                    <div className="text-5xl mb-3">
                      {region === 'Asia' ? '🥢' : region === 'Europe' ? '🍽️' : region === 'Latin America' ? '🌶️' : region === 'Middle East' ? '🥙' : '🌍'}
                    </div>
                    <h3 className="text-lg font-bold">{region}</h3>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Popular Foods Section */}
      <section className="py-16 bg-gradient-to-b from-white to-orange-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              ⭐ Popular Street Foods
            </h2>
            <p className="text-xl text-gray-600">
              Fan favorites from around the globe
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {popularFoods.map((food, index) => (
              <motion.div
                key={food.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
              >
                <FoodCard food={food} />
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.6, duration: 0.6 }}
            className="text-center mt-12"
          >
            <Link href="/foods">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-gradient-to-r from-orange-500 to-red-500 text-white px-8 py-4 rounded-full text-lg font-bold shadow-lg hover:shadow-xl transition-shadow"
              >
                View All Foods →
              </motion.button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center p-8 bg-gradient-to-br from-orange-100 to-red-100 rounded-2xl"
            >
              <div className="text-6xl mb-4">🥫</div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Authentic Sauces</h3>
              <p className="text-gray-700">
                Explore our collection of traditional sauces and condiments from around the world
              </p>
              <Link href="/sauces">
                <button className="mt-4 text-orange-600 font-semibold hover:text-orange-700">
                  Discover Sauces →
                </button>
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="text-center p-8 bg-gradient-to-br from-yellow-100 to-orange-100 rounded-2xl"
            >
              <div className="text-6xl mb-4">🍟</div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Perfect Complements</h3>
              <p className="text-gray-700">
                Find the perfect sides and accompaniments to complete your meal
              </p>
              <Link href="/complements">
                <button className="mt-4 text-orange-600 font-semibold hover:text-orange-700">
                  View Complements →
                </button>
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="text-center p-8 bg-gradient-to-br from-pink-100 to-red-100 rounded-2xl"
            >
              <div className="text-6xl mb-4">💳</div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Easy Ordering</h3>
              <p className="text-gray-700">
                Simple checkout process with secure payment options
              </p>
              <Link href="/checkout">
                <button className="mt-4 text-orange-600 font-semibold hover:text-orange-700">
                  Order Now →
                </button>
              </Link>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
