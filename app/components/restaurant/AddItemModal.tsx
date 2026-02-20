'use client';

import { useState } from 'react';
import { MenuItem } from '@/app/types';
import { X, Minus, Plus } from 'lucide-react';
import Image from 'next/image';
import { useCart } from '@/app/context/CartContext';

interface Props {
  item: MenuItem;
  onClose: () => void;
}

export default function AddItemModal({ item, onClose }: Props) {
  const [quantity, setQuantity] = useState(1);
  const [instructions, setInstructions] = useState('');
  const { addToCart } = useCart();

  const handleAdd = () => {
    addToCart(item, quantity, instructions || undefined);
    onClose();
  };

  const total = item.price * quantity;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-end md:items-center justify-center">
      <div className="bg-white w-full md:max-w-2xl md:rounded-t-2xl md:rounded-b-2xl rounded-t-2xl max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-white border-b border-gray-200 flex items-center justify-between p-4">
          <h2 className="text-xl font-bold">Add to order</h2>
          <button 
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            <X size={24} />
          </button>
        </div>

        {/* Item Image */}
        {item.image && (
          <div className="relative h-64 w-full">
            <Image 
              src={item.image} 
              alt={item.name} 
              fill 
              className="object-cover" 
            />
          </div>
        )}

        {/* Content */}
        <div className="p-6 space-y-6">
          {/* Item Info */}
          <div>
            <h3 className="text-2xl font-bold mb-2">{item.name}</h3>
            <p className="text-gray-600 mb-2">{item.description}</p>
            <p className="text-xl font-bold">${item.price.toFixed(2)}</p>
            
            {item.allergens && item.allergens.length > 0 && (
              <div className="flex flex-wrap gap-2 mt-3">
                {item.allergens.map(allergen => (
                  <span 
                    key={allergen}
                    className="text-xs bg-gray-100 text-gray-700 px-3 py-1 rounded-full"
                  >
                    {allergen}
                  </span>
                ))}
              </div>
            )}
          </div>

          {/* Quantity Selector */}
          <div>
            <label className="block text-sm font-medium mb-3">Quantity</label>
            <div className="flex items-center gap-4">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="w-10 h-10 rounded-full border-2 border-black flex items-center justify-center hover:bg-gray-100 transition-colors"
                disabled={quantity === 1}
              >
                <Minus size={20} />
              </button>
              <span className="text-xl font-bold w-8 text-center">{quantity}</span>
              <button
                onClick={() => setQuantity(quantity + 1)}
                className="w-10 h-10 rounded-full border-2 border-black flex items-center justify-center hover:bg-gray-100 transition-colors"
              >
                <Plus size={20} />
              </button>
            </div>
          </div>

          {/* Special Instructions */}
          {item.acceptsSpecialInstructions && (
            <div>
              <label className="block text-sm font-medium mb-2">
                Special instructions
              </label>
              <textarea
                value={instructions}
                onChange={(e) => setInstructions(e.target.value)}
                placeholder={item.specialInstructionsPlaceholder || "Add a note"}
                className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-black focus:border-transparent outline-none resize-none"
                rows={3}
              />
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="sticky bottom-0 bg-white border-t border-gray-200 p-4">
          <button
            onClick={handleAdd}
            className="w-full bg-black text-white py-4 rounded-full font-bold text-lg hover:bg-gray-800 transition-colors"
          >
            Add {quantity} to cart • ${total.toFixed(2)}
          </button>
        </div>
      </div>
    </div>
  );
}