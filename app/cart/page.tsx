'use client';

import { useRouter } from 'next/navigation';
import { ArrowLeft, Trash2, Plus, Minus } from 'lucide-react';
import Image from 'next/image';
import { useCart } from '@/app/context/CartContext';
import { mockRestaurants } from '@/app/data/restaurants';
import { useState } from 'react';

export default function CartPage() {
  const router = useRouter();
  const { cart, cartTotal, updateQuantity, removeFromCart } = useCart();
  const [promoCode, setPromoCode] = useState('');
  const [appliedPromo, setAppliedPromo] = useState<{code: string; discount: number} | null>(null);

  if (cart.length === 0) {
    return (
      <div className="min-h-screen bg-white">
        <div className="sticky top-0 z-50 bg-white border-b border-gray-200">
          <div className="max-w-7xl mx-auto px-4 py-4 flex items-center gap-4">
            <button onClick={() => router.back()} className="p-2 hover:bg-gray-100 rounded-full">
              <ArrowLeft size={20} />
            </button>
            <h1 className="text-lg font-medium">Your cart</h1>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-4 py-12 text-center">
          <p className="text-gray-500 text-lg">Your cart is empty</p>
          <button 
            onClick={() => router.push('/')}
            className="mt-6 px-6 py-3 bg-black text-white rounded-full hover:bg-gray-800"
          >
            Start shopping
          </button>
        </div>
      </div>
    );
  }

  const restaurantId = cart[0].menuItem.restaurantId;
  const restaurant = mockRestaurants.find(r => r.id === restaurantId);
  const deliveryFee = restaurant?.deliveryFee || 0;
  const subtotal = cartTotal;
  const discount = appliedPromo ? appliedPromo.discount : 0;
  const total = subtotal + deliveryFee - discount;

  const applyPromo = () => {
    if (promoCode.toUpperCase() === 'SAVE10') {
      setAppliedPromo({ code: 'SAVE10', discount: subtotal * 0.1 });
    } else if (promoCode.toUpperCase() === 'FREEDEL') {
      setAppliedPromo({ code: 'FREEDEL', discount: deliveryFee });
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="sticky top-0 z-50 bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center gap-4">
          <button onClick={() => router.back()} className="p-2 hover:bg-gray-100 rounded-full">
            <ArrowLeft size={20} />
          </button>
          <h1 className="text-lg font-medium">Your cart</h1>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-4 py-6 space-y-6">
        {/* Restaurant Info */}
        {restaurant && (
          <div className="bg-white rounded-lg p-4 border border-gray-200">
            <h2 className="font-bold text-lg">{restaurant.name}</h2>
            <p className="text-sm text-gray-600">{restaurant.deliveryTime} • ${restaurant.deliveryFee} delivery</p>
          </div>
        )}

        {/* Cart Items */}
        <div className="bg-white rounded-lg border border-gray-200 divide-y">
          {cart.map((item, index) => (
            <div key={`${item.menuItem.id}-${index}`} className="p-4">
              <div className="flex gap-4">
                {item.menuItem.image && (
                  <div className="relative w-20 h-20 rounded-lg overflow-hidden flex-shrink-0">
                    <Image src={item.menuItem.image} alt={item.menuItem.name} fill className="object-cover" />
                  </div>
                )}
                <div className="flex-1">
                  <h3 className="font-medium mb-1">{item.menuItem.name}</h3>
                  {item.specialInstructions && (
                    <p className="text-sm text-gray-600 mb-2">Note: {item.specialInstructions}</p>
                  )}
                  <p className="font-medium">${(item.menuItem.price * item.quantity).toFixed(2)}</p>
                </div>
                <div className="flex flex-col items-end gap-2">
                  <button 
                    onClick={() => removeFromCart(item.menuItem.id)}
                    className="p-2 hover:bg-gray-100 rounded-full"
                  >
                    <Trash2 size={18} className="text-gray-600" />
                  </button>
                  <div className="flex items-center gap-2 border border-gray-300 rounded-full">
                    <button
                      onClick={() => updateQuantity(item.menuItem.id, item.quantity - 1)}
                      className="p-2 hover:bg-gray-100 rounded-full"
                    >
                      <Minus size={16} />
                    </button>
                    <span className="w-8 text-center font-medium">{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item.menuItem.id, item.quantity + 1)}
                      className="p-2 hover:bg-gray-100 rounded-full"
                    >
                      <Plus size={16} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Promo Code */}
        <div className="bg-white rounded-lg p-4 border border-gray-200">
          <h3 className="font-bold mb-3">Promo code</h3>
          <div className="flex gap-2">
            <input
              type="text"
              value={promoCode}
              onChange={(e) => setPromoCode(e.target.value)}
              placeholder="Enter code"
              className="flex-1 border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-black focus:border-transparent outline-none"
            />
            <button 
              onClick={applyPromo}
              className="px-6 py-2 bg-black text-white rounded-lg hover:bg-gray-800"
            >
              Apply
            </button>
          </div>
          {appliedPromo && (
            <p className="text-sm text-green-600 mt-2">Code "{appliedPromo.code}" applied!</p>
          )}
          <p className="text-xs text-gray-500 mt-2">Try: SAVE10 or FREEDEL</p>
        </div>

        {/* Summary */}
        <div className="bg-white rounded-lg p-4 border border-gray-200 space-y-2">
          <div className="flex justify-between text-sm">
            <span>Subtotal</span>
            <span>${subtotal.toFixed(2)}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span>Delivery fee</span>
            <span>${deliveryFee.toFixed(2)}</span>
          </div>
          {discount > 0 && (
            <div className="flex justify-between text-sm text-green-600">
              <span>Discount</span>
              <span>-${discount.toFixed(2)}</span>
            </div>
          )}
          <div className="border-t pt-2 flex justify-between font-bold text-lg">
            <span>Total</span>
            <span>${total.toFixed(2)}</span>
          </div>
        </div>

        {/* Checkout Button */}
        <button 
          onClick={() => router.push('/checkout')}
          className="w-full bg-black text-white py-4 rounded-full font-bold text-lg hover:bg-gray-800"
        >
          Go to checkout
        </button>
      </div>
    </div>
  );
}