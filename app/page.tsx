'use client';

import Header from './components/ui/Header';
import FilterBar from './components/ui/FilterBar';
import RestaurantCard from './components/restaurant/RestaurantCard';
import { useApp } from './context/AppContext';
import { mockRestaurants } from '@/app/data/restaurants';
import { mockMenuItems } from '@/app/data/menuItems';
import { ShoppingBag } from 'lucide-react';
import { useCart } from './context/CartContext';
import { useRouter } from 'next/navigation';

export default function Home() {
  const { filteredRestaurants } = useApp();
  const { cartItemCount, cartTotal } = useCart();
  const router = useRouter();

  return (
    <div className="min-h-screen">
      <Header />
      <FilterBar />
      
      <main className="max-w-7xl mx-auto px-4 py-8">
        <h2 className="text-2xl font-bold mb-6">
          All restaurants ({filteredRestaurants.length})
        </h2>
        
        {filteredRestaurants.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-500">No restaurants found</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredRestaurants.map((restaurant) => (
              <RestaurantCard key={restaurant.id} restaurant={restaurant} />
            ))}
          </div>
        )}
      </main>
      {/* Cart Footer */}
{cartItemCount > 0 && (
  <div className="fixed bottom-0 left-0 right-0 bg-black text-white p-4 z-[45] flex items-center justify-between">
    <div className="max-w-7xl mx-auto flex items-center justify-between">
      <div className="flex items-center gap-3">
        <ShoppingBag size={24} />
        <div>
          <div className="font-medium">{cartItemCount} item{cartItemCount > 1 ? 's' : ''}</div>
          <div className="text-sm">${cartTotal.toFixed(2)}</div>
        </div>
      </div>
      <button 
        onClick={() => router.push('/cart')}
        className="bg-white text-black px-8 py-3 rounded-full font-medium hover:bg-gray-100 transition-colors"
      >
        View cart
      </button>
    </div>
  </div>
)}
    </div>
  );
}