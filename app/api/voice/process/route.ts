import { NextRequest, NextResponse } from 'next/server';
import Anthropic from '@anthropic-ai/sdk';
import { mockRestaurants } from '@/app/data/restaurants';
import { mockMenuItems } from '@/app/data/menuItems';

const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY || '',
});

export async function POST(request: NextRequest) {
  try {
    const { query, conversationHistory = [], currentContext = {} } = await request.json();

    let contextPrompt = '';
    if (currentContext.selectedRestaurant) {
      const restaurantItems = mockMenuItems
        .filter(m => m.restaurantId === currentContext.selectedRestaurant.id)
        .map(m => ({ id: m.id, name: m.name, price: m.price }));
      
      contextPrompt = `
CRITICAL CONTEXT - USER IS ALREADY AT:
Restaurant: ${currentContext.selectedRestaurant.name} (ID: ${currentContext.selectedRestaurant.id})
Available Menu Items: ${JSON.stringify(restaurantItems)}

The user is BROWSING THIS RESTAURANT'S MENU. If they mention ANY food item, they mean from THIS restaurant!
`;
    }

    const conversationContext = conversationHistory.length > 0
      ? `CONVERSATION SO FAR:\n${conversationHistory.slice(-6).map((m: any) => `${m.role}: ${m.content}`).join('\n')}\n`
      : '';

    const message = await anthropic.messages.create({
      model: 'claude-sonnet-4-20250514',
      max_tokens: 2000,
      messages: [{
        role: 'user',
        content: `You are a CONTEXT-AWARE food ordering assistant.

USER JUST SAID: "${query}"

${contextPrompt}

${conversationContext}

ALL LOCATIONS (restaurants, groceries, convenience, alcohol):
${JSON.stringify(mockRestaurants.map(r => ({ id: r.id, name: r.name, rating: r.rating, cuisine: r.cuisine })))}

RULES:
1. If user is at a restaurant and mentions food → ADD TO CART from THAT restaurant
2. If user says "add [item] from [restaurant name]" → ADD TO CART with restaurantId in data
3. Look for quantities: "two biryanis" = quantity 2, "one naan" = quantity 1
4. Match item names flexibly: "veg biryani" = "Vegetable Biryani"
5. If user says "show menu" or "see menu" of a specific restaurant → SELECT RESTAURANT with restaurantId
6. If user says "view cart" or "show cart" → GO TO CART
7. If user says ANY variation of checkout/place order/complete order → GO TO CHECKOUT
8. If user asks for recommendations (Indian food, groceries, alcohol, etc) → SEARCH RESTAURANTS
9. If user says "go back home" → GO HOME
10. ALWAYS return valid JSON with action, conversationalResponse, and data

Return ONLY valid JSON:
{
  "action": "search_restaurants|select_restaurant|add_to_cart|go_to_cart|go_to_checkout|go_home|clarify",
  "conversationalResponse": "Natural, yet a little friendly. 1-3 sentence responses. Dont be too robotic. Speak according to the situation",
  "data": {}
}

EXAMPLES:

User says "I want Indian food" →
{"action": "search_restaurants", "conversationalResponse": "Here are great Indian restaurants!", "data": {"recommendations": [{"id": "rest_1"}, {"id": "rest_2"}]}}

User says "show me grocery stores" →
{"action": "search_restaurants", "conversationalResponse": "Here are nearby grocery stores!", "data": {"recommendations": [{"id": "groc_1"}, {"id": "groc_2"}]}}

User says "show me Biryani Palace menu" →
{"action": "select_restaurant", "conversationalResponse": "Opening Biryani Palace menu!", "data": {"restaurantId": "rest_1"}}

At Delhi Darbar, user says "two vegetable biryanis" →
{"action": "add_to_cart", "conversationalResponse": "Added 2 Vegetable Biryanis!", "data": {"items": [{"name": "Vegetable Biryani", "quantity": 2}]}}

User says "add kung pao chicken from Dim Sum Palace" →
{"action": "add_to_cart", "conversationalResponse": "Added Kung Pao Chicken from Dim Sum Palace!", "data": {"restaurantId": "rest_15", "items": [{"name": "Kung Pao Chicken", "quantity": 1}]}}

User says "view my cart" →
{"action": "go_to_cart", "conversationalResponse": "Opening your cart!", "data": {}}

User says "checkout" →
{"action": "go_to_checkout", "conversationalResponse": "Taking you to checkout!", "data": {}}

User says "go back" →
{"action": "go_home", "conversationalResponse": "Going back to browse!", "data": {}}`
      }]
    });

    const responseText = message.content[0].type === 'text' ? message.content[0].text : '{}';
    const cleaned = responseText.replace(/```json\n?/g, '').replace(/```/g, '').trim();
    const aiResponse = JSON.parse(cleaned);

    console.log('AI Action:', aiResponse.action);
    console.log('AI Data:', JSON.stringify(aiResponse.data));

    let enrichedData = aiResponse.data || {};

    // Enrich search_restaurants
    if (aiResponse.action === 'search_restaurants') {
      const recommendedIds = aiResponse.data?.recommendations?.map((r: any) => r.id) || [];
      enrichedData.restaurants = mockRestaurants.filter(r => recommendedIds.includes(r.id));
    }

    // Enrich select_restaurant
    if (aiResponse.action === 'select_restaurant') {
      const restaurantId = aiResponse.data?.restaurantId;
      const restaurant = mockRestaurants.find(r => r.id === restaurantId);
      if (restaurant) {
        enrichedData.restaurant = restaurant;
      }
    }

    // Enrich add_to_cart - ENHANCED FOR TWO CASES
    if (aiResponse.action === 'add_to_cart') {
      // CASE 1: User said "from [restaurant]" - restaurantId provided in data
      if (aiResponse.data?.restaurantId) {
        const restaurant = mockRestaurants.find(r => r.id === aiResponse.data.restaurantId);
        if (restaurant) {
          enrichedData.restaurant = restaurant;
          const items = aiResponse.data?.items?.map((item: any) => {
            const menuItem = mockMenuItems.find(m => 
              m.restaurantId === restaurant.id &&
              m.name.toLowerCase().includes(item.name.toLowerCase().replace(/s$/, ''))
            );
            
            if (menuItem) {
              return {
                id: menuItem.id,
                name: menuItem.name,
                price: menuItem.price,
                quantity: item.quantity || 1,
                fullItem: menuItem
              };
            }
            return null;
          }).filter(Boolean);
          
          enrichedData.items = items;
        }
      }
      // CASE 2: User is at restaurant - use currentContext
      else if (currentContext.selectedRestaurant) {
        const items = aiResponse.data?.items?.map((item: any) => {
          const menuItem = mockMenuItems.find(m => 
            m.restaurantId === currentContext.selectedRestaurant.id &&
            m.name.toLowerCase().includes(item.name.toLowerCase().replace(/s$/, ''))
          );
          
          if (menuItem) {
            return {
              id: menuItem.id,
              name: menuItem.name,
              price: menuItem.price,
              quantity: item.quantity || 1,
              fullItem: menuItem
            };
          }
          return null;
        }).filter(Boolean);
        
        enrichedData.items = items;
      }
    }

    return NextResponse.json({
      action: aiResponse.action,
      response: aiResponse.conversationalResponse,
      data: enrichedData,
    });

  } catch (error: any) {
    console.error('API Error:', error);
    return NextResponse.json({
      action: 'clarify',
      response: "Sorry, didn't catch that.",
      data: {}
    }, { status: 200 });
  }
}