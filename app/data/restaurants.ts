import { Restaurant, MenuItem, Order } from '@/app/types';

// ============================================
// COMPREHENSIVE STORE DATA (120 TOTAL)
// ============================================
// 40 Restaurants (Various Cuisines)
// 20 Grocery Stores
// 30 Convenience Stores
// 30 Alcohol & Retail Stores

export const mockRestaurants: Restaurant[] = [
  {
    "id": "rest_1",
    "name": "Biryani Palace",
    "cuisine": "Indian",
    "rating": 4.8,
    "reviewCount": 2340,
    "deliveryTime": "25-35 min",
    "deliveryFee": 2.99,
    "minOrder": 15,
    "image": "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=800",
    "distance": "1.2 mi",
    "isNew": false,
    "tags": [
      "Halal",
      "Spicy",
      "Popular"
    ],
    "priceRange": "$$"
  },
  {
    "id": "rest_2",
    "name": "Taj Mahal Restaurant",
    "cuisine": "Indian",
    "rating": 4.7,
    "reviewCount": 1560,
    "deliveryTime": "30-40 min",
    "deliveryFee": 3.49,
    "minOrder": 20,
    "image": "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=800",
    "distance": "1.8 mi",
    "isNew": false,
    "tags": [
      "Authentic",
      "Fine Dining",
      "Vegetarian"
    ],
    "priceRange": "$$"
  },
  {
    "id": "rest_3",
    "name": "Mumbai Spice House",
    "cuisine": "Indian",
    "rating": 4.5,
    "reviewCount": 920,
    "deliveryTime": "22-30 min",
    "deliveryFee": 2.49,
    "minOrder": 15,
    "image": "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=800",
    "distance": "2.1 mi",
    "isNew": false,
    "tags": [
      "Under 30 min",
      "Vegan Options",
      "Deals"
    ],
    "priceRange": "$"
  },
  {
    "id": "rest_4",
    "name": "Delhi Darbar",
    "cuisine": "Indian",
    "rating": 4.9,
    "reviewCount": 2876,
    "deliveryTime": "35-45 min",
    "deliveryFee": 3.99,
    "minOrder": 25,
    "image": "https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=800",
    "distance": "2.5 mi",
    "isNew": false,
    "tags": [
      "Tandoor",
      "Offers",
      "Popular"
    ],
    "priceRange": "$$"
  },
  {
    "id": "rest_5",
    "name": "Pizza Paradise",
    "cuisine": "Italian",
    "rating": 4.7,
    "reviewCount": 3200,
    "deliveryTime": "20-30 min",
    "deliveryFee": 2.49,
    "minOrder": 10,
    "image": "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=800",
    "distance": "1.5 mi",
    "isNew": false,
    "tags": [
      "Fast Food",
      "Under 30 min",
      "Pickup"
    ],
    "priceRange": "$"
  },
  {
    "id": "rest_6",
    "name": "Pasta Roma",
    "cuisine": "Italian",
    "rating": 4.8,
    "reviewCount": 1945,
    "deliveryTime": "25-35 min",
    "deliveryFee": 2.99,
    "minOrder": 15,
    "image": "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=800",
    "distance": "1.7 mi",
    "isNew": false,
    "tags": [
      "Homemade",
      "Family Recipes",
      "Deals"
    ],
    "priceRange": "$$"
  },
  {
    "id": "rest_7",
    "name": "Trattoria Bella",
    "cuisine": "Italian",
    "rating": 4.9,
    "reviewCount": 2234,
    "deliveryTime": "30-40 min",
    "deliveryFee": 3.49,
    "minOrder": 20,
    "image": "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800",
    "distance": "2.2 mi",
    "isNew": false,
    "tags": [
      "Authentic",
      "Wine",
      "Offers"
    ],
    "priceRange": "$$"
  },
  {
    "id": "rest_8",
    "name": "Luigi Pizzeria",
    "cuisine": "Italian",
    "rating": 4.6,
    "reviewCount": 1678,
    "deliveryTime": "18-28 min",
    "deliveryFee": 1.99,
    "minOrder": 10,
    "image": "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800",
    "distance": "1.3 mi",
    "isNew": false,
    "tags": [
      "Wood Fired",
      "Pickup",
      "Under 30 min"
    ],
    "priceRange": "$"
  },
  {
    "id": "rest_9",
    "name": "Sushi Master",
    "cuisine": "Japanese",
    "rating": 4.9,
    "reviewCount": 1670,
    "deliveryTime": "35-45 min",
    "deliveryFee": 3.99,
    "minOrder": 25,
    "image": "https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=800",
    "distance": "2.3 mi",
    "isNew": false,
    "tags": [
      "Premium",
      "Fresh Fish",
      "Offers"
    ],
    "priceRange": "$$"
  },
  {
    "id": "rest_10",
    "name": "Ramen House",
    "cuisine": "Japanese",
    "rating": 4.7,
    "reviewCount": 2340,
    "deliveryTime": "18-28 min",
    "deliveryFee": 2.49,
    "minOrder": 15,
    "image": "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=800",
    "distance": "1.4 mi",
    "isNew": false,
    "tags": [
      "Comfort Food",
      "Popular",
      "Under 30 min"
    ],
    "priceRange": "$"
  },
  {
    "id": "rest_11",
    "name": "Tokyo Hibachi",
    "cuisine": "Japanese",
    "rating": 4.8,
    "reviewCount": 1892,
    "deliveryTime": "30-40 min",
    "deliveryFee": 3.49,
    "minOrder": 20,
    "image": "https://images.unsplash.com/photo-1559314809-0d155014e29e?w=800",
    "distance": "2.0 mi",
    "isNew": false,
    "tags": [
      "Teppanyaki",
      "Show Cooking",
      "Offers"
    ],
    "priceRange": "$$"
  },
  {
    "id": "rest_12",
    "name": "Bento Box Express",
    "cuisine": "Japanese",
    "rating": 4.5,
    "reviewCount": 1234,
    "deliveryTime": "15-25 min",
    "deliveryFee": 1.99,
    "minOrder": 10,
    "image": "https://images.unsplash.com/photo-1544025162-d76694265947?w=800",
    "distance": "1.1 mi",
    "isNew": false,
    "tags": [
      "Quick Lunch",
      "Pickup",
      "Under 30 min"
    ],
    "priceRange": "$"
  },
  {
    "id": "rest_13",
    "name": "Chinese Dragon",
    "cuisine": "Chinese",
    "rating": 4.4,
    "reviewCount": 1890,
    "deliveryTime": "22-32 min",
    "deliveryFee": 2.49,
    "minOrder": 15,
    "image": "https://images.unsplash.com/photo-1558030006-450675393462?w=800",
    "distance": "1.6 mi",
    "isNew": false,
    "tags": [
      "Family Sized",
      "Popular",
      "Deals"
    ],
    "priceRange": "$"
  },
  {
    "id": "rest_14",
    "name": "Szechuan Spice",
    "cuisine": "Chinese",
    "rating": 4.7,
    "reviewCount": 2156,
    "deliveryTime": "25-35 min",
    "deliveryFee": 2.99,
    "minOrder": 15,
    "image": "https://images.unsplash.com/photo-1546069901-d5bfd2cbfb1f?w=800",
    "distance": "1.9 mi",
    "isNew": false,
    "tags": [
      "Spicy",
      "Authentic",
      "Offers"
    ],
    "priceRange": "$$"
  },
  {
    "id": "rest_15",
    "name": "Dim Sum Palace",
    "cuisine": "Chinese",
    "rating": 4.8,
    "reviewCount": 1745,
    "deliveryTime": "28-38 min",
    "deliveryFee": 3.49,
    "minOrder": 20,
    "image": "https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=800",
    "distance": "2.1 mi",
    "isNew": false,
    "tags": [
      "Brunch",
      "Offers",
      "Popular"
    ],
    "priceRange": "$$"
  },
  {
    "id": "rest_16",
    "name": "Wok & Roll",
    "cuisine": "Chinese",
    "rating": 4.6,
    "reviewCount": 1432,
    "deliveryTime": "20-30 min",
    "deliveryFee": 1.99,
    "minOrder": 10,
    "image": "https://images.unsplash.com/photo-1533089860892-a7c6f0a88666?w=800",
    "distance": "1.4 mi",
    "isNew": false,
    "tags": [
      "Quick Service",
      "Under 30 min",
      "Pickup"
    ],
    "priceRange": "$"
  },
  {
    "id": "rest_17",
    "name": "Taco Fiesta",
    "cuisine": "Mexican",
    "rating": 4.5,
    "reviewCount": 2100,
    "deliveryTime": "20-30 min",
    "deliveryFee": 2.49,
    "minOrder": 10,
    "image": "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=800",
    "distance": "1.7 mi",
    "isNew": false,
    "tags": [
      "Spicy",
      "Fast Food",
      "Under 30 min"
    ],
    "priceRange": "$"
  },
  {
    "id": "rest_18",
    "name": "El Mariachi",
    "cuisine": "Mexican",
    "rating": 4.7,
    "reviewCount": 1876,
    "deliveryTime": "25-35 min",
    "deliveryFee": 2.99,
    "minOrder": 15,
    "image": "https://images.unsplash.com/photo-1525351484163-7529414344d8?w=800",
    "distance": "1.8 mi",
    "isNew": false,
    "tags": [
      "Authentic",
      "Deals",
      "Popular"
    ],
    "priceRange": "$$"
  },
  {
    "id": "rest_19",
    "name": "Burrito Bar",
    "cuisine": "Mexican",
    "rating": 4.6,
    "reviewCount": 1543,
    "deliveryTime": "15-25 min",
    "deliveryFee": 1.99,
    "minOrder": 10,
    "image": "https://images.unsplash.com/photo-1599785209707-a456fc1337bb?w=800",
    "distance": "1.2 mi",
    "isNew": false,
    "tags": [
      "Fast Casual",
      "Pickup",
      "Under 30 min"
    ],
    "priceRange": "$"
  },
  {
    "id": "rest_20",
    "name": "Thai Basil Kitchen",
    "cuisine": "Thai",
    "rating": 4.7,
    "reviewCount": 1340,
    "deliveryTime": "25-35 min",
    "deliveryFee": 2.99,
    "minOrder": 15,
    "image": "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=800",
    "distance": "1.9 mi",
    "isNew": false,
    "tags": [
      "Authentic",
      "Spicy",
      "Offers"
    ],
    "priceRange": "$$"
  },
  {
    "id": "rest_21",
    "name": "Bangkok Street Food",
    "cuisine": "Thai",
    "rating": 4.6,
    "reviewCount": 1654,
    "deliveryTime": "20-30 min",
    "deliveryFee": 2.49,
    "minOrder": 10,
    "image": "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=800",
    "distance": "1.5 mi",
    "isNew": false,
    "tags": [
      "Street Food",
      "Under 30 min",
      "Pickup"
    ],
    "priceRange": "$"
  },
  {
    "id": "rest_22",
    "name": "Burger House",
    "cuisine": "American",
    "rating": 4.6,
    "reviewCount": 2890,
    "deliveryTime": "15-25 min",
    "deliveryFee": 1.49,
    "minOrder": 10,
    "image": "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=800",
    "distance": "1.1 mi",
    "isNew": false,
    "tags": [
      "Fast Food",
      "Budget Friendly",
      "Under 30 min"
    ],
    "priceRange": "$"
  },
  {
    "id": "rest_23",
    "name": "The Grill Masters",
    "cuisine": "American",
    "rating": 4.7,
    "reviewCount": 2134,
    "deliveryTime": "25-35 min",
    "deliveryFee": 2.99,
    "minOrder": 15,
    "image": "https://images.unsplash.com/photo-1505252585461-04db1eb84625?w=800",
    "distance": "1.8 mi",
    "isNew": false,
    "tags": [
      "BBQ",
      "Smoked Meats",
      "Popular"
    ],
    "priceRange": "$$"
  },
  {
    "id": "rest_24",
    "name": "Classic Diner",
    "cuisine": "American",
    "rating": 4.5,
    "reviewCount": 1765,
    "deliveryTime": "20-30 min",
    "deliveryFee": 2.49,
    "minOrder": 10,
    "image": "https://images.unsplash.com/photo-1590301157890-4810ed352733?w=800",
    "distance": "1.6 mi",
    "isNew": false,
    "tags": [
      "Comfort Food",
      "All Day Breakfast",
      "Deals"
    ],
    "priceRange": "$"
  },
  {
    "id": "rest_25",
    "name": "Mediterranean Grill",
    "cuisine": "Mediterranean",
    "rating": 4.8,
    "reviewCount": 1120,
    "deliveryTime": "28-38 min",
    "deliveryFee": 3.49,
    "minOrder": 20,
    "image": "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=800",
    "distance": "2.0 mi",
    "isNew": false,
    "tags": [
      "Healthy",
      "Halal",
      "Offers"
    ],
    "priceRange": "$$"
  },
  {
    "id": "rest_26",
    "name": "Greek Islands",
    "cuisine": "Mediterranean",
    "rating": 4.7,
    "reviewCount": 1432,
    "deliveryTime": "25-35 min",
    "deliveryFee": 2.99,
    "minOrder": 15,
    "image": "https://images.unsplash.com/photo-1553621042-f6e147245754?w=800",
    "distance": "1.9 mi",
    "isNew": false,
    "tags": [
      "Fresh Seafood",
      "Popular",
      "Deals"
    ],
    "priceRange": "$$"
  },
  {
    "id": "rest_27",
    "name": "Falafel Corner",
    "cuisine": "Mediterranean",
    "rating": 4.6,
    "reviewCount": 1876,
    "deliveryTime": "18-28 min",
    "deliveryFee": 1.99,
    "minOrder": 10,
    "image": "https://images.unsplash.com/photo-1582878826629-29b7ad1cdc43?w=800",
    "distance": "1.3 mi",
    "isNew": false,
    "tags": [
      "Vegetarian",
      "Quick Service",
      "Under 30 min"
    ],
    "priceRange": "$"
  },
  {
    "id": "rest_28",
    "name": "Seoul Kitchen",
    "cuisine": "Korean",
    "rating": 4.8,
    "reviewCount": 1654,
    "deliveryTime": "25-35 min",
    "deliveryFee": 2.99,
    "minOrder": 15,
    "image": "https://images.unsplash.com/photo-1562565652-a0d8f0c59eb4?w=800",
    "distance": "2.0 mi",
    "isNew": false,
    "tags": [
      "BBQ",
      "Kimchi",
      "Offers"
    ],
    "priceRange": "$$"
  },
  {
    "id": "rest_29",
    "name": "K-Town BBQ",
    "cuisine": "Korean",
    "rating": 4.7,
    "reviewCount": 1987,
    "deliveryTime": "30-40 min",
    "deliveryFee": 3.49,
    "minOrder": 20,
    "image": "https://images.unsplash.com/photo-1569562211093-4ed0d0758f12?w=800",
    "distance": "2.3 mi",
    "isNew": false,
    "tags": [
      "All You Can Eat",
      "Popular",
      "Deals"
    ],
    "priceRange": "$$"
  },
  {
    "id": "rest_30",
    "name": "Pho House",
    "cuisine": "Vietnamese",
    "rating": 4.7,
    "reviewCount": 1876,
    "deliveryTime": "22-32 min",
    "deliveryFee": 2.49,
    "minOrder": 10,
    "image": "https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=800",
    "distance": "1.6 mi",
    "isNew": false,
    "tags": [
      "Soup",
      "Comfort Food",
      "Under 30 min"
    ],
    "priceRange": "$"
  },
  {
    "id": "rest_31",
    "name": "Banh Mi Station",
    "cuisine": "Vietnamese",
    "rating": 4.6,
    "reviewCount": 1432,
    "deliveryTime": "15-25 min",
    "deliveryFee": 1.99,
    "minOrder": 10,
    "image": "https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=800",
    "distance": "1.2 mi",
    "isNew": false,
    "tags": [
      "Sandwiches",
      "Quick Lunch",
      "Pickup"
    ],
    "priceRange": "$"
  },
  {
    "id": "rest_32",
    "name": "Le Petit Bistro",
    "cuisine": "French",
    "rating": 4.9,
    "reviewCount": 1234,
    "deliveryTime": "35-45 min",
    "deliveryFee": 4.49,
    "minOrder": 30,
    "image": "https://images.unsplash.com/photo-1519676867240-f03562e64548?w=800",
    "distance": "2.8 mi",
    "isNew": false,
    "tags": [
      "Fine Dining",
      "Wine Pairing",
      "Offers"
    ],
    "priceRange": "$$"
  },
  {
    "id": "rest_33",
    "name": "Steakhouse Prime",
    "cuisine": "Steakhouse",
    "rating": 4.6,
    "reviewCount": 1560,
    "deliveryTime": "40-50 min",
    "deliveryFee": 4.99,
    "minOrder": 30,
    "image": "https://images.unsplash.com/photo-1529006557810-274b9b2fc783?w=800",
    "distance": "3.2 mi",
    "isNew": false,
    "tags": [
      "Premium",
      "Fine Dining",
      "Offers"
    ],
    "priceRange": "$$"
  },
  {
    "id": "rest_34",
    "name": "Ocean Fresh Seafood",
    "cuisine": "Seafood",
    "rating": 4.8,
    "reviewCount": 1432,
    "deliveryTime": "30-40 min",
    "deliveryFee": 3.99,
    "minOrder": 25,
    "image": "https://images.unsplash.com/photo-1534352211880-c91b7fc081de?w=800",
    "distance": "2.5 mi",
    "isNew": false,
    "tags": [
      "Fresh Catch",
      "Sustainable",
      "Deals"
    ],
    "priceRange": "$$"
  },
  {
    "id": "rest_35",
    "name": "Poke Bowl Station",
    "cuisine": "Hawaiian",
    "rating": 4.7,
    "reviewCount": 890,
    "deliveryTime": "20-30 min",
    "deliveryFee": 2.99,
    "minOrder": 15,
    "image": "https://images.unsplash.com/photo-1624726175512-19b9baf9fbd1?w=800",
    "distance": "1.6 mi",
    "isNew": false,
    "tags": [
      "Fresh",
      "Healthy",
      "Under 30 min"
    ],
    "priceRange": "$$"
  },
  {
    "id": "rest_36",
    "name": "Breakfast Club",
    "cuisine": "Breakfast",
    "rating": 4.8,
    "reviewCount": 1780,
    "deliveryTime": "15-25 min",
    "deliveryFee": 1.99,
    "minOrder": 10,
    "image": "https://images.unsplash.com/photo-1534080564583-6be75777b70a?w=800",
    "distance": "0.9 mi",
    "isNew": false,
    "tags": [
      "All Day Breakfast",
      "Coffee",
      "Popular"
    ],
    "priceRange": "$"
  },
  {
    "id": "rest_37",
    "name": "Pancake Paradise",
    "cuisine": "Breakfast",
    "rating": 4.7,
    "reviewCount": 1543,
    "deliveryTime": "20-30 min",
    "deliveryFee": 2.49,
    "minOrder": 10,
    "image": "https://images.unsplash.com/photo-1533777857889-4be7c70b33f7?w=800",
    "distance": "1.4 mi",
    "isNew": false,
    "tags": [
      "Fluffy Pancakes",
      "Under 30 min",
      "Deals"
    ],
    "priceRange": "$"
  },
  {
    "id": "rest_38",
    "name": "Healthy Bowls Co",
    "cuisine": "Healthy",
    "rating": 4.8,
    "reviewCount": 1450,
    "deliveryTime": "18-25 min",
    "deliveryFee": 1.99,
    "minOrder": 10,
    "image": "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=800",
    "distance": "0.8 mi",
    "isNew": true,
    "tags": [
      "Vegan",
      "Gluten-Free",
      "Under 30 min"
    ],
    "priceRange": "$"
  },
  {
    "id": "rest_39",
    "name": "Sweet Delights Bakery",
    "cuisine": "Desserts",
    "rating": 4.9,
    "reviewCount": 1820,
    "deliveryTime": "15-20 min",
    "deliveryFee": 1.99,
    "minOrder": 10,
    "image": "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800",
    "distance": "0.5 mi",
    "isNew": true,
    "tags": [
      "Quick Delivery",
      "Fresh Baked",
      "Popular"
    ],
    "priceRange": "$"
  },
  {
    "id": "rest_40",
    "name": "Ice Cream Dreams",
    "cuisine": "Desserts",
    "rating": 4.8,
    "reviewCount": 2134,
    "deliveryTime": "12-22 min",
    "deliveryFee": 1.99,
    "minOrder": 10,
    "image": "https://images.unsplash.com/photo-1526318896980-cf78c088247c?w=800",
    "distance": "0.8 mi",
    "isNew": true,
    "tags": [
      "Artisan",
      "Unique Flavors",
      "Under 30 min"
    ],
    "priceRange": "$"
  },
  {
    "id": "groc_1",
    "name": "Whole Foods Market",
    "cuisine": "Grocery",
    "rating": 4.7,
    "reviewCount": 5432,
    "deliveryTime": "25-35 min",
    "deliveryFee": 2.99,
    "minOrder": 15,
    "image": "https://images.unsplash.com/photo-1525755662778-989d0524087e?w=800",
    "distance": "1.2 mi",
    "isNew": false,
    "tags": [
      "Organic",
      "Fresh Produce",
      "Offers"
    ],
    "priceRange": "$$"
  },
  {
    "id": "groc_2",
    "name": "Trader Joe's",
    "cuisine": "Grocery",
    "rating": 4.8,
    "reviewCount": 6789,
    "deliveryTime": "20-30 min",
    "deliveryFee": 2.49,
    "minOrder": 15,
    "image": "https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?w=800",
    "distance": "1.0 mi",
    "isNew": false,
    "tags": [
      "Unique Products",
      "Under 30 min",
      "Deals"
    ],
    "priceRange": "$"
  },
  {
    "id": "groc_3",
    "name": "Safeway",
    "cuisine": "Grocery",
    "rating": 4.5,
    "reviewCount": 4321,
    "deliveryTime": "30-40 min",
    "deliveryFee": 3.49,
    "minOrder": 20,
    "image": "https://images.unsplash.com/photo-1595295333158-4742f28fbd85?w=800",
    "distance": "1.5 mi",
    "isNew": false,
    "tags": [
      "Full Service",
      "Deli",
      "Pickup"
    ],
    "priceRange": "$$"
  },
  {
    "id": "groc_4",
    "name": "Kroger",
    "cuisine": "Grocery",
    "rating": 4.6,
    "reviewCount": 5234,
    "deliveryTime": "25-35 min",
    "deliveryFee": 2.99,
    "minOrder": 15,
    "image": "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=800",
    "distance": "1.3 mi",
    "isNew": false,
    "tags": [
      "Wide Selection",
      "Rewards",
      "Offers"
    ],
    "priceRange": "$$"
  },
  {
    "id": "groc_5",
    "name": "Publix",
    "cuisine": "Grocery",
    "rating": 4.8,
    "reviewCount": 7654,
    "deliveryTime": "20-30 min",
    "deliveryFee": 2.49,
    "minOrder": 15,
    "image": "https://images.unsplash.com/photo-1555126634-323283e090fa?w=800",
    "distance": "0.9 mi",
    "isNew": false,
    "tags": [
      "Fresh",
      "Deli",
      "Under 30 min"
    ],
    "priceRange": "$"
  },
  {
    "id": "groc_6",
    "name": "Aldi",
    "cuisine": "Grocery",
    "rating": 4.5,
    "reviewCount": 5432,
    "deliveryTime": "20-30 min",
    "deliveryFee": 1.99,
    "minOrder": 10,
    "image": "https://images.unsplash.com/photo-1588836410390-9f7b8b34f8f0?w=800",
    "distance": "0.8 mi",
    "isNew": false,
    "tags": [
      "Budget Friendly",
      "Fast",
      "Deals"
    ],
    "priceRange": "$"
  },
  {
    "id": "groc_7",
    "name": "Lidl",
    "cuisine": "Grocery",
    "rating": 4.6,
    "reviewCount": 4321,
    "deliveryTime": "22-32 min",
    "deliveryFee": 1.99,
    "minOrder": 10,
    "image": "https://images.unsplash.com/photo-1588166524941-3bf61a9c41db?w=800",
    "distance": "1.0 mi",
    "isNew": false,
    "tags": [
      "European Products",
      "Affordable",
      "Offers"
    ],
    "priceRange": "$"
  },
  {
    "id": "groc_8",
    "name": "Sprouts Farmers Market",
    "cuisine": "Grocery",
    "rating": 4.7,
    "reviewCount": 4876,
    "deliveryTime": "25-35 min",
    "deliveryFee": 2.99,
    "minOrder": 15,
    "image": "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=800",
    "distance": "1.5 mi",
    "isNew": false,
    "tags": [
      "Organic",
      "Healthy",
      "Fresh Produce"
    ],
    "priceRange": "$$"
  },
  {
    "id": "groc_9",
    "name": "Fresh Market",
    "cuisine": "Grocery",
    "rating": 4.6,
    "reviewCount": 3987,
    "deliveryTime": "28-38 min",
    "deliveryFee": 3.49,
    "minOrder": 20,
    "image": "https://images.unsplash.com/photo-1599974579688-8dbdd335c77f?w=800",
    "distance": "1.7 mi",
    "isNew": false,
    "tags": [
      "Premium",
      "European Style",
      "Offers"
    ],
    "priceRange": "$$"
  },
  {
    "id": "groc_10",
    "name": "H-E-B",
    "cuisine": "Grocery",
    "rating": 4.9,
    "reviewCount": 9876,
    "deliveryTime": "20-30 min",
    "deliveryFee": 2.49,
    "minOrder": 15,
    "image": "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=800",
    "distance": "1.0 mi",
    "isNew": false,
    "tags": [
      "Texas Favorite",
      "Fresh",
      "Popular"
    ],
    "priceRange": "$"
  },
  {
    "id": "groc_11",
    "name": "Wegmans",
    "cuisine": "Grocery",
    "rating": 4.9,
    "reviewCount": 8765,
    "deliveryTime": "30-40 min",
    "deliveryFee": 3.49,
    "minOrder": 20,
    "image": "https://images.unsplash.com/photo-1617343267823-e5729d8f7b17?w=800",
    "distance": "2.0 mi",
    "isNew": false,
    "tags": [
      "Premium",
      "Quality",
      "Offers"
    ],
    "priceRange": "$$"
  },
  {
    "id": "groc_12",
    "name": "Giant Food",
    "cuisine": "Grocery",
    "rating": 4.6,
    "reviewCount": 4567,
    "deliveryTime": "25-35 min",
    "deliveryFee": 2.99,
    "minOrder": 15,
    "image": "https://images.unsplash.com/photo-1559339352-11d035aa65de?w=800",
    "distance": "1.3 mi",
    "isNew": false,
    "tags": [
      "Large Selection",
      "Fresh",
      "Deals"
    ],
    "priceRange": "$$"
  },
  {
    "id": "groc_13",
    "name": "Food Lion",
    "cuisine": "Grocery",
    "rating": 4.4,
    "reviewCount": 3654,
    "deliveryTime": "25-35 min",
    "deliveryFee": 2.49,
    "minOrder": 15,
    "image": "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=800",
    "distance": "1.2 mi",
    "isNew": false,
    "tags": [
      "Everyday Low Prices",
      "Under 30 min",
      "Pickup"
    ],
    "priceRange": "$"
  },
  {
    "id": "groc_14",
    "name": "Meijer",
    "cuisine": "Grocery",
    "rating": 4.6,
    "reviewCount": 5234,
    "deliveryTime": "30-40 min",
    "deliveryFee": 3.49,
    "minOrder": 20,
    "image": "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=800",
    "distance": "2.0 mi",
    "isNew": false,
    "tags": [
      "Supercenter",
      "One Stop Shop",
      "Offers"
    ],
    "priceRange": "$$"
  },
  {
    "id": "groc_15",
    "name": "Target Grocery",
    "cuisine": "Grocery",
    "rating": 4.5,
    "reviewCount": 4876,
    "deliveryTime": "25-35 min",
    "deliveryFee": 2.99,
    "minOrder": 15,
    "image": "https://images.unsplash.com/photo-1604719312566-8912e9227c6a?w=800",
    "distance": "1.4 mi",
    "isNew": false,
    "tags": [
      "Trendy",
      "Clean",
      "Under 30 min"
    ],
    "priceRange": "$$"
  },
  {
    "id": "groc_16",
    "name": "Walmart Grocery",
    "cuisine": "Grocery",
    "rating": 4.3,
    "reviewCount": 8765,
    "deliveryTime": "30-40 min",
    "deliveryFee": 2.99,
    "minOrder": 20,
    "image": "https://images.unsplash.com/photo-1583258292688-d0213dc5a3a8?w=800",
    "distance": "1.8 mi",
    "isNew": false,
    "tags": [
      "Low Prices",
      "Everything",
      "Pickup"
    ],
    "priceRange": "$$"
  },
  {
    "id": "groc_17",
    "name": "Fresh Thyme",
    "cuisine": "Grocery",
    "rating": 4.6,
    "reviewCount": 4321,
    "deliveryTime": "25-35 min",
    "deliveryFee": 2.99,
    "minOrder": 15,
    "image": "https://images.unsplash.com/photo-1578916171728-46686eac8d58?w=800",
    "distance": "1.5 mi",
    "isNew": false,
    "tags": [
      "Organic",
      "Natural",
      "Deals"
    ],
    "priceRange": "$$"
  },
  {
    "id": "groc_18",
    "name": "Smart & Final",
    "cuisine": "Grocery",
    "rating": 4.3,
    "reviewCount": 3234,
    "deliveryTime": "25-35 min",
    "deliveryFee": 2.49,
    "minOrder": 15,
    "image": "https://images.unsplash.com/photo-1601599561213-832382fd07ba?w=800",
    "distance": "1.3 mi",
    "isNew": false,
    "tags": [
      "Bulk Sizes",
      "Value",
      "Offers"
    ],
    "priceRange": "$"
  },
  {
    "id": "groc_19",
    "name": "Natural Grocers",
    "cuisine": "Grocery",
    "rating": 4.7,
    "reviewCount": 3987,
    "deliveryTime": "28-38 min",
    "deliveryFee": 3.49,
    "minOrder": 20,
    "image": "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800",
    "distance": "1.8 mi",
    "isNew": true,
    "tags": [
      "Organic",
      "Supplements",
      "Popular"
    ],
    "priceRange": "$$"
  },
  {
    "id": "groc_20",
    "name": "Costco Grocery",
    "cuisine": "Grocery",
    "rating": 4.7,
    "reviewCount": 6543,
    "deliveryTime": "35-45 min",
    "deliveryFee": 3.99,
    "minOrder": 25,
    "image": "https://images.unsplash.com/photo-1534723452862-4c874018d66d?w=800",
    "distance": "2.2 mi",
    "isNew": true,
    "tags": [
      "Bulk",
      "Low Prices",
      "Deals"
    ],
    "priceRange": "$$"
  },
  {
    "id": "conv_1",
    "name": "7-Eleven Downtown",
    "cuisine": "Convenience",
    "rating": 4.5,
    "reviewCount": 3421,
    "deliveryTime": "10-15 min",
    "deliveryFee": 0.99,
    "minOrder": 5,
    "image": "https://images.unsplash.com/photo-1588964895597-cfccd6e2dbf9?w=800",
    "distance": "0.3 mi",
    "isNew": false,
    "tags": [
      "24/7",
      "Under 30 min",
      "Pickup"
    ],
    "priceRange": "$"
  },
  {
    "id": "conv_2",
    "name": "Circle K Express",
    "cuisine": "Convenience",
    "rating": 4.4,
    "reviewCount": 2876,
    "deliveryTime": "12-18 min",
    "deliveryFee": 0.99,
    "minOrder": 5,
    "image": "https://images.unsplash.com/photo-1576602976047-174e57a47881?w=800",
    "distance": "0.5 mi",
    "isNew": false,
    "tags": [
      "Open Late",
      "Beverages",
      "Under 30 min"
    ],
    "priceRange": "$"
  },
  {
    "id": "conv_3",
    "name": "Wawa Market",
    "cuisine": "Convenience",
    "rating": 4.7,
    "reviewCount": 4532,
    "deliveryTime": "8-15 min",
    "deliveryFee": 0.99,
    "minOrder": 5,
    "image": "https://images.unsplash.com/photo-1587854692152-cbe660dbde88?w=800",
    "distance": "0.4 mi",
    "isNew": false,
    "tags": [
      "Fresh Food",
      "Made to Order",
      "Popular"
    ],
    "priceRange": "$"
  },
  {
    "id": "conv_4",
    "name": "Sheetz",
    "cuisine": "Convenience",
    "rating": 4.7,
    "reviewCount": 5123,
    "deliveryTime": "10-15 min",
    "deliveryFee": 0.99,
    "minOrder": 5,
    "image": "https://images.unsplash.com/photo-110001234567-333096639952z?w=800",
    "distance": "0.5 mi",
    "isNew": false,
    "tags": [
      "Made to Order",
      "24/7",
      "Under 30 min"
    ],
    "priceRange": "$"
  },
  {
    "id": "conv_5",
    "name": "QuikTrip",
    "cuisine": "Convenience",
    "rating": 4.6,
    "reviewCount": 3298,
    "deliveryTime": "10-18 min",
    "deliveryFee": 0.99,
    "minOrder": 5,
    "image": "https://images.unsplash.com/photo-110011234567-570921278855r?w=800",
    "distance": "0.6 mi",
    "isNew": false,
    "tags": [
      "Fresh Food",
      "Clean",
      "Popular"
    ],
    "priceRange": "$"
  },
  {
    "id": "conv_6",
    "name": "Speedway Station",
    "cuisine": "Convenience",
    "rating": 4.3,
    "reviewCount": 1987,
    "deliveryTime": "10-20 min",
    "deliveryFee": 1.49,
    "minOrder": 5,
    "image": "https://images.unsplash.com/photo-110021234567-523674959836o?w=800",
    "distance": "0.7 mi",
    "isNew": false,
    "tags": [
      "Gas Station",
      "Coffee",
      "Under 30 min"
    ],
    "priceRange": "$"
  },
  {
    "id": "conv_7",
    "name": "Cumberland Farms",
    "cuisine": "Convenience",
    "rating": 4.4,
    "reviewCount": 2134,
    "deliveryTime": "12-20 min",
    "deliveryFee": 1.49,
    "minOrder": 5,
    "image": "https://images.unsplash.com/photo-110031234567-126498091366z?w=800",
    "distance": "0.9 mi",
    "isNew": false,
    "tags": [
      "Coffee",
      "Snacks",
      "Pickup"
    ],
    "priceRange": "$"
  },
  {
    "id": "conv_8",
    "name": "Shell Select",
    "cuisine": "Convenience",
    "rating": 4.2,
    "reviewCount": 1654,
    "deliveryTime": "15-20 min",
    "deliveryFee": 1.49,
    "minOrder": 5,
    "image": "https://images.unsplash.com/photo-110041234567-627343889538h?w=800",
    "distance": "0.8 mi",
    "isNew": false,
    "tags": [
      "Gas Station",
      "Quick Stop",
      "Under 30 min"
    ],
    "priceRange": "$"
  },
  {
    "id": "conv_9",
    "name": "Family Mart Express",
    "cuisine": "Convenience",
    "rating": 4.5,
    "reviewCount": 2876,
    "deliveryTime": "8-12 min",
    "deliveryFee": 0.99,
    "minOrder": 5,
    "image": "https://images.unsplash.com/photo-110051234567-345938234664y?w=800",
    "distance": "0.3 mi",
    "isNew": false,
    "tags": [
      "Japanese Style",
      "Quick Service",
      "Under 30 min"
    ],
    "priceRange": "$"
  },
  {
    "id": "conv_10",
    "name": "Lawson Station",
    "cuisine": "Convenience",
    "rating": 4.6,
    "reviewCount": 3421,
    "deliveryTime": "10-15 min",
    "deliveryFee": 0.99,
    "minOrder": 5,
    "image": "https://images.unsplash.com/photo-110061234567-384863157550s?w=800",
    "distance": "0.4 mi",
    "isNew": false,
    "tags": [
      "Asian Snacks",
      "Rice Balls",
      "Popular"
    ],
    "priceRange": "$"
  },
  {
    "id": "conv_11",
    "name": "Minimart Plus",
    "cuisine": "Convenience",
    "rating": 4.3,
    "reviewCount": 1765,
    "deliveryTime": "12-18 min",
    "deliveryFee": 1.49,
    "minOrder": 5,
    "image": "https://images.unsplash.com/photo-110071234567-827734993404z?w=800",
    "distance": "0.7 mi",
    "isNew": false,
    "tags": [
      "Local",
      "Essentials",
      "Under 30 min"
    ],
    "priceRange": "$"
  },
  {
    "id": "conv_12",
    "name": "Express Stop",
    "cuisine": "Convenience",
    "rating": 4.4,
    "reviewCount": 2198,
    "deliveryTime": "10-20 min",
    "deliveryFee": 0.99,
    "minOrder": 5,
    "image": "https://images.unsplash.com/photo-110081234567-121098343356s?w=800",
    "distance": "0.6 mi",
    "isNew": false,
    "tags": [
      "Open Late",
      "Snacks",
      "Pickup"
    ],
    "priceRange": "$"
  },
  {
    "id": "conv_13",
    "name": "Corner Store Market",
    "cuisine": "Convenience",
    "rating": 4.2,
    "reviewCount": 1432,
    "deliveryTime": "15-20 min",
    "deliveryFee": 1.49,
    "minOrder": 5,
    "image": "https://images.unsplash.com/photo-110091234567-226889141540m?w=800",
    "distance": "0.8 mi",
    "isNew": false,
    "tags": [
      "Neighborhood",
      "Friendly",
      "Under 30 min"
    ],
    "priceRange": "$"
  },
  {
    "id": "conv_14",
    "name": "Quick Mart",
    "cuisine": "Convenience",
    "rating": 4.5,
    "reviewCount": 2654,
    "deliveryTime": "8-15 min",
    "deliveryFee": 0.99,
    "minOrder": 5,
    "image": "https://images.unsplash.com/photo-110101234567-619811458025t?w=800",
    "distance": "0.4 mi",
    "isNew": false,
    "tags": [
      "Fast Service",
      "Essentials",
      "Popular"
    ],
    "priceRange": "$"
  },
  {
    "id": "conv_15",
    "name": "24/7 Mini Market",
    "cuisine": "Convenience",
    "rating": 4.6,
    "reviewCount": 3654,
    "deliveryTime": "10-15 min",
    "deliveryFee": 0.99,
    "minOrder": 5,
    "image": "https://images.unsplash.com/photo-110111234567-620761000668s?w=800",
    "distance": "0.3 mi",
    "isNew": false,
    "tags": [
      "24/7",
      "Always Open",
      "Under 30 min"
    ],
    "priceRange": "$"
  },
  {
    "id": "conv_16",
    "name": "City Mart",
    "cuisine": "Convenience",
    "rating": 4.5,
    "reviewCount": 2987,
    "deliveryTime": "8-15 min",
    "deliveryFee": 0.99,
    "minOrder": 5,
    "image": "https://images.unsplash.com/photo-110121234567-275596261653r?w=800",
    "distance": "0.4 mi",
    "isNew": false,
    "tags": [
      "Urban",
      "Quick Stop",
      "Pickup"
    ],
    "priceRange": "$"
  },
  {
    "id": "conv_17",
    "name": "Metro Mart",
    "cuisine": "Convenience",
    "rating": 4.5,
    "reviewCount": 2654,
    "deliveryTime": "8-15 min",
    "deliveryFee": 0.99,
    "minOrder": 5,
    "image": "https://images.unsplash.com/photo-110131234567-554402666167q?w=800",
    "distance": "0.3 mi",
    "isNew": false,
    "tags": [
      "Urban",
      "Quick Service",
      "Popular"
    ],
    "priceRange": "$"
  },
  {
    "id": "conv_18",
    "name": "Happy Mart",
    "cuisine": "Convenience",
    "rating": 4.6,
    "reviewCount": 3123,
    "deliveryTime": "8-15 min",
    "deliveryFee": 0.99,
    "minOrder": 5,
    "image": "https://images.unsplash.com/photo-110141234567-506969884080c?w=800",
    "distance": "0.4 mi",
    "isNew": false,
    "tags": [
      "Friendly",
      "Clean",
      "Under 30 min"
    ],
    "priceRange": "$"
  },
  {
    "id": "conv_19",
    "name": "Fresh Stop Market",
    "cuisine": "Convenience",
    "rating": 4.4,
    "reviewCount": 2345,
    "deliveryTime": "10-20 min",
    "deliveryFee": 1.49,
    "minOrder": 5,
    "image": "https://images.unsplash.com/photo-110151234567-948041322316q?w=800",
    "distance": "0.8 mi",
    "isNew": false,
    "tags": [
      "Fresh Food",
      "Snacks",
      "Pickup"
    ],
    "priceRange": "$"
  },
  {
    "id": "conv_20",
    "name": "Downtown Deli",
    "cuisine": "Convenience",
    "rating": 4.6,
    "reviewCount": 3234,
    "deliveryTime": "10-15 min",
    "deliveryFee": 0.99,
    "minOrder": 5,
    "image": "https://images.unsplash.com/photo-110161234567-184483991193r?w=800",
    "distance": "0.3 mi",
    "isNew": false,
    "tags": [
      "Sandwiches",
      "Coffee",
      "Under 30 min"
    ],
    "priceRange": "$"
  },
  {
    "id": "conv_21",
    "name": "BP Connect",
    "cuisine": "Convenience",
    "rating": 4.4,
    "reviewCount": 2234,
    "deliveryTime": "10-20 min",
    "deliveryFee": 0.99,
    "minOrder": 5,
    "image": "https://images.unsplash.com/photo-110171234567-192436289411m?w=800",
    "distance": "0.9 mi",
    "isNew": false,
    "tags": [
      "Gas Station",
      "Coffee",
      "Pickup"
    ],
    "priceRange": "$"
  },
  {
    "id": "conv_22",
    "name": "Chevron ExtraMile",
    "cuisine": "Convenience",
    "rating": 4.5,
    "reviewCount": 2987,
    "deliveryTime": "10-15 min",
    "deliveryFee": 0.99,
    "minOrder": 5,
    "image": "https://images.unsplash.com/photo-110181234567-130006251734m?w=800",
    "distance": "0.5 mi",
    "isNew": false,
    "tags": [
      "Fresh Food",
      "Rewards",
      "Under 30 min"
    ],
    "priceRange": "$"
  },
  {
    "id": "conv_23",
    "name": "Quick Shop Express",
    "cuisine": "Convenience",
    "rating": 4.4,
    "reviewCount": 2123,
    "deliveryTime": "10-18 min",
    "deliveryFee": 0.99,
    "minOrder": 5,
    "image": "https://images.unsplash.com/photo-110191234567-307631756767n?w=800",
    "distance": "0.5 mi",
    "isNew": false,
    "tags": [
      "Fast Service",
      "Essentials",
      "Popular"
    ],
    "priceRange": "$"
  },
  {
    "id": "conv_24",
    "name": "One Stop Shop",
    "cuisine": "Convenience",
    "rating": 4.5,
    "reviewCount": 2876,
    "deliveryTime": "10-15 min",
    "deliveryFee": 0.99,
    "minOrder": 5,
    "image": "https://images.unsplash.com/photo-110201234567-773882253828w?w=800",
    "distance": "0.5 mi",
    "isNew": false,
    "tags": [
      "Everything",
      "Quick",
      "Under 30 min"
    ],
    "priceRange": "$"
  },
  {
    "id": "conv_25",
    "name": "Smart Shop",
    "cuisine": "Convenience",
    "rating": 4.4,
    "reviewCount": 2234,
    "deliveryTime": "10-20 min",
    "deliveryFee": 0.99,
    "minOrder": 5,
    "image": "https://images.unsplash.com/photo-110211234567-599852806210u?w=800",
    "distance": "0.7 mi",
    "isNew": false,
    "tags": [
      "Modern",
      "Tech Enabled",
      "Pickup"
    ],
    "priceRange": "$"
  },
  {
    "id": "conv_26",
    "name": "Express Essentials",
    "cuisine": "Convenience",
    "rating": 4.3,
    "reviewCount": 1987,
    "deliveryTime": "12-20 min",
    "deliveryFee": 1.49,
    "minOrder": 5,
    "image": "https://images.unsplash.com/photo-110221234567-637642540284c?w=800",
    "distance": "0.7 mi",
    "isNew": false,
    "tags": [
      "Basic Needs",
      "Quick",
      "Under 30 min"
    ],
    "priceRange": "$"
  },
  {
    "id": "conv_27",
    "name": "Value Mart",
    "cuisine": "Convenience",
    "rating": 4.2,
    "reviewCount": 1654,
    "deliveryTime": "15-20 min",
    "deliveryFee": 1.49,
    "minOrder": 5,
    "image": "https://images.unsplash.com/photo-110231234567-298040012862r?w=800",
    "distance": "0.9 mi",
    "isNew": false,
    "tags": [
      "Good Prices",
      "Essentials",
      "Popular"
    ],
    "priceRange": "$"
  },
  {
    "id": "conv_28",
    "name": "Prime Stop",
    "cuisine": "Convenience",
    "rating": 4.4,
    "reviewCount": 2123,
    "deliveryTime": "10-20 min",
    "deliveryFee": 0.99,
    "minOrder": 5,
    "image": "https://images.unsplash.com/photo-110241234567-419859498622r?w=800",
    "distance": "0.6 mi",
    "isNew": false,
    "tags": [
      "Quality",
      "Clean",
      "Under 30 min"
    ],
    "priceRange": "$"
  },
  {
    "id": "conv_29",
    "name": "Express Hub",
    "cuisine": "Convenience",
    "rating": 4.5,
    "reviewCount": 2765,
    "deliveryTime": "8-15 min",
    "deliveryFee": 0.99,
    "minOrder": 5,
    "image": "https://images.unsplash.com/photo-110251234567-107282639898d?w=800",
    "distance": "0.4 mi",
    "isNew": true,
    "tags": [
      "Everything",
      "Fast",
      "Pickup"
    ],
    "priceRange": "$"
  },
  {
    "id": "conv_30",
    "name": "Local Stop",
    "cuisine": "Convenience",
    "rating": 4.4,
    "reviewCount": 2234,
    "deliveryTime": "10-18 min",
    "deliveryFee": 0.99,
    "minOrder": 5,
    "image": "https://images.unsplash.com/photo-110261234567-145888650904f?w=800",
    "distance": "0.5 mi",
    "isNew": true,
    "tags": [
      "Neighborhood",
      "Friendly",
      "Popular"
    ],
    "priceRange": "$"
  },
  {
    "id": "alc_1",
    "name": "Total Wine & More",
    "cuisine": "Alcohol",
    "rating": 4.8,
    "reviewCount": 6543,
    "deliveryTime": "25-35 min",
    "deliveryFee": 3.49,
    "minOrder": 20,
    "image": "https://images.unsplash.com/photo-110271234567-362725628368c?w=800",
    "distance": "1.8 mi",
    "isNew": false,
    "tags": [
      "Huge Selection",
      "Wine",
      "Deals"
    ],
    "priceRange": "$$"
  },
  {
    "id": "alc_2",
    "name": "BevMo!",
    "cuisine": "Alcohol",
    "rating": 4.7,
    "reviewCount": 5432,
    "deliveryTime": "22-32 min",
    "deliveryFee": 3.49,
    "minOrder": 20,
    "image": "https://images.unsplash.com/photo-110281234567-289178861880c?w=800",
    "distance": "1.6 mi",
    "isNew": false,
    "tags": [
      "Beer",
      "Wine",
      "Spirits",
      "Offers"
    ],
    "priceRange": "$$"
  },
  {
    "id": "alc_3",
    "name": "Spec's Wine Spirits",
    "cuisine": "Alcohol",
    "rating": 4.8,
    "reviewCount": 5876,
    "deliveryTime": "25-35 min",
    "deliveryFee": 3.49,
    "minOrder": 20,
    "image": "https://images.unsplash.com/photo-110291234567-935970416781o?w=800",
    "distance": "1.7 mi",
    "isNew": false,
    "tags": [
      "Texas Favorite",
      "Wine",
      "Popular"
    ],
    "priceRange": "$$"
  },
  {
    "id": "alc_4",
    "name": "Liquor Barn",
    "cuisine": "Alcohol",
    "rating": 4.6,
    "reviewCount": 4321,
    "deliveryTime": "28-38 min",
    "deliveryFee": 3.99,
    "minOrder": 25,
    "image": "https://images.unsplash.com/photo-110301234567-929502894020z?w=800",
    "distance": "2.0 mi",
    "isNew": false,
    "tags": [
      "Large Selection",
      "Deals",
      "Pickup"
    ],
    "priceRange": "$$"
  },
  {
    "id": "alc_5",
    "name": "ABC Fine Wine & Spirits",
    "cuisine": "Alcohol",
    "rating": 4.7,
    "reviewCount": 4876,
    "deliveryTime": "25-35 min",
    "deliveryFee": 3.49,
    "minOrder": 20,
    "image": "https://images.unsplash.com/photo-110311234567-540266672151m?w=800",
    "distance": "1.8 mi",
    "isNew": false,
    "tags": [
      "Premium Selection",
      "Offers",
      "Wine"
    ],
    "priceRange": "$$"
  },
  {
    "id": "alc_6",
    "name": "Wine & Liquor Depot",
    "cuisine": "Alcohol",
    "rating": 4.5,
    "reviewCount": 3654,
    "deliveryTime": "20-30 min",
    "deliveryFee": 2.99,
    "minOrder": 15,
    "image": "https://images.unsplash.com/photo-110321234567-260837624095w?w=800",
    "distance": "1.3 mi",
    "isNew": false,
    "tags": [
      "Budget Friendly",
      "Under 30 min",
      "Deals"
    ],
    "priceRange": "$$"
  },
  {
    "id": "alc_7",
    "name": "Cork & Bottle",
    "cuisine": "Alcohol",
    "rating": 4.7,
    "reviewCount": 4234,
    "deliveryTime": "22-32 min",
    "deliveryFee": 3.49,
    "minOrder": 20,
    "image": "https://images.unsplash.com/photo-110331234567-584347853244s?w=800",
    "distance": "1.5 mi",
    "isNew": false,
    "tags": [
      "Craft Beer",
      "Wine",
      "Popular"
    ],
    "priceRange": "$$"
  },
  {
    "id": "alc_8",
    "name": "Vintage Cellars",
    "cuisine": "Alcohol",
    "rating": 4.8,
    "reviewCount": 3987,
    "deliveryTime": "30-40 min",
    "deliveryFee": 3.99,
    "minOrder": 25,
    "image": "https://images.unsplash.com/photo-110341234567-762392690723j?w=800",
    "distance": "2.1 mi",
    "isNew": false,
    "tags": [
      "Fine Wine",
      "Premium",
      "Offers"
    ],
    "priceRange": "$$"
  },
  {
    "id": "alc_9",
    "name": "Liquor Mart Express",
    "cuisine": "Alcohol",
    "rating": 4.4,
    "reviewCount": 3234,
    "deliveryTime": "18-28 min",
    "deliveryFee": 2.99,
    "minOrder": 15,
    "image": "https://images.unsplash.com/photo-110351234567-871645388620c?w=800",
    "distance": "1.2 mi",
    "isNew": false,
    "tags": [
      "Quick Service",
      "Under 30 min",
      "Pickup"
    ],
    "priceRange": "$$"
  },
  {
    "id": "alc_10",
    "name": "The Wine Shop",
    "cuisine": "Alcohol",
    "rating": 4.7,
    "reviewCount": 4123,
    "deliveryTime": "25-35 min",
    "deliveryFee": 3.49,
    "minOrder": 20,
    "image": "https://images.unsplash.com/photo-110361234567-486184239859s?w=800",
    "distance": "1.6 mi",
    "isNew": false,
    "tags": [
      "Curated Selection",
      "Wine",
      "Deals"
    ],
    "priceRange": "$$"
  },
  {
    "id": "alc_11",
    "name": "Target Liquor",
    "cuisine": "Retail",
    "rating": 4.6,
    "reviewCount": 5432,
    "deliveryTime": "25-35 min",
    "deliveryFee": 2.99,
    "minOrder": 20,
    "image": "https://images.unsplash.com/photo-110371234567-759800906638n?w=800",
    "distance": "1.5 mi",
    "isNew": false,
    "tags": [
      "Alcohol",
      "Everything",
      "Under 30 min"
    ],
    "priceRange": "$$"
  },
  {
    "id": "alc_12",
    "name": "Walmart Liquor",
    "cuisine": "Retail",
    "rating": 4.3,
    "reviewCount": 6543,
    "deliveryTime": "30-40 min",
    "deliveryFee": 2.99,
    "minOrder": 20,
    "image": "https://images.unsplash.com/photo-110381234567-893354851943n?w=800",
    "distance": "1.8 mi",
    "isNew": false,
    "tags": [
      "Alcohol",
      "Low Prices",
      "Pickup"
    ],
    "priceRange": "$$"
  },
  {
    "id": "alc_13",
    "name": "Costco Liquor",
    "cuisine": "Retail",
    "rating": 4.8,
    "reviewCount": 7654,
    "deliveryTime": "35-45 min",
    "deliveryFee": 3.99,
    "minOrder": 30,
    "image": "https://images.unsplash.com/photo-110391234567-291269408570c?w=800",
    "distance": "2.3 mi",
    "isNew": false,
    "tags": [
      "Alcohol",
      "Bulk",
      "Deals"
    ],
    "priceRange": "$$"
  },
  {
    "id": "alc_14",
    "name": "CVS Pharmacy",
    "cuisine": "Retail",
    "rating": 4.3,
    "reviewCount": 4532,
    "deliveryTime": "15-25 min",
    "deliveryFee": 1.99,
    "minOrder": 10,
    "image": "https://images.unsplash.com/photo-110401234567-111374305366g?w=800",
    "distance": "0.5 mi",
    "isNew": false,
    "tags": [
      "Alcohol",
      "Health",
      "Under 30 min"
    ],
    "priceRange": "$"
  },
  {
    "id": "alc_15",
    "name": "Walgreens",
    "cuisine": "Retail",
    "rating": 4.4,
    "reviewCount": 5123,
    "deliveryTime": "12-20 min",
    "deliveryFee": 1.99,
    "minOrder": 10,
    "image": "https://images.unsplash.com/photo-110411234567-682521470897d?w=800",
    "distance": "0.4 mi",
    "isNew": false,
    "tags": [
      "Alcohol",
      "Prescriptions",
      "Pickup"
    ],
    "priceRange": "$"
  },
  {
    "id": "alc_16",
    "name": "7-Eleven Liquor",
    "cuisine": "Retail",
    "rating": 4.5,
    "reviewCount": 3421,
    "deliveryTime": "10-15 min",
    "deliveryFee": 0.99,
    "minOrder": 5,
    "image": "https://images.unsplash.com/photo-110421234567-590961193100f?w=800",
    "distance": "0.3 mi",
    "isNew": false,
    "tags": [
      "Alcohol",
      "24/7",
      "Under 30 min"
    ],
    "priceRange": "$"
  },
  {
    "id": "alc_17",
    "name": "Circle K Liquor",
    "cuisine": "Retail",
    "rating": 4.4,
    "reviewCount": 2876,
    "deliveryTime": "12-18 min",
    "deliveryFee": 0.99,
    "minOrder": 5,
    "image": "https://images.unsplash.com/photo-110431234567-863949140539e?w=800",
    "distance": "0.5 mi",
    "isNew": false,
    "tags": [
      "Alcohol",
      "Open Late",
      "Popular"
    ],
    "priceRange": "$"
  },
  {
    "id": "alc_18",
    "name": "Rite Aid Pharmacy",
    "cuisine": "Retail",
    "rating": 4.2,
    "reviewCount": 3876,
    "deliveryTime": "18-28 min",
    "deliveryFee": 1.99,
    "minOrder": 10,
    "image": "https://images.unsplash.com/photo-110441234567-181668335396j?w=800",
    "distance": "0.7 mi",
    "isNew": false,
    "tags": [
      "Alcohol",
      "Prescriptions",
      "Offers"
    ],
    "priceRange": "$"
  },
  {
    "id": "alc_19",
    "name": "Dollar General Plus",
    "cuisine": "Retail",
    "rating": 4.2,
    "reviewCount": 4321,
    "deliveryTime": "20-30 min",
    "deliveryFee": 1.99,
    "minOrder": 10,
    "image": "https://images.unsplash.com/photo-110451234567-660063090455j?w=800",
    "distance": "0.8 mi",
    "isNew": false,
    "tags": [
      "Alcohol",
      "Budget",
      "Under 30 min"
    ],
    "priceRange": "$"
  },
  {
    "id": "alc_20",
    "name": "Family Dollar Liquor",
    "cuisine": "Retail",
    "rating": 4.0,
    "reviewCount": 3456,
    "deliveryTime": "20-30 min",
    "deliveryFee": 1.99,
    "minOrder": 10,
    "image": "https://images.unsplash.com/photo-110461234567-303457281694k?w=800",
    "distance": "0.9 mi",
    "isNew": false,
    "tags": [
      "Alcohol",
      "Budget",
      "Pickup"
    ],
    "priceRange": "$"
  },
  {
    "id": "alc_21",
    "name": "Big Lots Liquor",
    "cuisine": "Retail",
    "rating": 4.3,
    "reviewCount": 4234,
    "deliveryTime": "30-40 min",
    "deliveryFee": 2.99,
    "minOrder": 20,
    "image": "https://images.unsplash.com/photo-110471234567-698161155391j?w=800",
    "distance": "1.7 mi",
    "isNew": false,
    "tags": [
      "Alcohol",
      "Closeouts",
      "Deals"
    ],
    "priceRange": "$$"
  },
  {
    "id": "alc_22",
    "name": "Kroger Liquor",
    "cuisine": "Retail",
    "rating": 4.6,
    "reviewCount": 5234,
    "deliveryTime": "25-35 min",
    "deliveryFee": 2.99,
    "minOrder": 15,
    "image": "https://images.unsplash.com/photo-110481234567-322924415422c?w=800",
    "distance": "1.3 mi",
    "isNew": false,
    "tags": [
      "Alcohol",
      "Grocery",
      "Popular"
    ],
    "priceRange": "$$"
  },
  {
    "id": "alc_23",
    "name": "Safeway Liquor",
    "cuisine": "Retail",
    "rating": 4.5,
    "reviewCount": 4321,
    "deliveryTime": "30-40 min",
    "deliveryFee": 3.49,
    "minOrder": 20,
    "image": "https://images.unsplash.com/photo-110491234567-730595046908n?w=800",
    "distance": "1.5 mi",
    "isNew": false,
    "tags": [
      "Alcohol",
      "Full Service",
      "Offers"
    ],
    "priceRange": "$$"
  },
  {
    "id": "alc_24",
    "name": "Publix Liquor",
    "cuisine": "Retail",
    "rating": 4.8,
    "reviewCount": 7654,
    "deliveryTime": "20-30 min",
    "deliveryFee": 2.49,
    "minOrder": 15,
    "image": "https://images.unsplash.com/photo-110501234567-417829669261c?w=800",
    "distance": "0.9 mi",
    "isNew": false,
    "tags": [
      "Alcohol",
      "Fresh",
      "Under 30 min"
    ],
    "priceRange": "$"
  },
  {
    "id": "alc_25",
    "name": "Trader Joe's Wine",
    "cuisine": "Retail",
    "rating": 4.8,
    "reviewCount": 6789,
    "deliveryTime": "20-30 min",
    "deliveryFee": 2.49,
    "minOrder": 15,
    "image": "https://images.unsplash.com/photo-110511234567-529239519871m?w=800",
    "distance": "1.0 mi",
    "isNew": false,
    "tags": [
      "Alcohol",
      "Unique",
      "Deals"
    ],
    "priceRange": "$"
  },
  {
    "id": "alc_26",
    "name": "Whole Foods Wine",
    "cuisine": "Retail",
    "rating": 4.7,
    "reviewCount": 5432,
    "deliveryTime": "25-35 min",
    "deliveryFee": 2.99,
    "minOrder": 15,
    "image": "https://images.unsplash.com/photo-110521234567-381841671424y?w=800",
    "distance": "1.2 mi",
    "isNew": false,
    "tags": [
      "Alcohol",
      "Organic",
      "Popular"
    ],
    "priceRange": "$$"
  },
  {
    "id": "alc_27",
    "name": "Wegmans Liquor",
    "cuisine": "Retail",
    "rating": 4.9,
    "reviewCount": 8765,
    "deliveryTime": "30-40 min",
    "deliveryFee": 3.49,
    "minOrder": 20,
    "image": "https://images.unsplash.com/photo-110531234567-466645249122x?w=800",
    "distance": "2.0 mi",
    "isNew": false,
    "tags": [
      "Alcohol",
      "Premium",
      "Offers"
    ],
    "priceRange": "$$"
  },
  {
    "id": "alc_28",
    "name": "H-E-B Liquor",
    "cuisine": "Retail",
    "rating": 4.9,
    "reviewCount": 9876,
    "deliveryTime": "20-30 min",
    "deliveryFee": 2.49,
    "minOrder": 15,
    "image": "https://images.unsplash.com/photo-110541234567-124240927892r?w=800",
    "distance": "1.0 mi",
    "isNew": false,
    "tags": [
      "Alcohol",
      "Texas",
      "Under 30 min"
    ],
    "priceRange": "$"
  },
  {
    "id": "alc_29",
    "name": "Meijer Liquor",
    "cuisine": "Retail",
    "rating": 4.6,
    "reviewCount": 5234,
    "deliveryTime": "30-40 min",
    "deliveryFee": 3.49,
    "minOrder": 20,
    "image": "https://images.unsplash.com/photo-110551234567-716081649761j?w=800",
    "distance": "2.0 mi",
    "isNew": true,
    "tags": [
      "Alcohol",
      "Supercenter",
      "Pickup"
    ],
    "priceRange": "$$"
  },
  {
    "id": "alc_30",
    "name": "Giant Eagle Liquor",
    "cuisine": "Retail",
    "rating": 4.5,
    "reviewCount": 4987,
    "deliveryTime": "25-35 min",
    "deliveryFee": 2.99,
    "minOrder": 15,
    "image": "https://images.unsplash.com/photo-110561234567-585851893561l?w=800",
    "distance": "1.5 mi",
    "isNew": true,
    "tags": [
      "Alcohol",
      "Fuelperks",
      "Deals"
    ],
    "priceRange": "$$"
  }
];

