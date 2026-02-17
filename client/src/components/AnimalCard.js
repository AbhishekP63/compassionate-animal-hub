import React from 'react';
import { Link } from 'react-router-dom';
import { FaMapMarkerAlt, FaHeart } from 'react-icons/fa';
import { motion } from 'framer-motion';

const AnimalCard = ({ animal }) => {
  const getStatusColor = (status) => {
    switch (status) {
      case 'Available':
        return 'status-available';
      case 'Adopted':
        return 'status-adopted';
      case 'Medical Care':
        return 'status-medical';
      case 'In Foster':
        return 'status-foster';
      default:
        return 'bg-gray-200 text-gray-700';
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="bg-white rounded-2xl overflow-hidden shadow-lg card-hover"
    >
      {/* Image */}
      <div className="relative h-64 overflow-hidden">
        <img
          src={animal.imageUrl || 'https://images.unsplash.com/photo-1450778869180-41d0601e046e?w=800'}
          alt={animal.name}
          className="w-full h-full object-cover transform hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute top-4 right-4">
          <span className={`status-badge ${getStatusColor(animal.status)}`}>
            {animal.status}
          </span>
        </div>
        <button className="absolute top-4 left-4 bg-white/90 p-2 rounded-full hover:bg-white transition-colors">
          <FaHeart className="text-primary-500" />
        </button>
      </div>

      {/* Content */}
      <div className="p-6">
        <div className="flex justify-between items-start mb-3">
          <div>
            <h3 className="font-heading text-2xl font-bold text-gray-800 mb-1">
              {animal.name}
            </h3>
            <p className="text-gray-600 text-sm">
              {animal.breed || animal.species}
            </p>
          </div>
        </div>

        <div className="flex items-center text-gray-600 text-sm mb-4">
          <FaMapMarkerAlt className="mr-2 text-primary-500" />
          {animal.location}
        </div>

        <div className="flex gap-2 mb-4 flex-wrap">
          <span className="px-3 py-1 bg-primary-50 text-primary-700 rounded-full text-xs font-medium">
            {animal.age}
          </span>
          <span className="px-3 py-1 bg-secondary-50 text-secondary-700 rounded-full text-xs font-medium">
            {animal.gender}
          </span>
          <span className="px-3 py-1 bg-amber-50 text-amber-700 rounded-full text-xs font-medium">
            {animal.size}
          </span>
        </div>

        <p className="text-gray-600 text-sm mb-4 line-clamp-2">
          {animal.description}
        </p>

        <Link
          to={`/animals/${animal._id}`}
          className="block text-center btn-primary w-full"
        >
          Learn More
        </Link>
      </div>
    </motion.div>
  );
};

export default AnimalCard;
