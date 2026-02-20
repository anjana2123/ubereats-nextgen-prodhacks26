'use client';

import { useRouter } from 'next/navigation';
import { CheckCircle, MapPin, Clock } from 'lucide-react';

export default function OrderTrackingPage() {
  const router = useRouter();

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-3xl mx-auto px-4 py-12 text-center">
        <div className="mb-6">
          <CheckCircle size={80} className="mx-auto text-green-500" />
        </div>
        
        <h1 className="text-3xl font-bold mb-2">Order placed!</h1>
        <p className="text-gray-600 mb-8">Your order is being prepared</p>

        <div className="bg-gray-50 rounded-lg p-6 mb-8 space-y-4">
          <div className="flex items-center gap-4 justify-center">
            <Clock size={24} />
            <div className="text-left">
              <div className="font-medium">Estimated delivery</div>
              <div className="text-sm text-gray-600">25-35 minutes</div>
            </div>
          </div>
          
          <div className="flex items-center gap-4 justify-center">
            <MapPin size={24} />
            <div className="text-left">
              <div className="font-medium">Delivery to</div>
              <div className="text-sm text-gray-600">123 Main St, Pittsburgh, PA</div>
            </div>
          </div>
        </div>

        <div className="space-y-3">
          <button 
            onClick={() => router.push('/')}
            className="w-full bg-black text-white py-4 rounded-full font-bold hover:bg-gray-800"
          >
            Back to home
          </button>
          
          <button 
            onClick={() => router.push('/orders')}
            className="w-full border-2 border-black py-4 rounded-full font-bold hover:bg-gray-50"
          >
            View order history
          </button>
        </div>
      </div>
    </div>
  );
}