'use client';

import { createContext, useContext, useState, ReactNode } from 'react';
import { Restaurant } from '@/app/types';
import { mockRestaurants } from '@/app/data/restaurants';

interface AppContextType {
  restaurants: Restaurant[];
  filteredRestaurants: Restaurant[];
  searchQuery: string;
  activeFilters: string[];
  setSearchQuery: (query: string) => void;
  toggleFilter: (filter: string) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [restaurants] = useState<Restaurant[]>(mockRestaurants);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilters, setActiveFilters] = useState<string[]>([]);

  const toggleFilter = (filter: string) => {
    setActiveFilters(prev =>
      prev.includes(filter)
        ? prev.filter(f => f !== filter)
        : [...prev, filter]
    );
  };

const filteredRestaurants = restaurants.filter(restaurant => {
  // Search filter
  const matchesSearch = searchQuery === '' ||
    restaurant.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    restaurant.cuisine.toLowerCase().includes(searchQuery.toLowerCase());

  // Active filters - ALL must match (AND logic)
  let matchesFilters = true;
  
  if (activeFilters.includes('Under 30 min')) {
    const maxTime = parseInt(restaurant.deliveryTime.split('-')[1]);
    matchesFilters = matchesFilters && maxTime <= 30;
  }
  
  if (activeFilters.includes('Fast food')) {
    matchesFilters = matchesFilters && 
      (restaurant.cuisine === 'American' || (restaurant.tags?.includes('Fast Food') ?? false));
  }

  if (activeFilters.includes('Deals')) {
    matchesFilters = matchesFilters && restaurant.deliveryFee < 2.5;
  }

  if (activeFilters.includes('Offers')) {
    matchesFilters = matchesFilters && restaurant.deliveryFee <= 2.49;
  }

  if (activeFilters.includes('Grocery')) {
    matchesFilters = matchesFilters && restaurant.cuisine === 'Grocery';
  }

  if (activeFilters.includes('Convenience')) {
    matchesFilters = matchesFilters && restaurant.cuisine === 'Convenience';
  }

  if (activeFilters.includes('Alcohol')) {
    matchesFilters = matchesFilters && (restaurant.tags?.includes('Alcohol') ?? false);
  }

  if (activeFilters.includes('Pickup')) {
    matchesFilters = matchesFilters && (restaurant.tags?.includes('Pickup') ?? false);
  }

  return matchesSearch && matchesFilters;
});

  return (
    <AppContext.Provider
      value={{
        restaurants,
        filteredRestaurants,
        searchQuery,
        activeFilters,
        setSearchQuery,
        toggleFilter,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within AppProvider');
  return context;
};