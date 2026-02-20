'use client';

import { useParams, useRouter } from 'next/navigation';
import { ArrowLeft, Star, Clock } from 'lucide-react';
import Image from 'next/image';
import { mockRestaurants } from '@/app/data/restaurants';
import { mockMenuItems } from '@/app/data/menuItems';
import { MenuItem } from '@/app/types';
import AddItemModal from '@/app/components/restaurant/AddItemModal';
import { useState } from 'react';
import { ShoppingBag } from 'lucide-react';
import { useCart } from '@/app/context/CartContext';

export default function RestaurantPage() {
  const params = useParams();
  const router = useRouter();
  const restaurantId = params.id as string;
  
  const restaurant = mockRestaurants.find(r => r.id === restaurantId);
  const menuItems = mockMenuItems.filter(item => item.restaurantId === restaurantId);
  const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null);
  const { cart, cartTotal, cartItemCount } = useCart();

  if (!restaurant) {
    return <div className="p-8">Restaurant not found</div>;
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="sticky top-0 z-50 bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <button 
            onClick={() => router.back()} 
            className="flex items-center gap-2 hover:bg-gray-100 p-2 rounded-full transition-colors"
          >
            <ArrowLeft size={20} />
          </button>
          <h1 className="text-lg font-medium">{restaurant.name}</h1>
          <div className="w-10"></div>
        </div>
      </div>

      {/* Restaurant Hero Image */}
      <div className="relative h-64">
        <Image 
          src={restaurant.image} 
          alt={restaurant.name} 
          fill 
          className="object-cover" 
        />
      </div>

      {/* Restaurant Info */}
      <div className="max-w-7xl mx-auto px-4 py-6 border-b border-gray-200">
        <h1 className="text-3xl font-bold mb-2">{restaurant.name}</h1>
        <div className="flex items-center gap-4 text-sm text-gray-600">
          <div className="flex items-center gap-1">
            <Star size={16} fill="currentColor" />
            <span className="font-medium">{restaurant.rating}</span>
            <span>({restaurant.reviewCount}+)</span>
          </div>
          <span>•</span>
          <span>{restaurant.priceRange}</span>
          <span>•</span>
          <span>{restaurant.cuisine}</span>
          <span>•</span>
          <div className="flex items-center gap-1">
            <Clock size={16} />
            <span>{restaurant.deliveryTime}</span>
          </div>
        </div>
        <div className="mt-2 text-sm">
          ${restaurant.deliveryFee} delivery fee
        </div>
      </div>

      {/* Menu */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        <h2 className="text-2xl font-bold mb-6">Menu</h2>
        
        {menuItems.length === 0 ? (
          <div className="text-gray-500">No items available</div>
        ) : (
          <div className="space-y-4">
            {menuItems.map(item => (
              <div key={item.id} className="flex gap-4 pb-4 border-b border-gray-100">
                <div className="flex-1">
                  <div className="flex items-start gap-2 mb-1">
                    <h4 className="font-medium">{item.name}</h4>
                    {item.isBestseller && (
                      <span className="text-xs bg-orange-100 text-orange-700 px-2 py-1 rounded">Bestseller</span>
                    )}
                  </div>
                  <p className="text-sm text-gray-600 mb-2">{item.description}</p>
                  <p className="font-medium">${item.price.toFixed(2)}</p>
                  {item.allergens && item.allergens.length > 0 && (
                    <div className="flex gap-2 mt-2">
                      {item.allergens.map(tag => (
                        <span key={tag} className="text-xs text-gray-500">{tag}</span>
                      ))}
                    </div>
                  )}
                </div>
                {item.image && (
                  <div className="relative w-32 h-32 rounded-lg overflow-hidden flex-shrink-0">
                    <Image src={item.image} alt={item.name} fill className="object-cover" />
                  </div>
                )}
                <button 
                  onClick={() => setSelectedItem(item)}
                  className="px-6 py-2 rounded-full border-2 border-black hover:bg-black hover:text-white transition-colors font-medium h-fit"
                >
                  Add
                </button>
              </div>
            ))}
          </div>
        )}
        {/* Cart Footer */}
{cartItemCount > 0 && (
  <div className="fixed bottom-0 left-0 right-0 bg-black text-white p-4 z-40">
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

      {/* Add Item Modal */}
      {selectedItem && (
        <AddItemModal 
          item={selectedItem} 
          onClose={() => setSelectedItem(null)} 
        />
      )}
    </div>
  );
}