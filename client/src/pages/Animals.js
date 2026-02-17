import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import AnimalCard from '../components/AnimalCard';
import { FaFilter, FaTimes } from 'react-icons/fa';
import { motion } from 'framer-motion';

const Animals = () => {
  const { animals, loading, filters, updateFilters, clearFilters } = useApp();
  const [showFilters, setShowFilters] = useState(false);

  const filterOptions = {
    species: ['Dog', 'Cat', 'Bird', 'Rabbit', 'Other'],
    status: ['Available', 'Adopted', 'In Foster', 'Medical Care'],
    size: ['Small', 'Medium', 'Large']
  };

  const handleFilterChange = (type, value) => {
    updateFilters({ [type]: filters[type] === value ? '' : value });
  };

  const activeFiltersCount = Object.values(filters).filter(v => v !== '').length;

  return (
    <div className="min-h-screen gradient-warm py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="font-heading text-5xl md:text-6xl font-bold text-gray-800 mb-4">
            Find Your Perfect Companion
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Browse our loving animals looking for their forever homes
          </p>
        </motion.div>

        {/* Filter Toggle Button */}
        <div className="mb-8 flex justify-between items-center">
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="flex items-center gap-2 btn-secondary"
          >
            <FaFilter />
            Filters
            {activeFiltersCount > 0 && (
              <span className="bg-white text-earth px-2 py-0.5 rounded-full text-sm">
                {activeFiltersCount}
              </span>
            )}
          </button>
          
          {activeFiltersCount > 0 && (
            <button
              onClick={clearFilters}
              className="flex items-center gap-2 text-gray-600 hover:text-primary-600 transition-colors"
            >
              <FaTimes />
              Clear All
            </button>
          )}
        </div>

        {/* Filters */}
        {showFilters && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="bg-white rounded-2xl shadow-lg p-6 mb-8"
          >
            <div className="grid md:grid-cols-3 gap-6">
              {/* Species Filter */}
              <div>
                <h3 className="font-semibold text-gray-800 mb-3">Species</h3>
                <div className="flex flex-wrap gap-2">
                  {filterOptions.species.map((option) => (
                    <button
                      key={option}
                      onClick={() => handleFilterChange('species', option)}
                      className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                        filters.species === option
                          ? 'bg-primary-600 text-white'
                          : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                      }`}
                    >
                      {option}
                    </button>
                  ))}
                </div>
              </div>

              {/* Status Filter */}
              <div>
                <h3 className="font-semibold text-gray-800 mb-3">Status</h3>
                <div className="flex flex-wrap gap-2">
                  {filterOptions.status.map((option) => (
                    <button
                      key={option}
                      onClick={() => handleFilterChange('status', option)}
                      className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                        filters.status === option
                          ? 'bg-secondary-600 text-white'
                          : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                      }`}
                    >
                      {option}
                    </button>
                  ))}
                </div>
              </div>

              {/* Size Filter */}
              <div>
                <h3 className="font-semibold text-gray-800 mb-3">Size</h3>
                <div className="flex flex-wrap gap-2">
                  {filterOptions.size.map((option) => (
                    <button
                      key={option}
                      onClick={() => handleFilterChange('size', option)}
                      className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                        filters.size === option
                          ? 'bg-amber-600 text-white'
                          : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                      }`}
                    >
                      {option}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* Animals Grid */}
        {loading ? (
          <div className="flex justify-center items-center min-h-[400px]">
            <div className="spinner"></div>
          </div>
        ) : animals.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-2xl text-gray-600 mb-4">No animals found matching your criteria</p>
            <button onClick={clearFilters} className="btn-primary">
              Clear Filters
            </button>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {animals.map((animal) => (
              <AnimalCard key={animal._id} animal={animal} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Animals;
