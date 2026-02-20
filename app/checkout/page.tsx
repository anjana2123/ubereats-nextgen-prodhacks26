'use client';

import { useRouter } from 'next/navigation';
import { ArrowLeft, MapPin, Clock } from 'lucide-react';
import { useCart } from '@/app/context/CartContext';
import { mockRestaurants } from '@/app/data/restaurants';
import { useState, useEffect } from 'react';

export default function CheckoutPage() {
  const router = useRouter();
  const { cart, cartTotal, clearCart } = useCart();
  const [selectedAddress, setSelectedAddress] = useState('home');
  const [deliveryInstructions, setDeliveryInstructions] = useState('');
  const [isReady, setIsReady] = useState(false);

  const addresses = [
    { id: 'home', label: 'Home', address: '123 Main St, Pittsburgh, PA 15213' },
    { id: 'work', label: 'Work', address: '456 Forbes Ave, Pittsburgh, PA 15217' },
  ];

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsReady(true);
      console.log('Cart loaded:', cart.length, 'items');
    }, 200);
    
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (isReady && cart.length === 0) {
      console.log('Cart is empty, redirecting');
      router.push('/');
    }
  }, [isReady, cart.length, router]);

  if (!isReady) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-black"></div>
      </div>
    );
  }

  if (cart.length === 0) {
    return null;
  }

  const restaurantId = cart[0].menuItem.restaurantId;
  const restaurant = mockRestaurants.find(r => r.id === restaurantId);
  const deliveryFee = restaurant?.deliveryFee || 0;
  const total = cartTotal + deliveryFee;

  const handlePlaceOrder = () => {
    const orderId = 'order_' + Date.now();
    clearCart();
    router.push(`/order/${orderId}`);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="sticky top-0 z-50 bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center gap-4">
          <button onClick={() => router.back()} className="p-2 hover:bg-gray-100 rounded-full">
            <ArrowLeft size={20} />
          </button>
          <h1 className="text-lg font-medium">Checkout</h1>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-4 py-6 space-y-6">
        <div className="bg-white rounded-lg p-4 border border-gray-200">
          <h2 className="font-bold mb-4 flex items-center gap-2">
            <MapPin size={20} />
            Delivery address
          </h2>
          <div className="space-y-2">
            {addresses.map((addr) => (
              <label
                key={addr.id}
                className={`flex items-start gap-3 p-3 border-2 rounded-lg cursor-pointer transition-colors ${
                  selectedAddress === addr.id ? 'border-black bg-gray-50' : 'border-gray-200'
                }`}
              >
                <input
                  type="radio"
                  name="address"
                  value={addr.id}
                  checked={selectedAddress === addr.id}
                  onChange={(e) => setSelectedAddress(e.target.value)}
                  className="mt-1"
                />
                <div>
                  <div className="font-medium">{addr.label}</div>
                  <div className="text-sm text-gray-600">{addr.address}</div>
                </div>
              </label>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-lg p-4 border border-gray-200">
          <h2 className="font-bold mb-3">Delivery instructions (optional)</h2>
          <textarea
            value={deliveryInstructions}
            onChange={(e) => setDeliveryInstructions(e.target.value)}
            placeholder="E.g., Ring the doorbell, Leave at door"
            className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-black focus:border-transparent outline-none resize-none"
            rows={3}
          />
        </div>

        <div className="bg-white rounded-lg p-4 border border-gray-200">
          <div className="flex items-center gap-3">
            <Clock size={20} />
            <div>
              <div className="font-medium">Estimated delivery</div>
              <div className="text-sm text-gray-600">{restaurant?.deliveryTime || '25-35 min'}</div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg p-4 border border-gray-200">
          <h2 className="font-bold mb-3">Order summary</h2>
          <div className="space-y-2 text-sm">
            {cart.map((item, idx) => (
              <div key={idx} className="flex justify-between">
                <span>{item.quantity}x {item.menuItem.name}</span>
                <span>${(item.menuItem.price * item.quantity).toFixed(2)}</span>
              </div>
            ))}
            <div className="border-t pt-2 flex justify-between">
              <span>Subtotal</span>
              <span>${cartTotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span>Delivery fee</span>
              <span>${deliveryFee.toFixed(2)}</span>
            </div>
            <div className="border-t pt-2 flex justify-between font-bold text-base">
              <span>Total</span>
              <span>${total.toFixed(2)}</span>
            </div>
          </div>
        </div>

        <button 
          onClick={handlePlaceOrder}
          className="w-full bg-black text-white py-4 rounded-full font-bold text-lg hover:bg-gray-800"
        >
          Place order • ${total.toFixed(2)}
        </button>
      </div>
    </div>
  );
}