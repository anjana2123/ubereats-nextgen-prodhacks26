'use client';

import { useApp } from '@/app/context/AppContext';

export default function FilterBar() {
  const { activeFilters, toggleFilter } = useApp();
  
  const filters = [
    'Offers',
    'Under 30 min',
    'Grocery',
    'Convenience',
    'Alcohol',
    'Deals',
    'Pickup',
    'Fast food',
  ];

  return (
    <div className="bg-white border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 py-3">
        <div className="flex gap-2 overflow-x-auto no-scrollbar">
          {filters.map((filter) => (
            <button
              key={filter}
              onClick={() => toggleFilter(filter)}
              className={`px-4 py-2 rounded-full border text-sm font-medium whitespace-nowrap transition-colors ${
                activeFilters.includes(filter)
                  ? 'bg-black text-white border-black'
                  : 'border-gray-300 hover:border-gray-400'
              }`}
            >
              {filter}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}