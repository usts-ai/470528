import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Header from '../components/Header';
import SearchBar from '../components/SearchBar';
import LockerCard from '../components/LockerCard';
import StatsSection from '../components/StatsSection';
import Footer from '../components/Footer';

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

const HomePage: React.FC = () => {
  const [lockers] = useState<Locker[]>([
    {
      id: '1',
      name: 'Casiers Gare Centrale',
      location: 'Paris, 75001',
      distance: '0.5 km',
      price: 8,
      rating: 4.8,
      available: 12,
      total: 20,
      image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800&h=600&fit=crop',
      features: ['24/7', 'Sécurisé', 'WiFi'],
    },
    {
      id: '2',
      name: 'Casiers Aéroport CDG',
      location: 'Roissy, 95700',
      distance: '2.3 km',
      price: 12,
      rating: 4.9,
      available: 8,
      total: 15,
      image: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=800&h=600&fit=crop',
      features: ['24/7', 'Sécurisé', 'Climatisé'],
    },
    {
      id: '3',
      name: 'Casiers Université',
      location: 'Paris, 75005',
      distance: '1.2 km',
      price: 6,
      rating: 4.7,
      available: 5,
      total: 10,
      image: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=800&h=600&fit=crop',
      features: ['Étudiant', 'WiFi', 'Économique'],
    },
    {
      id: '4',
      name: 'Casiers Centre Commercial',
      location: 'Paris, 75015',
      distance: '3.1 km',
      price: 10,
      rating: 4.6,
      available: 18,
      total: 25,
      image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&h=600&fit=crop',
      features: ['24/7', 'Grande capacité', 'WiFi'],
    },
    {
      id: '5',
      name: 'Casiers Gare du Nord',
      location: 'Paris, 75010',
      distance: '0.8 km',
      price: 9,
      rating: 4.8,
      available: 15,
      total: 30,
      image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=800&h=600&fit=crop',
      features: ['24/7', 'Sécurisé', 'Climatisé', 'WiFi'],
    },
    {
      id: '6',
      name: 'Casiers Métro République',
      location: 'Paris, 75003',
      distance: '1.5 km',
      price: 7,
      rating: 4.5,
      available: 3,
      total: 12,
      image: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=800&h=600&fit=crop',
      features: ['24/7', 'Économique', 'WiFi'],
    },
  ]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-blue-50">
      <Header />
      
      <motion.main
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        <section className="pt-6 pb-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center px-4 sm:px-6 lg:px-8 mb-8"
          >
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4 bg-gradient-to-r from-blue-600 via-purple-600 to-blue-600 bg-clip-text text-transparent">
              Trouvez votre casier en un clic
            </h1>
            <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto">
              Réservez un casier sécurisé près de chez vous, disponible 24/7. Simple, rapide et fiable.
            </p>
          </motion.div>

          <SearchBar />
        </section>

        <section className="px-4 sm:px-6 lg:px-8 py-8">
          <div className="max-w-7xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="flex items-center justify-between mb-6"
            >
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900">
                Casiers disponibles près de vous
              </h2>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="text-blue-600 font-semibold text-sm md:text-base flex items-center space-x-2"
              >
                <span>Voir tout</span>
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </motion.button>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
              {lockers.map((locker, index) => (
                <LockerCard key={locker.id} locker={locker} index={index} />
              ))}
            </div>
          </div>
        </section>

        <StatsSection />
      </motion.main>

      <Footer />
    </div>
  );
};

export default HomePage;
