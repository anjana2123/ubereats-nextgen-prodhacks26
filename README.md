# UberEats Next Gen (Binary Brains)
### BTG ProdHacks 2026 - Product Track

A next-generation food platform built on top of UberEats, submitted for BTG ProdHacks 2026 at Carnegie Mellon University.

We built three features around one core idea - **food is how people connect.**

---

## The Team

- Anjana Ramachandran
- Sanjnaa Sridhar
- Nischay Biligi
- Shashwath Puneshetty

---

## What We Built

**Voice AI** - Talk to UberEats like a friend. Order food, browse menus, apply filters, and checkout entirely hands-free using natural language. Works for any scenario, not just "reorder" or "track order" like existing voice tools.

**FlavorForge** - A social food discovery platform. Take a short quiz about your cuisine preferences, vibe, and music taste. Get a personalised restaurant feed, browse food reels, and connect with people who share your food profile.

**UberFit** - A fitness-integrated meal planner inspired by the myth of Sisyphus. Input your body stats and goals, get a daily AI-generated meal plan tailored to your macros, and log your meals to push the boulder up the hill. Every meal links to either a full recipe or a direct UberEats order.

---

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn
- An Anthropic API key (for Voice AI and UberFit meal generation)

### Installation

Clone the repo:

```bash
git clone git@github.com:anjana2123/ubereats-nextgen-prodhacks26.git
cd ubereats-nextgen-prodhacks26
```

Install dependencies:

```bash
npm install
```

Set up your environment variables. Create a `.env.local` file in the root:

```
ANTHROPIC_API_KEY=your_api_key_here
```

Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Navigating the App

| Route | Feature |
|-------|---------|
| `/landing` | Landing page — start here |
| `/` | Voice AI ordering interface |
| `/flavorforge` | FlavorForge social discovery |
| `/uberfits` | UberFit meal planner |

The best way to experience it is to start at `/landing` and follow the flow from there.

---

## Notes

- All user data is stored in `sessionStorage` - nothing is sent to any external server beyond the Anthropic API for AI generation.
- The Voice AI uses Claude to interpret natural language commands and map them to filters, restaurant selections, and cart actions.
- UberFit uses the Mifflin-St Jeor formula for BMR and TDEE calculations.
- FlavorForge profile data is shared with UberFit so the onboarding pre-fills your dietary preferences if you've already completed one.

---

*Built in 48 hours at BTG ProdHacks 2026, Carnegie Mellon University.*
