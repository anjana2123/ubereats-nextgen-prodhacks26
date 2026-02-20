'use client';

import { MapPin, Search } from 'lucide-react';
import { useApp } from '@/app/context/AppContext';

export default function Header() {
  const { searchQuery, setSearchQuery } = useApp();

  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-8">
            <h1 className="text-2xl font-bold" style={{ color: '#06C167' }}>
              Uber Eats
            </h1>
            
            <button className="flex items-center gap-2 px-4 py-2 rounded-full bg-gray-100 hover:bg-gray-200 transition-colors">
              <MapPin size={20} />
              <div className="text-left">
                <div className="text-xs text-gray-500">Deliver now</div>
                <div className="text-sm font-medium">Pittsburgh, PA</div>
              </div>
            </button>
          </div>

          <div className="flex-1 max-w-xl mx-8">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search for restaurant or cuisine"
                className="w-full pl-12 pr-4 py-3 rounded-full bg-gray-100 focus:bg-white focus:ring-2 focus:ring-gray-300 outline-none transition-all"
              />
            </div>
          </div>

          <button className="px-6 py-2 rounded-full bg-black text-white hover:bg-gray-800 transition-colors">
            Sign in
          </button>
        </div>
      </div>
    </header>
  );
}