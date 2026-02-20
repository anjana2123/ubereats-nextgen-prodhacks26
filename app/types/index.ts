// Restaurant and Menu Types
export interface Restaurant {
  id: string;
  name: string;
  cuisine: string;
  rating: number;
  reviewCount: number;
  deliveryTime: string;
  deliveryFee: number;
  minOrder?: number;
  image: string;
  distance: string;
  isNew?: boolean;
  tags?: string[];
  priceRange: '$' | '$$' | '$$$' | '$$$$';
}

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  image?: string;
  category: string;
  isPopular?: boolean;
  dietary?: string[];
  restaurantId: string;
  rating?: number;
  reviewCount?: number;
  isBestseller?: boolean;
  isFrequentlyReordered?: boolean;
  isChefsSpecial?: boolean;
  allergens?: string[];
  acceptsSpecialInstructions?: boolean;
  specialInstructionsPlaceholder?: string;
  isNew?:boolean;
}

export interface CartItem {
  menuItem: MenuItem;
  quantity: number;
  specialInstructions?: string;
}

export interface Order {
  id: string;
  restaurantId: string;
  restaurantName: string;
  items: CartItem[];
  totalAmount: number;
  deliveryFee: number;
  status: 'pending' | 'confirmed' | 'preparing' | 'out_for_delivery' | 'delivered';
  orderDate: Date;
  deliveryAddress?: string;
}

// Voice Assistant Types
export interface VoiceIntent {
  primaryIntent: 'exploration' | 'speed' | 'budget' | 'craving' | 'dietary' | 'occasion';
  constraints: {
    minRating?: number;
    maxDeliveryTime?: number;
    maxPrice?: number;
    cuisineType?: string;
    excludeRestaurants?: string[];
    dietaryRestrictions?: string[];
    portionSize?: 'individual' | 'family' | 'party';
    mustHaveItems?: string[];
  };
  urgency: 'low' | 'medium' | 'high';
  reasoning: string;
  suggestedQuery: string;
}

export interface VoiceResponse {
  text: string;
  recommendations?: Restaurant[];
  action?: 'search' | 'filter' | 'order' | 'clarify';
}

// User Preferences
export interface UserProfile {
  id: string;
  name?: string;
  location: {
    lat: number;
    lng: number;
    address: string;
  };
  orderHistory: Order[];
  favorites: string[]; // restaurant IDs
  dietaryPreferences?: string[];
}