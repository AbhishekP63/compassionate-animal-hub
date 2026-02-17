import React, { createContext, useState, useContext, useEffect } from 'react';
import { getAnimals } from '../utils/api';

const AppContext = createContext();

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within AppProvider');
  }
  return context;
};

export const AppProvider = ({ children }) => {
  const [animals, setAnimals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    species: '',
    status: '',
    size: ''
  });

  useEffect(() => {
    fetchAnimals();
  }, [filters]);

  const fetchAnimals = async () => {
    try {
      setLoading(true);
      const response = await getAnimals(filters);
      setAnimals(response.data.data);
    } catch (error) {
      console.error('Error fetching animals:', error);
    } finally {
      setLoading(false);
    }
  };

  const updateFilters = (newFilters) => {
    setFilters({ ...filters, ...newFilters });
  };

  const clearFilters = () => {
    setFilters({ species: '', status: '', size: '' });
  };

  const value = {
    animals,
    loading,
    filters,
    updateFilters,
    clearFilters,
    refreshAnimals: fetchAnimals
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};
