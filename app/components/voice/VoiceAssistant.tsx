'use client';

import { useState, useRef, useEffect } from 'react';
import { Mic, MicOff, Loader2, X, Star, Clock, ChevronRight } from 'lucide-react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { useCart } from '@/app/context/CartContext';

interface Message {
  role: 'user' | 'assistant';
  content: string;
}

interface Restaurant {
  id: string;
  name: string;
  cuisine: string;
  rating: number;
  reviewCount: number;
  deliveryTime: string;
  deliveryFee: number;
  image: string;
  priceRange: string;
}

export default function VoiceAssistant() {
  const router = useRouter();
  const { cart, cartItemCount, addToCart } = useCart();
  
  const [isListening, setIsListening] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [showIntro, setShowIntro] = useState(true);
  const [conversation, setConversation] = useState<Message[]>([]);
  const [currentTranscript, setCurrentTranscript] = useState('');
  const [recommendations, setRecommendations] = useState<Restaurant[]>([]);
  const [showRecommendations, setShowRecommendations] = useState(false);
  const [currentContext, setCurrentContext] = useState<any>({});
  
  const recognitionRef = useRef<any>(null);
  const timeoutRef = useRef<any>(null);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
      if (SpeechRecognition) {
        recognitionRef.current = new SpeechRecognition();
        recognitionRef.current.continuous = true;
        recognitionRef.current.interimResults = true;
        recognitionRef.current.lang = 'en-US';

        recognitionRef.current.onresult = (event: any) => {
          let finalTranscript = '';
          for (let i = event.resultIndex; i < event.results.length; i++) {
            if (event.results[i].isFinal) {
              finalTranscript += event.results[i][0].transcript;
            } else {
              setCurrentTranscript(event.results[i][0].transcript);
            }
          }

          if (finalTranscript) {
            clearTimeout(timeoutRef.current);
            timeoutRef.current = setTimeout(() => {
              processVoiceInput(finalTranscript);
              recognitionRef.current?.stop();
            }, 1500);
          }
        };

        recognitionRef.current.onend = () => setIsListening(false);
      }
    }
    return () => clearTimeout(timeoutRef.current);
  }, [conversation, currentContext]);

  const speak = (text: string) => {
    console.log('Speaking:', text);
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = 1.0;
    window.speechSynthesis.speak(utterance);
  };

  const toggleListening = () => {
    if (isListening) {
      recognitionRef.current?.stop();
      clearTimeout(timeoutRef.current);
    } else {
      setCurrentTranscript('');
      recognitionRef.current?.start();
      setShowIntro(false);
    }
    setIsListening(!isListening);
  };

  const processVoiceInput = async (text: string) => {
    setIsListening(false);
    setIsProcessing(true);
    
    const userMessage: Message = { role: 'user', content: text };
    const updatedConversation = [...conversation, userMessage];
    setConversation(updatedConversation);
    
    try {
      const res = await fetch('/api/voice/process', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          query: text,
          conversationHistory: updatedConversation,
          currentContext
        }),
      });
      
      const data = await res.json();
      console.log('Action:', data.action);
      console.log('Response:', data.response);
      
      const assistantMessage: Message = { role: 'assistant', content: data.response };
      setConversation(prev => [...prev, assistantMessage]);
      
      speak(data.response);
      await executeAction(data.action, data.data);
      
    } catch (error) {
      console.error('Error:', error);
      speak('Sorry, I had trouble with that.');
    } finally {
      setIsProcessing(false);
      setCurrentTranscript('');
    }
  };

  const executeAction = async (action: string, data: any) => {
    console.log('Executing:', action);
    
    switch (action) {
      case 'search_restaurants':
        if (data.restaurants?.length > 0) {
          setRecommendations(data.restaurants);
          setShowRecommendations(true);
        }
        break;
        
      case 'select_restaurant':
        if (data.restaurant) {
          console.log('Going to restaurant:', data.restaurant.id);
          setCurrentContext({ selectedRestaurant: data.restaurant });
          setShowRecommendations(false);
          router.push(`/restaurant/${data.restaurant.id}`);
        }
        break;
        
      case 'add_to_cart':
        if (data.restaurant && data.items?.length > 0) {
          setCurrentContext({ selectedRestaurant: data.restaurant });
          data.items.forEach((item: any) => {
            if (item.fullItem) {
              addToCart(item.fullItem, item.quantity || 1);
            }
          });
        } else if (data.items?.length > 0) {
          data.items.forEach((item: any) => {
            if (item.fullItem) {
              addToCart(item.fullItem, item.quantity || 1);
            }
          });
        }
        break;

      case 'go_to_cart':
        console.log('Going to cart');
        setShowRecommendations(false);
        router.push('/cart');
        break;
        
      case 'go_to_checkout':
        console.log('Going to checkout, cart items:', cartItemCount);
        setShowRecommendations(false);
        router.push('/checkout');
        break;
        
      case 'go_home':
        console.log('Going home');
        setShowRecommendations(false);
        setCurrentContext({});
        router.push('/');
        break;
    }
  };

  const handleRestaurantClick = (restaurant: Restaurant) => {
    setCurrentContext({ selectedRestaurant: restaurant });
    setShowRecommendations(false);
    speak(`Taking you to ${restaurant.name}!`);
    router.push(`/restaurant/${restaurant.id}`);
  };

  const clearConversation = () => {
    setConversation([]);
    setRecommendations([]);
    setShowRecommendations(false);
    setCurrentContext({});
    setShowIntro(true);
  };

  return (
    <>
      {showIntro && conversation.length === 0 && (
        <div className="fixed bottom-44 right-8 z-40 w-80 bg-gradient-to-br from-black to-gray-800 text-white rounded-2xl shadow-2xl p-6 border border-gray-700">
          <button onClick={() => setShowIntro(false)} className="absolute top-3 right-3 text-gray-400 hover:text-white text-xl">×</button>
          <div className="mb-3">
            <div className="inline-block px-3 py-1 bg-green-500 rounded-full text-xs font-bold mb-2">NEW</div>
            <h3 className="text-xl font-bold">Voice AI Assistant</h3>
          </div>
          <p className="text-sm text-gray-300 mb-4">
            Order food naturally with your voice.
          </p>
          <div className="space-y-2 text-xs">
            <div className="flex items-start gap-2"><span className="text-green-500">•</span><span>"Find biryani from best places"</span></div>
            <div className="flex items-start gap-2"><span className="text-green-500">•</span><span>"Show me Taj Mahal menu"</span></div>
            <div className="flex items-start gap-2"><span className="text-green-500">•</span><span>"Take me to checkout"</span></div>
          </div>
          <div className="mt-4 pt-4 border-t border-gray-600 text-xs text-gray-400">
            Click the mic button to start
          </div>
        </div>
      )}

      {conversation.length > 0 && !showRecommendations && (
        <div className="fixed bottom-44 right-8 z-40 w-96 bg-white rounded-2xl shadow-2xl border-2 border-gray-200 max-h-96 flex flex-col">
          <div className="flex items-center justify-between p-4 border-b">
            <h3 className="font-bold">Voice Assistant</h3>
            <button onClick={clearConversation} className="p-1 hover:bg-gray-100 rounded-full">
              <X size={20} />
            </button>
          </div>
          
          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {conversation.map((msg, idx) => (
              <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[80%] rounded-2xl px-4 py-2 ${msg.role === 'user' ? 'bg-black text-white' : 'bg-gray-100 text-black'}`}>
                  <p className="text-sm">{msg.content}</p>
                </div>
              </div>
            ))}
            
            {currentTranscript && (
              <div className="flex justify-end">
                <div className="max-w-[80%] rounded-2xl px-4 py-2 bg-gray-200 text-gray-600 italic">
                  <p className="text-sm">{currentTranscript}...</p>
                </div>
              </div>
            )}
            
            {isProcessing && (
              <div className="flex justify-start">
                <div className="bg-gray-100 rounded-2xl px-4 py-2">
                  <Loader2 size={16} className="animate-spin" />
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {showRecommendations && recommendations.length > 0 && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-5xl w-full max-h-[85vh] overflow-y-auto">
            <div className="sticky top-0 bg-white border-b p-6 flex items-center justify-between z-10">
              <div>
                <h2 className="text-2xl font-bold text-black">Top recommendations for you</h2>
                <p className="text-gray-600 text-sm mt-1">Click to view menu</p>
              </div>
              <button onClick={() => setShowRecommendations(false)} className="p-2 hover:bg-gray-100 rounded-full">
                <X size={24} />
              </button>
            </div>

            <div className="p-6">
              <div className="grid grid-cols-1 gap-4">
                {recommendations.map((restaurant) => (
                  <div
                    key={restaurant.id}
                    onClick={() => handleRestaurantClick(restaurant)}
                    className="border border-gray-200 rounded-lg p-4 cursor-pointer transition-all hover:shadow-md hover:border-gray-400 flex gap-4"
                  >
                    <div className="relative w-32 h-32 rounded-lg overflow-hidden flex-shrink-0">
                      <Image src={restaurant.image} alt={restaurant.name} fill sizes="128px" className="object-cover" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-bold text-lg text-black mb-1">{restaurant.name}</h3>
                      <div className="flex items-center gap-2 text-sm text-gray-600 mb-2">
                        <Star size={14} fill="#FFD700" className="text-yellow-500" />
                        <span className="font-medium">{restaurant.rating}</span>
                        <span className="text-gray-500">({restaurant.reviewCount}+ ratings)</span>
                        <span className="text-gray-400">•</span>
                        <span>{restaurant.priceRange}</span>
                        <span className="text-gray-400">•</span>
                        <span>{restaurant.cuisine}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-gray-600">
                        <Clock size={14} />
                        <span>{restaurant.deliveryTime}</span>
                        <span className="text-gray-400">•</span>
                        <span>${restaurant.deliveryFee.toFixed(2)} delivery</span>
                      </div>
                    </div>
                    <div className="flex items-center">
                      <ChevronRight size={24} className="text-gray-400" />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      <button
        onClick={toggleListening}
        disabled={isProcessing}
        className={`fixed bottom-24 right-8 z-50 w-16 h-16 rounded-full shadow-2xl flex items-center justify-center transition-all ${
          isProcessing ? 'bg-gray-400 cursor-not-allowed' : isListening ? 'bg-green-500 scale-110 animate-pulse' : 'bg-black hover:scale-105 hover:bg-gray-800'
        }`}
      >
        {isProcessing ? (
          <Loader2 size={28} className="text-white animate-spin" />
        ) : isListening ? (
          <MicOff size={28} className="text-white" />
        ) : (
          <Mic size={28} className="text-white" />
        )}
      </button>
    </>
  );
}