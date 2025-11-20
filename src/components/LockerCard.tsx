import React from 'react';
import { motion } from 'framer-motion';

interface Locker {
  id: string;
  name: string;
  location: string;
  distance: string;
  price: number;
  rating: number;
  available: number;
  total: number;
  image: string;
  features: string[];
}

interface LockerCardProps {
  locker: Locker;
  index: number;
}

const LockerCard: React.FC<LockerCardProps> = ({ locker, index }) => {
  const availabilityPercentage = (locker.available / locker.total) * 100;

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      whileHover={{ y: -8, scale: 1.02 }}
      className="bg-white rounded-2xl shadow-lg overflow-hidden cursor-pointer"
    >
      <div className="relative h-48 md:h-56 overflow-hidden">
        <motion.img
          src={locker.image}
          alt={locker.name}
          className="w-full h-full object-cover"
          whileHover={{ scale: 1.1 }}
          transition={{ duration: 0.3 }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
        
        <motion.div
          initial={{ opacity: 0 }}
          whileHover={{ opacity: 1 }}
          className="absolute top-4 right-4"
        >
          <button className="p-2 bg-white/90 backdrop-blur-sm rounded-full shadow-lg">
            <svg className="w-5 h-5 text-red-500" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
            </svg>
          </button>
        </motion.div>

        <div className="absolute bottom-4 left-4 right-4">
          <div className="flex items-center justify-between text-white">
            <div>
              <h3 className="text-lg md:text-xl font-bold mb-1">{locker.name}</h3>
              <div className="flex items-center space-x-2 text-sm">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <span>{locker.location}</span>
                <span className="mx-2">•</span>
                <span>{locker.distance}</span>
              </div>
            </div>
            <div className="flex items-center space-x-1 bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full">
              <svg className="w-4 h-4 text-yellow-400 fill-current" viewBox="0 0 24 24">
                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
              </svg>
              <span className="text-sm font-semibold">{locker.rating}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="p-4 md:p-6">
        <div className="mb-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-gray-600">Disponibilité</span>
            <span className="text-sm font-semibold text-gray-800">
              {locker.available}/{locker.total} casiers libres
            </span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${availabilityPercentage}%` }}
              transition={{ delay: index * 0.1 + 0.3, duration: 0.8 }}
              className={`h-full rounded-full ${
                availabilityPercentage > 50
                  ? 'bg-gradient-to-r from-green-400 to-green-600'
                  : availabilityPercentage > 20
                  ? 'bg-gradient-to-r from-yellow-400 to-yellow-600'
                  : 'bg-gradient-to-r from-red-400 to-red-600'
              }`}
            />
          </div>
        </div>

        <div className="flex flex-wrap gap-2 mb-4">
          {locker.features.map((feature, idx) => (
            <motion.span
              key={idx}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 + idx * 0.05 }}
              className="px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-xs font-medium"
            >
              {feature}
            </motion.span>
          ))}
        </div>

        <div className="flex items-center justify-between">
          <div>
            <span className="text-2xl md:text-3xl font-bold text-gray-900">{locker.price}€</span>
            <span className="text-sm text-gray-500 ml-1">/jour</span>
          </div>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl font-semibold shadow-lg hover:shadow-xl transition-shadow"
          >
            Réserver
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
};

export default LockerCard;