// Export by category for filtering
export const mockRestaurantsByCategory = {
  all: mockRestaurants,
  restaurants: mockRestaurants.filter(r => !['Grocery', 'Convenience', 'Alcohol', 'Retail'].includes(r.cuisine)),
  grocery: mockRestaurants.filter(r => r.cuisine === 'Grocery'),
  convenience: mockRestaurants.filter(r => r.cuisine === 'Convenience'),
  alcohol: mockRestaurants.filter(r => r.cuisine === 'Alcohol' || r.tags?.includes('Alcohol')),
  retail: mockRestaurants.filter(r => r.cuisine === 'Retail'),
};

// Sample menu items
export const mockMenuItems: MenuItem[] = [
  // Restaurant items
  { id: 'item_1', restaurantId: 'rest_1', name: 'Chicken Biryani', description: 'Aromatic basmati rice with tender chicken', price: 14.99, category: 'Main Course', isPopular: true, dietary: ['Halal'] },
  { id: 'item_2', restaurantId: 'rest_1', name: 'Mutton Biryani', description: 'Premium mutton with fragrant spices', price: 16.99, category: 'Main Course', dietary: ['Halal'] },
  { id: 'item_3', restaurantId: 'rest_1', name: 'Vegetable Biryani', description: 'Fresh vegetables and aromatic rice', price: 12.99, category: 'Main Course', dietary: ['Vegetarian', 'Vegan'] },
  
  // Grocery items
  { id: 'item_4', restaurantId: 'groc_1', name: 'Organic Bananas (lb)', description: 'Fresh organic bananas', price: 0.79, category: 'Produce', isPopular: true },
  { id: 'item_5', restaurantId: 'groc_1', name: 'Whole Milk Gallon', description: 'Fresh whole milk', price: 4.49, category: 'Dairy', isPopular: true },
  
  // Convenience items
  { id: 'item_6', restaurantId: 'conv_1', name: 'Coca-Cola 2L', description: 'Classic Coke bottle', price: 2.49, category: 'Beverages', isPopular: true },
  { id: 'item_7', restaurantId: 'conv_1', name: 'Lay\'s Chips Family Size', description: 'Classic potato chips', price: 4.99, category: 'Snacks', isPopular: true },
  
  // Alcohol items
  { id: 'item_8', restaurantId: 'alc_1', name: 'Cabernet Sauvignon 750ml', description: 'Premium red wine', price: 19.99, category: 'Wine', isPopular: true },
  { id: 'item_9', restaurantId: 'alc_1', name: 'Craft IPA 6-Pack', description: 'Local craft beer', price: 12.99, category: 'Beer', isPopular: true },
];

export const mockOrderHistory: Order[] = [
  {
    id: 'order_1',
    restaurantId: 'rest_1',
    restaurantName: 'Biryani Palace',
    items: [{ menuItem: mockMenuItems[0], quantity: 2 }],
    totalAmount: 32.97,
    deliveryFee: 2.99,
    status: 'delivered',
    orderDate: new Date('2024-02-10'),
  },
  {
    id: 'order_2',
    restaurantId: 'groc_1',
    restaurantName: 'Whole Foods Market',
    items: [
      { menuItem: mockMenuItems[3], quantity: 3 },
      { menuItem: mockMenuItems[4], quantity: 1 }
    ],
    totalAmount: 9.86,
    deliveryFee: 2.99,
    status: 'delivered',
    orderDate: new Date('2024-02-08'),
  },
];
