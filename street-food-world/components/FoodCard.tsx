"use client";

import { motion } from 'framer-motion';
import { StreetFood } from '@/types';
import { useCart } from '@/context/CartContext';

interface FoodCardProps {
  food: StreetFood;
}

export default function FoodCard({ food }: FoodCardProps) {
  const { addToCart } = useCart();

  const handleAddToCart = () => {
    addToCart({
      id: food.id,
      name: food.name,
      price: food.price,
      type: 'food',
    });
  };

  return (
    <motion.div
      whileHover={{ y: -8, scale: 1.02 }}
      transition={{ duration: 0.3 }}
      className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-shadow"
    >
      <div className={`h-48 bg-gradient-to-br ${food.imageGradient} relative`}>
        <div className="absolute top-4 right-4 flex flex-col gap-2">
          {food.popular && (
            <span className="bg-yellow-400 text-gray-900 px-3 py-1 rounded-full text-xs font-bold shadow-md">
              ⭐ Popular
            </span>
          )}
          {food.vegetarian && (
            <span className="bg-green-500 text-white px-3 py-1 rounded-full text-xs font-bold shadow-md">
              🌱 Veggie
            </span>
          )}
        </div>
        <div className="absolute bottom-4 left-4">
          <div className="flex gap-1">
            {Array.from({ length: food.spicyLevel }).map((_, i) => (
              <span key={i} className="text-red-500 text-xl">🌶️</span>
            ))}
          </div>
        </div>
      </div>

      <div className="p-6">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-xl font-bold text-gray-900">{food.name}</h3>
          <span className="text-2xl">{food.country === 'Thailand' ? '🇹🇭' : food.country === 'Japan' ? '🇯🇵' : food.country === 'Vietnam' ? '🇻🇳' : food.country === 'India' ? '🇮🇳' : food.country === 'Indonesia' ? '🇮🇩' : food.country === 'France' ? '🇫🇷' : food.country === 'Germany' ? '🇩🇪' : food.country === 'Spain' ? '🇪🇸' : food.country === 'United Kingdom' ? '🇬🇧' : food.country === 'Mexico' ? '🇲🇽' : food.country === 'Argentina' ? '🇦🇷' : food.country === 'Venezuela' ? '🇻🇪' : food.country === 'Peru' ? '🇵🇪' : food.country === 'Lebanon' ? '🇱🇧' : food.country === 'Turkey' ? '🇹🇷' : food.country === 'South Africa' ? '🇿🇦' : food.country === 'Nigeria' ? '🇳🇬' : food.country === 'Egypt' ? '🇪🇬' : food.country === 'Tunisia' ? '🇹🇳' : '🌍'}</span>
        </div>
        
        <p className="text-sm text-gray-600 mb-1 font-medium">{food.country} • {food.region}</p>
        
        <p className="text-gray-700 text-sm mb-4 line-clamp-3">{food.description}</p>

        <div className="mb-4">
          <p className="text-xs text-gray-500 font-semibold mb-2">Key Ingredients:</p>
          <div className="flex flex-wrap gap-1">
            {food.ingredients.slice(0, 4).map((ingredient, index) => (
              <span
                key={index}
                className="bg-orange-100 text-orange-800 px-2 py-1 rounded-full text-xs"
              >
                {ingredient}
              </span>
            ))}
            {food.ingredients.length > 4 && (
              <span className="text-orange-600 text-xs px-2 py-1">
                +{food.ingredients.length - 4} more
              </span>
            )}
          </div>
        </div>

        <div className="flex justify-between items-center">
          <span className="text-2xl font-bold text-orange-600">${food.price.toFixed(2)}</span>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleAddToCart}
            className="bg-gradient-to-r from-orange-500 to-red-500 text-white px-6 py-2 rounded-full font-semibold shadow-md hover:shadow-lg transition-shadow"
          >
            Add to Cart
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
}
