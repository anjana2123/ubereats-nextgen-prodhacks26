'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

// ─── Exact same brand tokens as landing page ──────────────────────────────────
const G = '#06c167';
const BK = '#000000';
const WH = '#ffffff';
const LG = '#f6f6f6';
const MG = '#545454';

// ─────────────────────────────────────────────────────────────────────────────
// AI SYSTEM PROMPT
// ─────────────────────────────────────────────────────────────────────────────

const SYSTEM_PROMPT = `You are SisyphusCoach, a precision nutrition AI. Return ONLY valid JSON (no markdown, no backticks):
{
  "quote": "A short motivational statement about the fitness journey. No emojis.",
  "meals": {
    "breakfast": {
      "name": "Meal name (no emojis)",
      "calories": 400, "protein": 30, "carbs": 45, "fats": 10,
      "prepTime": "10 min",
      "cookOption": "Step-by-step cooking instructions. No emojis.",
      "orderOption": "Specific restaurant or dish to order from UberEats. No emojis.",
      "batchFriendly": false,
      "ingredients": ["ingredient1", "ingredient2"]
    },
    "lunch": { "name": "", "calories": 0, "protein": 0, "carbs": 0, "fats": 0, "prepTime": "", "cookOption": "", "orderOption": "", "batchFriendly": false, "ingredients": [] },
    "snack": { "name": "", "calories": 0, "protein": 0, "carbs": 0, "fats": 0, "prepTime": "", "cookOption": "", "orderOption": "", "batchFriendly": false, "ingredients": [] },
    "drink": { "name": "", "calories": 0, "protein": 0, "carbs": 0, "fats": 0, "prepTime": "", "cookOption": "", "orderOption": "", "batchFriendly": false, "ingredients": [] },
    "dinner": { "name": "", "calories": 0, "protein": 0, "carbs": 0, "fats": 0, "prepTime": "", "cookOption": "", "orderOption": "", "batchFriendly": false, "ingredients": [] }
  }
}

HARD RULES:
- No meat/fish/eggs if vegetarian or vegan
- No listed allergens — ever
- No disliked ingredients — ever
- Prioritize liked ingredients
- Never repeat same meal more than twice per week
- Rotate protein sources weekly
- Rotate carb sources weekly
- Vary cuisines daily
- No emojis anywhere in the response`;

const FALLBACK_QUOTES = [
  'The boulder never gets lighter. You get stronger.',
  'The summit is not the goal. The climb is.',
  'Every meal logged is a step upward.',
  'Progress is not always visible. The mountain always knows.',
  'One must imagine Sisyphus well-nourished.',
];

// ─────────────────────────────────────────────────────────────────────────────
// INGREDIENT OPTIONS
// ─────────────────────────────────────────────────────────────────────────────

const INGREDIENT_OPTIONS = [
  { id: 'chicken', label: 'Chicken', category: 'Protein' },
  { id: 'fish', label: 'Fish / Salmon', category: 'Protein' },
  { id: 'eggs', label: 'Eggs', category: 'Protein' },
  { id: 'tofu', label: 'Tofu', category: 'Protein' },
  { id: 'paneer', label: 'Paneer', category: 'Protein' },
  { id: 'yogurt', label: 'Yogurt', category: 'Protein' },
  { id: 'lentils', label: 'Lentils', category: 'Protein' },
  { id: 'chickpeas', label: 'Chickpeas', category: 'Protein' },
  { id: 'beef', label: 'Beef', category: 'Protein' },
  { id: 'shrimp', label: 'Shrimp', category: 'Protein' },
  { id: 'rice', label: 'Rice', category: 'Carbs' },
  { id: 'quinoa', label: 'Quinoa', category: 'Carbs' },
  { id: 'oats', label: 'Oats', category: 'Carbs' },
  { id: 'bread', label: 'Bread', category: 'Carbs' },
  { id: 'pasta', label: 'Pasta', category: 'Carbs' },
  { id: 'potato', label: 'Potato', category: 'Carbs' },
  { id: 'sweet_potato', label: 'Sweet Potato', category: 'Carbs' },
  { id: 'banana', label: 'Banana', category: 'Fruits' },
  { id: 'apple', label: 'Apple', category: 'Fruits' },
  { id: 'berries', label: 'Berries', category: 'Fruits' },
  { id: 'mango', label: 'Mango', category: 'Fruits' },
  { id: 'avocado', label: 'Avocado', category: 'Fruits' },
  { id: 'spinach', label: 'Spinach', category: 'Vegetables' },
  { id: 'broccoli', label: 'Broccoli', category: 'Vegetables' },
  { id: 'tomato', label: 'Tomato', category: 'Vegetables' },
  { id: 'bell_pepper', label: 'Bell Pepper', category: 'Vegetables' },
  { id: 'onion', label: 'Onion', category: 'Vegetables' },
  { id: 'garlic', label: 'Garlic', category: 'Vegetables' },
  { id: 'mushroom', label: 'Mushroom', category: 'Vegetables' },
  { id: 'cheese', label: 'Cheese', category: 'Dairy' },
  { id: 'milk', label: 'Milk', category: 'Dairy' },
  { id: 'nuts', label: 'Nuts', category: 'Fats' },
  { id: 'olive_oil', label: 'Olive Oil', category: 'Fats' },
  { id: 'honey', label: 'Honey', category: 'Sweeteners' },
];

const GOALS = [
  { id: 'lose_weight', label: 'Fat Loss', desc: '−500 kcal deficit' },
  { id: 'gain_muscle', label: 'Muscle Gain', desc: '+350 kcal surplus' },
  { id: 'recomp', label: 'Recomposition', desc: 'Lose fat, build muscle' },
  { id: 'maintain', label: 'Maintain Weight', desc: 'Keep current weight' },
  { id: 'energy', label: 'General Health', desc: 'Feel great daily' },
  { id: 'strength', label: 'Build Strength', desc: '+200 kcal surplus' },
  { id: 'endurance', label: 'Endurance', desc: 'Cardio and stamina' },
];

// ─────────────────────────────────────────────────────────────────────────────
// TYPES
// ─────────────────────────────────────────────────────────────────────────────

interface UserData {
  name: string; age: string; gender: string;
  weight: string; weightUnit: 'kg' | 'lbs';
  height: string; heightUnit: 'cm' | 'ft';
  goals: string[];
  activityLevel: string;
  cookingFrequency: string;
  dietaryStyle: string[];
  allergies: string[];
  likedIngredients: string[];
  dislikedIngredients: string[];
  currentGroceries: string;
  location: string;
}

interface Meal {
  name: string; calories: number; protein: number; carbs: number; fats: number;
  prepTime: string; cookOption: string; orderOption: string;
  batchFriendly: boolean; ingredients: string[];
}

interface MealPlan { breakfast: Meal; lunch: Meal; snack: Meal; drink: Meal; dinner: Meal; }

interface JourneyState {
  currentDay: number; streak: number;
  completedMeals: string[];
  todaysMeals: MealPlan | null;
  todaysQuote: string;
  mealHistory: { day: number; mealType: string; mealName: string; timestamp: string }[];
}

// ─────────────────────────────────────────────────────────────────────────────
// SESSION STORAGE HELPERS
// ─────────────────────────────────────────────────────────────────────────────

const SS_KEY = 'uf_profile';

const ssGet = <T,>(key: string, fallback: T): T => {
  if (typeof window === 'undefined') return fallback;
  try { const v = sessionStorage.getItem(key); return v ? JSON.parse(v) : fallback; }
  catch { return fallback; }
};

const ssSet = (key: string, value: unknown) => {
  if (typeof window === 'undefined') return;
  try { sessionStorage.setItem(key, JSON.stringify(value)); } catch {}
};

const ssRemove = (key: string) => {
  if (typeof window === 'undefined') return;
  try { sessionStorage.removeItem(key); } catch {}
};

// ─────────────────────────────────────────────────────────────────────────────
// SHARED SUB-COMPONENTS (matching landing page visual language)
// ─────────────────────────────────────────────────────────────────────────────

function Tag({ children, color = G }: { children: React.ReactNode; color?: string }) {
  return (
    <div style={{ fontSize: 11, fontWeight: 700, color, letterSpacing: '0.12em', marginBottom: 8 }}>
      {children}
    </div>
  );
}

function Badge({ children, bg = G }: { children: React.ReactNode; bg?: string }) {
  return (
    <div style={{
      display: 'inline-flex', alignItems: 'center',
      background: bg, color: WH,
      fontSize: 10, fontWeight: 800, letterSpacing: '0.08em',
      padding: '4px 10px', borderRadius: 100, marginBottom: 16,
    }}>
      {children}
    </div>
  );
}

function PillButton({
  children, onClick, variant = 'black', disabled = false, style = {}
}: {
  children: React.ReactNode;
  onClick?: () => void;
  variant?: 'black' | 'green' | 'outline' | 'ghost';
  disabled?: boolean;
  style?: React.CSSProperties;
}) {
  const base: React.CSSProperties = {
    display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
    gap: 8, padding: '12px 24px', borderRadius: 100,
    fontSize: 14, fontWeight: 700, cursor: disabled ? 'not-allowed' : 'pointer',
    border: 'none', fontFamily: 'inherit', transition: 'all 0.18s',
    opacity: disabled ? 0.4 : 1,
  };
  const variants: Record<string, React.CSSProperties> = {
    black: { background: BK, color: WH },
    green: { background: G, color: WH, boxShadow: `0 4px 16px ${G}40` },
    outline: { background: WH, color: BK, border: '2px solid #e8e8e8' },
    ghost: { background: 'transparent', color: MG },
  };
  return (
    <button onClick={onClick} disabled={disabled} style={{ ...base, ...variants[variant], ...style }}>
      {children}
    </button>
  );
}

function ChoiceCard({
  selected, onClick, children, style = {}
}: {
  selected: boolean; onClick: () => void; children: React.ReactNode; style?: React.CSSProperties;
}) {
  return (
    <div onClick={onClick} style={{
      border: `2px solid ${selected ? G : '#e8e8e8'}`,
      borderRadius: 16, padding: '16px 18px', cursor: 'pointer',
      background: selected ? `${G}08` : WH,
      transition: 'all 0.15s',
      boxShadow: selected ? `0 0 0 1px ${G}20` : 'none',
      ...style,
    }}>
      {children}
    </div>
  );
}

function IngredientChip({
  label, selected, mode, onClick
}: {
  label: string; selected: boolean; mode: 'like' | 'dislike'; onClick: () => void;
}) {
  const selColor = mode === 'like' ? G : '#e53e3e';
  return (
    <button onClick={onClick} style={{
      padding: '7px 16px', borderRadius: 100,
      border: `2px solid ${selected ? selColor : '#e8e8e8'}`,
      background: selected ? `${selColor}12` : WH,
      color: selected ? selColor : MG,
      fontSize: 13, fontWeight: 600, cursor: 'pointer',
      fontFamily: 'inherit', transition: 'all 0.15s',
    }}>
      {label}
    </button>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// MAIN COMPONENT
// ─────────────────────────────────────────────────────────────────────────────

export default function UberFit() {
  const router = useRouter();

  const [phase, setPhase] = useState<'loading' | 'welcome' | 'onboarding' | 'calculating' | 'journey'>('loading');
  const [step, setStep] = useState(0);
  const [scrolled, setScrolled] = useState(false);

  const defaultUser: UserData = {
    name: '', age: '', gender: '',
    weight: '', weightUnit: 'kg',
    height: '', heightUnit: 'cm',
    goals: [], activityLevel: '', cookingFrequency: '',
    dietaryStyle: [], allergies: [],
    likedIngredients: [], dislikedIngredients: [],
    currentGroceries: '', location: '',
  };

  const [userData, setUserData] = useState<UserData>(defaultUser);
  const [calculated, setCalculated] = useState({ bmi: 0, bmr: 0, dailyCalories: 0, protein: 0, carbs: 0, fats: 0 });
  const [journey, setJourney] = useState<JourneyState>({
    currentDay: 1, streak: 0,
    completedMeals: [],
    todaysMeals: null,
    todaysQuote: FALLBACK_QUOTES[0],
    mealHistory: [],
  });

  const [isLoading, setIsLoading] = useState(false);
  const [completingDay, setCompletingDay] = useState(false);
  const [activeTab, setActiveTab] = useState<'meals' | 'stats' | 'grocery'>('meals');
  const [recipeModal, setRecipeModal] = useState<{ mealType: string; meal: Meal } | null>(null);
  const [showCheckpoint, setShowCheckpoint] = useState(false);
  const [showTreat, setShowTreat] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', fn);
    return () => window.removeEventListener('scroll', fn);
  }, []);

  useEffect(() => {
    const saved = ssGet<{ userData: UserData; calculated: typeof calculated; journey: JourneyState } | null>(SS_KEY, null);
    if (saved?.userData?.name && saved?.userData?.goals?.length) {
      setUserData(saved.userData);
      setCalculated(saved.calculated);
      setJourney(saved.journey);
      setPhase('journey');
    } else {
      setPhase('welcome');
    }
  }, []);

  const saveSession = (ud: UserData, calc: typeof calculated, j: JourneyState) => {
    ssSet(SS_KEY, { userData: ud, calculated: calc, journey: j });
    ssSet('ub_dietary', { dietaryStyle: ud.dietaryStyle, allergies: ud.allergies, likedIngredients: ud.likedIngredients });
  };

  // ─────────────────────────────────────────────────────────────────────────
  // CALCULATIONS (Mifflin-St Jeor)
  // ─────────────────────────────────────────────────────────────────────────

  const toKg = (val: string, unit: string) => unit === 'lbs' ? parseFloat(val) * 0.453592 : parseFloat(val);
  const toCm = (val: string, unit: string) => unit === 'ft' ? parseFloat(val) * 30.48 : parseFloat(val);

  const calcAll = () => {
    const wKg = toKg(userData.weight, userData.weightUnit);
    const hCm = toCm(userData.height, userData.heightUnit);
    const age = parseFloat(userData.age);
    const base = 10 * wKg + 6.25 * hCm - 5 * age;
    const bmr = userData.gender === 'male' ? base + 5 : userData.gender === 'female' ? base - 161 : base - 78;
    const mult: Record<string, number> = { sedentary: 1.2, light: 1.375, moderate: 1.55, active: 1.725, very_active: 1.9 };
    const adj: Record<string, number> = { lose_weight: -500, gain_muscle: 350, recomp: -200, maintain: 0, energy: 0, strength: 200, endurance: 300 };
    let totalAdj = 0;
    if (userData.goals.length > 0) { userData.goals.forEach(g => { totalAdj += (adj[g] || 0); }); totalAdj = Math.round(totalAdj / userData.goals.length); }
    const tdee = bmr * (mult[userData.activityLevel] || 1.2);
    const dailyCalories = Math.round(tdee + totalAdj);
    const actProt: Record<string, number> = { sedentary: 0.9, light: 1.1, moderate: 1.4, active: 1.6, very_active: 1.9 };
    const goalBoost = (userData.goals.includes('gain_muscle') || userData.goals.includes('strength')) ? 0.3 : 0;
    const protein = Math.round(wKg * ((actProt[userData.activityLevel] || 1.2) + goalBoost));
    const fats = Math.round((dailyCalories * 0.28) / 9);
    const carbs = Math.round((dailyCalories - protein * 4 - fats * 9) / 4);
    const bmi = parseFloat((wKg / Math.pow(hCm / 100, 2)).toFixed(1));
    return { bmi, bmr: Math.round(bmr), dailyCalories, protein, carbs, fats };
  };

  const getBMILabel = (bmi: number) => {
    if (bmi < 18.5) return { label: 'Underweight', color: '#276ef1' };
    if (bmi < 25) return { label: 'Healthy', color: G };
    if (bmi < 30) return { label: 'Overweight', color: '#f5a623' };
    return { label: 'Obese', color: '#e53e3e' };
  };

  // ─────────────────────────────────────────────────────────────────────────
  // FALLBACK MEALS
  // ─────────────────────────────────────────────────────────────────────────

  const getFallbackMeals = (calcs: typeof calculated): MealPlan => ({
    breakfast: { name: 'Greek Yogurt Parfait', calories: Math.round(calcs.dailyCalories * 0.22), protein: Math.round(calcs.protein * 0.20), carbs: 38, fats: 7, prepTime: '5 min', cookOption: 'Layer Greek yogurt with fresh berries, granola, and a drizzle of honey. Top with chia seeds.', orderOption: 'Acai bowl or yogurt parfait from a local cafe on UberEats', batchFriendly: false, ingredients: ['yogurt', 'berries', 'oats', 'honey'] },
    lunch: { name: 'Quinoa Power Bowl', calories: Math.round(calcs.dailyCalories * 0.32), protein: Math.round(calcs.protein * 0.30), carbs: 55, fats: 14, prepTime: '20 min', cookOption: 'Cook quinoa. Top with roasted vegetables, chickpeas, avocado, tahini-lemon dressing.', orderOption: 'Grain bowl or harvest bowl from a salad chain on UberEats', batchFriendly: true, ingredients: ['quinoa', 'chickpeas', 'avocado', 'tomato'] },
    snack: { name: 'Protein Smoothie', calories: Math.round(calcs.dailyCalories * 0.10), protein: Math.round(calcs.protein * 0.18), carbs: 20, fats: 4, prepTime: '5 min', cookOption: 'Blend: 1 banana, 1 scoop protein powder, 1 cup almond milk, 1 tablespoon peanut butter.', orderOption: 'Protein smoothie from a juice bar on UberEats', batchFriendly: false, ingredients: ['banana', 'milk', 'nuts'] },
    drink: { name: 'Lemon Ginger Water', calories: 15, protein: 0, carbs: 4, fats: 0, prepTime: '2 min', cookOption: 'Add lemon slices, ginger, and mint to 2L water. Sip throughout the day.', orderOption: 'Coconut water or herbal tea from a convenience store on UberEats', batchFriendly: false, ingredients: [] },
    dinner: { name: 'Baked Salmon with Sweet Potato', calories: Math.round(calcs.dailyCalories * 0.33), protein: Math.round(calcs.protein * 0.32), carbs: 48, fats: 18, prepTime: '30 min', cookOption: 'Season salmon with lemon, garlic, dill. Bake at 400F for 15 min. Roast sweet potato wedges with olive oil at the same time.', orderOption: 'Grilled salmon plate or seafood bowl from a healthy restaurant on UberEats', batchFriendly: true, ingredients: ['fish', 'sweet_potato', 'broccoli', 'garlic'] },
  });

  // ─────────────────────────────────────────────────────────────────────────
  // AI MEAL GENERATION
  // ─────────────────────────────────────────────────────────────────────────

  const generateMeals = async (calcs: typeof calculated, dayNum: number, journeyState: JourneyState) => {
    setIsLoading(true);
    const recentMeals = journeyState.mealHistory.filter(m => m.day > dayNum - 7).map(m => m.mealName);
    const mealCounts = (() => { const c: Record<string, number> = {}; recentMeals.forEach(n => { c[n] = (c[n] || 0) + 1; }); return c; })();

    const ctx = `
User: ${userData.name}, Age: ${userData.age}, Gender: ${userData.gender}
Goals: ${userData.goals.join(', ')}
Activity: ${userData.activityLevel}, Cooking: ${userData.cookingFrequency}
Location: ${userData.location || 'not specified'}
Dietary style: ${userData.dietaryStyle.join(', ') || 'omnivore'}
Allergies (never include): ${userData.allergies.join(', ') || 'none'}
Liked ingredients (prioritize): ${userData.likedIngredients.join(', ') || 'not specified'}
Disliked ingredients (never include): ${userData.dislikedIngredients.join(', ') || 'none'}
Pantry: ${userData.currentGroceries || 'not specified'}
Daily target: ${calcs.dailyCalories} kcal, ${calcs.protein}g protein
Day ${dayNum}. Recent meals (do not repeat): ${recentMeals.join(', ')}
Meal frequency: ${JSON.stringify(mealCounts)}
Return only JSON. No emojis anywhere.`;

    try {
      const res = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ model: 'claude-sonnet-4-20250514', max_tokens: 1500, system: SYSTEM_PROMPT, messages: [{ role: 'user', content: ctx }] }),
      });
      const data = await res.json();
      const text = data.content?.map((b: { text?: string }) => b.text || '').join('') || '';
      const clean = text.replace(/```json|```/gi, '').trim();
      const parsed = JSON.parse(clean);
      return { meals: parsed.meals as MealPlan, quote: parsed.quote || FALLBACK_QUOTES[dayNum % FALLBACK_QUOTES.length] };
    } catch {
      return { meals: getFallbackMeals(calcs), quote: FALLBACK_QUOTES[dayNum % FALLBACK_QUOTES.length] };
    } finally {
      setIsLoading(false);
    }
  };

  // ─────────────────────────────────────────────────────────────────────────
  // JOURNEY MANAGEMENT
  // ─────────────────────────────────────────────────────────────────────────

  const finishOnboarding = async () => {
    setPhase('calculating');
    const calcs = calcAll();
    setCalculated(calcs);
    const initJourney: JourneyState = { currentDay: 1, streak: 0, completedMeals: [], todaysMeals: null, todaysQuote: FALLBACK_QUOTES[0], mealHistory: [] };
    const { meals, quote } = await generateMeals(calcs, 1, initJourney);
    const newJourney = { ...initJourney, todaysMeals: meals, todaysQuote: quote };
    setJourney(newJourney);
    saveSession(userData, calcs, newJourney);
    setPhase('journey');
  };

  const logMeal = (mealType: string) => {
    const meal = journey.todaysMeals?.[mealType as keyof MealPlan];
    if (!meal) return;
    setJourney(prev => {
      const updated = { ...prev, completedMeals: [...prev.completedMeals, mealType], mealHistory: [...prev.mealHistory, { day: prev.currentDay, mealType, mealName: meal.name, timestamp: new Date().toISOString() }] };
      saveSession(userData, calculated, updated);
      return updated;
    });
  };

  const canCompleteDay = () => ['breakfast', 'lunch', 'dinner'].every(m => journey.completedMeals.includes(m));

  const completeDay = async () => {
    if (!canCompleteDay()) return;
    setCompletingDay(true);
    const newDay = journey.currentDay + 1;
    const isWeek = newDay % 7 === 0;
    const isCheckpoint = newDay % 30 === 0;
    const transitJourney = { ...journey, currentDay: newDay, streak: journey.streak + 1, completedMeals: [], todaysMeals: null };
    setJourney(transitJourney);
    if (isCheckpoint) setShowCheckpoint(true);
    else if (isWeek) setShowTreat(true);
    const { meals, quote } = await generateMeals(calculated, newDay, transitJourney);
    const finalJourney = { ...transitJourney, todaysMeals: meals, todaysQuote: quote };
    setJourney(finalJourney);
    saveSession(userData, calculated, finalJourney);
    setCompletingDay(false);
  };

  const handleReset = () => {
    ssRemove(SS_KEY); ssRemove('ub_dietary');
    setUserData(defaultUser);
    setJourney({ currentDay: 1, streak: 0, completedMeals: [], todaysMeals: null, todaysQuote: FALLBACK_QUOTES[0], mealHistory: [] });
    setStep(0); setPhase('welcome');
  };

  // ─────────────────────────────────────────────────────────────────────────
  // MOUNTAIN HELPERS
  // ─────────────────────────────────────────────────────────────────────────

  const mountainProgress = () => {
    const dayOnCycle = ((journey.currentDay - 1) % 30);
    const mealBonus = journey.todaysMeals ? (journey.completedMeals.length / 5) * (1 / 30) : 0;
    return Math.min((dayOnCycle / 30 + mealBonus) * 100, 99);
  };

  const mealProgress = () => {
    if (!journey.todaysMeals) return 0;
    return (journey.completedMeals.length / Object.keys(journey.todaysMeals).length) * 100;
  };

  const level = Math.floor((journey.currentDay - 1) / 30) + 1;

  // ─────────────────────────────────────────────────────────────────────────
  // ONBOARDING STEPS
  // ─────────────────────────────────────────────────────────────────────────

  const steps = [
    {
      tag: 'GETTING STARTED', title: `What's your name?`, sub: 'This is the beginning of your journey.',
      content: (
        <div style={{ maxWidth: 480 }}>
          <input type="text" value={userData.name} placeholder="Your name" onChange={e => setUserData(p => ({ ...p, name: e.target.value }))} onKeyDown={e => e.key === 'Enter' && userData.name && setStep(s => s + 1)} autoFocus style={inputStyle} />
        </div>
      ),
      valid: () => userData.name.trim().length > 0,
    },
    {
      tag: 'ABOUT YOU', title: 'Age and biological sex', sub: 'Used only for metabolic calculations.',
      content: (
        <div style={{ maxWidth: 480 }}>
          <input type="number" value={userData.age} placeholder="Your age" onChange={e => setUserData(p => ({ ...p, age: e.target.value }))} style={{ ...inputStyle, marginBottom: 20 }} />
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12 }}>
            {[['male', 'Male'], ['female', 'Female'], ['other', 'Non-binary / Other']].map(([v, l]) => (
              <ChoiceCard key={v} selected={userData.gender === v} onClick={() => setUserData(p => ({ ...p, gender: v }))}>
                <div style={{ fontSize: 14, fontWeight: 700, color: userData.gender === v ? G : BK }}>{l}</div>
              </ChoiceCard>
            ))}
          </div>
        </div>
      ),
      valid: () => userData.age !== '' && userData.gender !== '',
    },
    {
      tag: 'BODY METRICS', title: 'Weight and height', sub: 'Determines your precise calorie needs.',
      content: (
        <div style={{ maxWidth: 480 }}>
          <div style={{ display: 'flex', gap: 12, marginBottom: 20 }}>
            <input type="number" value={userData.weight} placeholder="Weight" onChange={e => setUserData(p => ({ ...p, weight: e.target.value }))} style={{ ...inputStyle, flex: 1 }} />
            <div style={{ display: 'flex', border: '2px solid #e8e8e8', borderRadius: 100, overflow: 'hidden', flexShrink: 0 }}>
              {(['kg', 'lbs'] as const).map(u => (
                <button key={u} onClick={() => setUserData(p => ({ ...p, weightUnit: u }))} style={{ padding: '12px 18px', border: 'none', cursor: 'pointer', fontFamily: 'inherit', fontSize: 13, fontWeight: 700, background: userData.weightUnit === u ? BK : WH, color: userData.weightUnit === u ? WH : MG, transition: 'all 0.15s' }}>{u}</button>
              ))}
            </div>
          </div>
          <div style={{ display: 'flex', gap: 12 }}>
            <input type="number" value={userData.height} placeholder="Height" onChange={e => setUserData(p => ({ ...p, height: e.target.value }))} style={{ ...inputStyle, flex: 1 }} />
            <div style={{ display: 'flex', border: '2px solid #e8e8e8', borderRadius: 100, overflow: 'hidden', flexShrink: 0 }}>
              {(['cm', 'ft'] as const).map(u => (
                <button key={u} onClick={() => setUserData(p => ({ ...p, heightUnit: u }))} style={{ padding: '12px 18px', border: 'none', cursor: 'pointer', fontFamily: 'inherit', fontSize: 13, fontWeight: 700, background: userData.heightUnit === u ? BK : WH, color: userData.heightUnit === u ? WH : MG, transition: 'all 0.15s' }}>{u}</button>
              ))}
            </div>
          </div>
        </div>
      ),
      valid: () => userData.weight !== '' && userData.height !== '',
    },
    {
      tag: 'YOUR GOALS', title: 'What are you training for?', sub: 'Select all that apply.',
      content: (
        <div style={{ maxWidth: 560, display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))', gap: 12 }}>
          {GOALS.map(g => {
            const sel = userData.goals.includes(g.id);
            return (
              <ChoiceCard key={g.id} selected={sel} onClick={() => setUserData(p => ({ ...p, goals: sel ? p.goals.filter(x => x !== g.id) : [...p.goals, g.id] }))}>
                <div style={{ fontSize: 14, fontWeight: 700, color: sel ? G : BK, marginBottom: 4 }}>{g.label}</div>
                <div style={{ fontSize: 12, color: MG }}>{g.desc}</div>
              </ChoiceCard>
            );
          })}
        </div>
      ),
      valid: () => userData.goals.length > 0,
    },
    {
      tag: 'LIFESTYLE', title: 'Activity and cooking habits', sub: 'Shapes your calorie multiplier and meal complexity.',
      content: (
        <div style={{ maxWidth: 560 }}>
          <div style={{ fontSize: 12, fontWeight: 700, color: MG, letterSpacing: '0.08em', marginBottom: 12 }}>ACTIVITY LEVEL</div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(150px, 1fr))', gap: 10, marginBottom: 28 }}>
            {[
              { v: 'sedentary', l: 'Sedentary', d: 'Desk job, minimal movement' },
              { v: 'light', l: 'Light', d: '1–3 days / week' },
              { v: 'moderate', l: 'Moderate', d: '3–5 days / week' },
              { v: 'active', l: 'Active', d: '6–7 days / week' },
              { v: 'very_active', l: 'Athlete', d: 'Physical job + daily training' },
            ].map(o => (
              <ChoiceCard key={o.v} selected={userData.activityLevel === o.v} onClick={() => setUserData(p => ({ ...p, activityLevel: o.v }))}>
                <div style={{ fontSize: 14, fontWeight: 700, color: userData.activityLevel === o.v ? G : BK, marginBottom: 4 }}>{o.l}</div>
                <div style={{ fontSize: 12, color: MG }}>{o.d}</div>
              </ChoiceCard>
            ))}
          </div>
          <div style={{ fontSize: 12, fontWeight: 700, color: MG, letterSpacing: '0.08em', marginBottom: 12 }}>COOKING FREQUENCY</div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 10 }}>
            {[
              { v: 'never', l: 'Rarely cook', d: 'Prefer quick meals or delivery' },
              { v: 'sometimes', l: 'Sometimes', d: '2–4 times per week' },
              { v: 'often', l: 'Often', d: 'Most days' },
              { v: 'always', l: 'Daily cook', d: 'Fresh meals every day' },
            ].map(o => (
              <ChoiceCard key={o.v} selected={userData.cookingFrequency === o.v} onClick={() => setUserData(p => ({ ...p, cookingFrequency: o.v }))}>
                <div style={{ fontSize: 14, fontWeight: 700, color: userData.cookingFrequency === o.v ? G : BK, marginBottom: 4 }}>{o.l}</div>
                <div style={{ fontSize: 12, color: MG }}>{o.d}</div>
              </ChoiceCard>
            ))}
          </div>
        </div>
      ),
      valid: () => userData.activityLevel !== '' && userData.cookingFrequency !== '',
    },
    {
      tag: 'INGREDIENTS', title: 'What do you enjoy eating?', sub: 'These will be prioritized in your meal plans.',
      content: (
        <div style={{ maxWidth: 600 }}>
          {Array.from(new Set(INGREDIENT_OPTIONS.map(i => i.category))).map(cat => (
            <div key={cat} style={{ marginBottom: 20 }}>
              <div style={{ fontSize: 11, fontWeight: 700, color: MG, letterSpacing: '0.1em', marginBottom: 10, textTransform: 'uppercase' }}>{cat}</div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                {INGREDIENT_OPTIONS.filter(i => i.category === cat).map(ing => (
                  <IngredientChip key={ing.id} label={ing.label} mode="like"
                    selected={userData.likedIngredients.includes(ing.id)}
                    onClick={() => setUserData(p => ({
                      ...p,
                      likedIngredients: p.likedIngredients.includes(ing.id) ? p.likedIngredients.filter(x => x !== ing.id) : [...p.likedIngredients, ing.id],
                      dislikedIngredients: p.dislikedIngredients.filter(x => x !== ing.id),
                    }))}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      ),
      valid: () => true,
    },
    {
      tag: 'RESTRICTIONS', title: 'Anything to avoid?', sub: 'These are absolute — never violated.',
      content: (
        <div style={{ maxWidth: 560 }}>
          <div style={{ fontSize: 12, fontWeight: 700, color: MG, letterSpacing: '0.08em', marginBottom: 12 }}>DIETARY STYLE</div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 28 }}>
            {['omnivore', 'vegetarian', 'vegan', 'pescatarian', 'keto', 'low-carb', 'gluten-free', 'dairy-free', 'halal'].map(d => {
              const sel = userData.dietaryStyle.includes(d);
              return (
                <button key={d} onClick={() => setUserData(p => ({ ...p, dietaryStyle: sel ? p.dietaryStyle.filter(x => x !== d) : [...p.dietaryStyle, d] }))}
                  style={{ padding: '8px 18px', borderRadius: 100, border: `2px solid ${sel ? G : '#e8e8e8'}`, background: sel ? `${G}12` : WH, color: sel ? G : MG, fontSize: 13, fontWeight: 700, cursor: 'pointer', fontFamily: 'inherit', transition: 'all 0.15s', textTransform: 'capitalize' }}>
                  {d}
                </button>
              );
            })}
          </div>
          <div style={{ fontSize: 12, fontWeight: 700, color: MG, letterSpacing: '0.08em', marginBottom: 12 }}>ALLERGIES</div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            {['nuts', 'dairy', 'eggs', 'soy', 'gluten', 'shellfish', 'fish', 'none'].map(a => {
              const sel = userData.allergies.includes(a);
              return (
                <button key={a} onClick={() => setUserData(p => ({ ...p, allergies: sel ? p.allergies.filter(x => x !== a) : [...p.allergies, a] }))}
                  style={{ padding: '8px 18px', borderRadius: 100, border: `2px solid ${sel ? '#e53e3e' : '#e8e8e8'}`, background: sel ? 'rgba(229,62,62,0.08)' : WH, color: sel ? '#e53e3e' : MG, fontSize: 13, fontWeight: 700, cursor: 'pointer', fontFamily: 'inherit', transition: 'all 0.15s', textTransform: 'capitalize' }}>
                  {a}
                </button>
              );
            })}
          </div>
        </div>
      ),
      valid: () => true,
    },
    {
      tag: 'LOCATION', title: 'Where are you based?', sub: 'We tailor restaurant suggestions and grocery lists to your area.',
      content: (
        <div style={{ maxWidth: 480 }}>
          <input type="text" value={userData.location} placeholder="City or country (e.g. Pittsburgh, PA)" onChange={e => setUserData(p => ({ ...p, location: e.target.value }))} style={{ ...inputStyle, marginBottom: 16 }} />
          <textarea value={userData.currentGroceries} placeholder="What is already in your fridge or pantry? (e.g. eggs, rice, spinach, olive oil)" onChange={e => setUserData(p => ({ ...p, currentGroceries: e.target.value }))} style={{ ...textareaStyle }} />
        </div>
      ),
      valid: () => true,
    },
  ];

  const currentStepData = steps[step];
  const isLastStep = step === steps.length - 1;

  // ─────────────────────────────────────────────────────────────────────────
  // NAV COMPONENT (shared across all phases within journey)
  // ─────────────────────────────────────────────────────────────────────────

  const Navbar = ({ showBack = false }: { showBack?: boolean }) => (
    <nav style={{
      position: 'sticky', top: 0, zIndex: 100,
      background: scrolled ? 'rgba(255,255,255,0.95)' : WH,
      backdropFilter: scrolled ? 'blur(12px)' : 'none',
      borderBottom: '1px solid #f0f0f0',
      transition: 'all 0.3s',
      padding: '0 32px', height: 64,
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      fontFamily: "'UberMove', 'UberMoveText', -apple-system, BlinkMacSystemFont, 'Helvetica Neue', Arial, sans-serif",
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
        {showBack && (
          <Link href="/landing" style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 13, fontWeight: 600, color: MG, textDecoration: 'none', padding: '6px 0' }}>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M10 3L5 8l5 5" stroke={MG} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            Home
          </Link>
        )}
        <div style={{ display: 'flex', alignItems: 'center', gap: 0 }}>
          <span style={{ fontSize: 20, fontWeight: 900, color: BK, letterSpacing: '-0.5px' }}>Uber</span>
          <span style={{ fontSize: 20, fontWeight: 900, color: G, letterSpacing: '-0.5px' }}>Fit</span>
          <span style={{ marginLeft: 8, fontSize: 10, fontWeight: 700, color: G, background: `${G}15`, padding: '3px 8px', borderRadius: 100, letterSpacing: '0.08em' }}>
            WELLNESS
          </span>
        </div>
      </div>
      {phase === 'journey' && (
        <div style={{ display: 'flex', gap: 28, alignItems: 'center' }}>
          {[{ l: 'Level', v: level, accent: '#f5a623' }, { l: 'Day', v: journey.currentDay }, { l: 'Streak', v: journey.streak }].map(s => (
            <div key={s.l} style={{ textAlign: 'center' }}>
              <div style={{ fontSize: 11, color: MG, fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase' }}>{s.l}</div>
              <div style={{ fontSize: 18, fontWeight: 900, color: s.accent || BK, letterSpacing: '-0.5px' }}>{s.v}</div>
            </div>
          ))}
        </div>
      )}
    </nav>
  );

  // ─────────────────────────────────────────────────────────────────────────
  // RENDER PHASES
  // ─────────────────────────────────────────────────────────────────────────

  if (phase === 'loading') {
    return (
      <div style={{ minHeight: '100vh', background: WH, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: "'UberMove', 'UberMoveText', -apple-system, sans-serif" }}>
        <div style={{ textAlign: 'center' }}>
          <div style={{ width: 36, height: 36, border: `3px solid ${LG}`, borderTopColor: G, borderRadius: '50%', animation: 'spin 0.8s linear infinite', margin: '0 auto 16px' }} />
          <div style={{ fontSize: 14, color: MG }}>Loading</div>
        </div>
        <style>{`@keyframes spin{to{transform:rotate(360deg)}}`}</style>
      </div>
    );
  }

  // ── WELCOME ──
  if (phase === 'welcome') {
    return (
      <div style={{ minHeight: '100vh', background: WH, fontFamily: "'UberMove', 'UberMoveText', -apple-system, BlinkMacSystemFont, 'Helvetica Neue', Arial, sans-serif" }}>
        <style>{baseStyles}</style>
        <Navbar showBack />

        {/* Hero section */}
        <section style={{ padding: '80px 32px 60px', maxWidth: 800, margin: '0 auto', textAlign: 'center' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: `${G}12`, border: `1px solid ${G}30`, padding: '8px 18px', borderRadius: 100, marginBottom: 32 }}>
            <span style={{ width: 7, height: 7, borderRadius: '50%', background: G, display: 'inline-block' }}/>
            <span style={{ fontSize: 13, fontWeight: 600, color: G, letterSpacing: '0.04em' }}>AI-Powered Nutrition Planning</span>
          </div>

          <h1 style={{ fontSize: 'clamp(40px, 7vw, 72px)', fontWeight: 900, color: BK, lineHeight: 1.05, letterSpacing: '-2px', marginBottom: 20 }}>
            Eat right.<br />
            <span style={{ color: G, background: `linear-gradient(135deg, #06c167, #04a857)`, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
              Push forward.
            </span>
          </h1>

          <p style={{ fontSize: 18, color: MG, lineHeight: 1.65, maxWidth: 500, margin: '0 auto 16px' }}>
            Precision meal planning built around your goals, your ingredients, and your life.
          </p>
          <p style={{ fontSize: 14, color: '#999', lineHeight: 1.6, maxWidth: 440, margin: '0 auto 48px', fontStyle: 'italic' }}>
            "One must imagine Sisyphus well-nourished."
          </p>

          <PillButton variant="green" onClick={() => setPhase('onboarding')} style={{ padding: '16px 44px', fontSize: 16 }}>
            Begin Your Journey
          </PillButton>

          <div style={{ marginTop: 64, borderTop: '1px solid #f0f0f0', paddingTop: 48, display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 0 }}>
            {[
              { v: 'AI', l: 'Generated meal plans' },
              { v: '5', l: 'Meals per day' },
              { v: '30', l: 'Day journey cycles' },
            ].map((s, i) => (
              <div key={s.l} style={{ padding: '0 24px', borderRight: i < 2 ? '1px solid #f0f0f0' : 'none', textAlign: 'center' }}>
                <div style={{ fontSize: 36, fontWeight: 900, color: BK, letterSpacing: '-1px' }}>{s.v}</div>
                <div style={{ fontSize: 12, color: '#999', fontWeight: 500, marginTop: 4 }}>{s.l}</div>
              </div>
            ))}
          </div>
        </section>

        {/* Three feature callouts */}
        <section style={{ padding: '0 32px 80px', maxWidth: 1000, margin: '0 auto' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 20 }}>
            {[
              { tag: 'PLANNING', title: 'Precision macros', body: 'Mifflin-St Jeor BMR formula. TDEE adjusted per your activity and goals. Protein targets per kg of bodyweight.' },
              { tag: 'VARIETY', title: 'Intelligent meal rotation', body: 'AI tracks your last 7 days of meals. Never repeats the same dish. Rotates proteins, carbs, and cuisines weekly.' },
              { tag: 'DELIVERY', title: 'Cook or order', body: 'Every meal comes with a home recipe and a specific UberEats order suggestion. Your choice, every time.' },
            ].map(c => (
              <div key={c.tag} style={{ background: WH, border: '2px solid #e8e8e8', borderRadius: 20, padding: '28px 24px' }}>
                <div style={{ fontSize: 11, fontWeight: 700, color: G, letterSpacing: '0.12em', marginBottom: 10 }}>{c.tag}</div>
                <div style={{ fontSize: 18, fontWeight: 900, color: BK, marginBottom: 10, letterSpacing: '-0.3px' }}>{c.title}</div>
                <p style={{ fontSize: 14, color: MG, lineHeight: 1.6, margin: 0 }}>{c.body}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Black CTA strip */}
        <section style={{ background: BK, padding: '60px 32px', textAlign: 'center' }}>
          <div style={{ maxWidth: 600, margin: '0 auto' }}>
            <div style={{ fontSize: 12, fontWeight: 700, color: G, letterSpacing: '0.12em', marginBottom: 16 }}>YOUR JOURNEY STARTS NOW</div>
            <h2 style={{ fontSize: 'clamp(28px, 4vw, 44px)', fontWeight: 900, color: WH, letterSpacing: '-1.5px', lineHeight: 1.1, marginBottom: 32 }}>
              The boulder never gets lighter.<br /><span style={{ color: G }}>You get stronger.</span>
            </h2>
            <PillButton variant="green" onClick={() => setPhase('onboarding')} style={{ padding: '16px 44px', fontSize: 16 }}>
              Get My Meal Plan
            </PillButton>
          </div>
        </section>
      </div>
    );
  }

  // ── ONBOARDING ──
  if (phase === 'onboarding') {
    return (
      <div style={{ minHeight: '100vh', background: WH, fontFamily: "'UberMove', 'UberMoveText', -apple-system, BlinkMacSystemFont, 'Helvetica Neue', Arial, sans-serif", display: 'flex', flexDirection: 'column' }}>
        <style>{baseStyles}</style>

        {/* Top bar */}
        <div style={{ padding: '0 32px', borderBottom: '1px solid #f0f0f0', height: 64, display: 'flex', alignItems: 'center', justifyContent: 'space-between', position: 'sticky', top: 0, background: WH, zIndex: 100 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 0 }}>
            <span style={{ fontSize: 20, fontWeight: 900, color: BK }}>Uber</span>
            <span style={{ fontSize: 20, fontWeight: 900, color: G }}>Fit</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            <span style={{ fontSize: 13, color: MG, fontWeight: 500 }}>{step + 1} of {steps.length}</span>
            {/* Progress dots */}
            <div style={{ display: 'flex', gap: 4 }}>
              {steps.map((_, i) => (
                <div key={i} style={{ width: i === step ? 20 : 6, height: 6, borderRadius: 3, background: i <= step ? G : '#e8e8e8', transition: 'all 0.2s' }} />
              ))}
            </div>
          </div>
        </div>

        {/* Content */}
        <div style={{ flex: 1, padding: '48px 32px 140px', overflowY: 'auto', maxWidth: 740, width: '100%', margin: '0 auto', boxSizing: 'border-box' }}>
          <AnimatePresence mode="wait">
            <motion.div key={step} initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -24 }} transition={{ duration: 0.18 }}>
              <Tag color={G}>{currentStepData.tag}</Tag>
              <h2 style={{ fontSize: 'clamp(24px, 4vw, 40px)', fontWeight: 900, color: BK, letterSpacing: '-1px', marginBottom: 8, lineHeight: 1.1 }}>
                {currentStepData.title}
              </h2>
              {currentStepData.sub && <p style={{ fontSize: 15, color: MG, marginBottom: 32, lineHeight: 1.55 }}>{currentStepData.sub}</p>}
              {currentStepData.content}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Bottom nav */}
        <div style={{ position: 'fixed', bottom: 0, left: 0, right: 0, background: WH, borderTop: '1px solid #f0f0f0', padding: '16px 32px' }}>
          <div style={{ maxWidth: 740, margin: '0 auto', display: 'flex', gap: 12, alignItems: 'center' }}>
            {step > 0 && (
              <PillButton variant="outline" onClick={() => setStep(s => s - 1)} style={{ flexShrink: 0 }}>
                Back
              </PillButton>
            )}
            <PillButton
              variant="black"
              disabled={!currentStepData.valid()}
              onClick={() => isLastStep ? finishOnboarding() : setStep(s => s + 1)}
              style={{ flex: 1, padding: '14px 24px' }}
            >
              {isLastStep ? 'Generate My Plan' : 'Continue'}
              {!isLastStep && (
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M6 3l5 5-5 5" stroke={WH} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              )}
            </PillButton>
          </div>
        </div>
      </div>
    );
  }

  // ── CALCULATING ──
  if (phase === 'calculating') {
    return (
      <div style={{ minHeight: '100vh', background: BK, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: 40, textAlign: 'center', fontFamily: "'UberMove', 'UberMoveText', -apple-system, BlinkMacSystemFont, 'Helvetica Neue', Arial, sans-serif" }}>
        <style>{`@keyframes spin{to{transform:rotate(360deg)}}`}</style>
        <div style={{ width: 48, height: 48, border: `3px solid #222`, borderTopColor: G, borderRadius: '50%', animation: 'spin 0.9s linear infinite', marginBottom: 36 }} />
        <div style={{ fontSize: 12, fontWeight: 700, color: G, letterSpacing: '0.12em', marginBottom: 16 }}>CALCULATING</div>
        <h2 style={{ fontSize: 32, fontWeight: 900, color: WH, letterSpacing: '-1px', marginBottom: 12 }}>Building your journey</h2>
        <p style={{ color: MG, fontSize: 16, marginBottom: 48, lineHeight: 1.6 }}>Computing macros and generating your first AI meal plan</p>
        {calculated.dailyCalories > 0 && (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 12, maxWidth: 360, width: '100%' }}>
            {[
              { l: 'DAILY TARGET', v: `${calculated.dailyCalories} kcal`, c: G },
              { l: 'DAILY PROTEIN', v: `${calculated.protein}g`, c: '#f5a623' },
              { l: 'BMI', v: String(calculated.bmi), c: '#276ef1' },
              { l: 'RESTING BMR', v: `${calculated.bmr} kcal`, c: MG },
            ].map(s => (
              <motion.div key={s.l} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
                style={{ background: '#111', borderRadius: 16, padding: 20, border: '1px solid #1a1a1a', textAlign: 'left' }}>
                <div style={{ fontSize: 10, color: '#444', marginBottom: 6, letterSpacing: '0.1em', fontWeight: 700 }}>{s.l}</div>
                <div style={{ fontSize: 24, fontWeight: 900, color: s.c, letterSpacing: '-0.5px' }}>{s.v}</div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    );
  }

  // ─────────────────────────────────────────────────────────────────────────
  // JOURNEY VIEW (main app)
  // ─────────────────────────────────────────────────────────────────────────

  const mp = mountainProgress();

  return (
    <div style={{ minHeight: '100vh', background: LG, fontFamily: "'UberMove', 'UberMoveText', -apple-system, BlinkMacSystemFont, 'Helvetica Neue', Arial, sans-serif" }}>
      <style>{baseStyles}</style>
      <Navbar showBack />

      <main style={{ maxWidth: 900, margin: '0 auto', padding: '24px 16px 64px' }}>

        {/* Quote bar */}
        {journey.todaysQuote && (
          <motion.div key={journey.todaysQuote} initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }}
            style={{ background: BK, borderRadius: 16, padding: '16px 24px', marginBottom: 16, display: 'flex', alignItems: 'center', gap: 16 }}>
            <div style={{ width: 3, background: G, borderRadius: 2, alignSelf: 'stretch', flexShrink: 0 }} />
            <div>
              <p style={{ color: WH, fontSize: 14, fontStyle: 'italic', lineHeight: 1.65, marginBottom: 4 }}>"{journey.todaysQuote}"</p>
              <p style={{ color: G, fontSize: 10, fontWeight: 800, letterSpacing: '0.1em' }}>SISYPHUSCOACH</p>
            </div>
          </motion.div>
        )}

        {/* Mountain card */}
        <div style={{ background: WH, border: '2px solid #e8e8e8', borderRadius: 20, padding: '28px 28px 22px', marginBottom: 16 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 20 }}>
            <div>
              <Tag color={G}>JOURNEY PROGRESS</Tag>
              <h3 style={{ fontSize: 20, fontWeight: 900, color: BK, letterSpacing: '-0.5px' }}>{userData.name}&apos;s Mountain</h3>
              <p style={{ fontSize: 13, color: MG, marginTop: 4 }}>Day {((journey.currentDay - 1) % 30) + 1} of 30 — Level {level}</p>
            </div>
            <div style={{ background: '#f5a623', color: BK, padding: '6px 16px', borderRadius: 100, fontWeight: 800, fontSize: 13, whiteSpace: 'nowrap' }}>
              Level {level}
            </div>
          </div>

          {/* SVG Mountain */}
          <div style={{ position: 'relative', width: '100%', height: 160, background: `linear-gradient(180deg, ${G}15 0%, ${G}08 100%)`, borderRadius: 12, overflow: 'hidden', marginBottom: 20 }}>
            <svg viewBox="0 0 800 160" preserveAspectRatio="none" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}>
              <defs>
                <linearGradient id="mtg" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#0a8040" />
                  <stop offset="100%" stopColor="#06613a" />
                </linearGradient>
              </defs>
              <path d="M 0 160 L 80 140 L 240 90 L 400 44 L 560 18 L 720 6 L 800 4 L 800 160 Z" fill="url(#mtg)" />
              <path d="M 680 6 L 720 6 L 740 18 L 720 14 Z" fill="rgba(255,255,255,0.6)" />
              <path d="M 80 152 Q 240 96 400 48 T 715 8" fill="none" stroke="rgba(255,255,255,0.3)" strokeWidth="2" strokeDasharray="6,5" />
              <path d="M 80 152 Q 240 96 400 48 T 715 8" fill="none" stroke={G} strokeWidth="3" strokeDasharray={`${mp * 6.35} 999`} strokeLinecap="round" />
              {[{ cx: 80, cy: 152 }, { cx: 400, cy: 48 }, { cx: 715, cy: 8 }].map((pt, i) => {
                const reached = journey.currentDay > i * 30;
                return (
                  <g key={i}>
                    <circle cx={pt.cx} cy={pt.cy} r={8} fill={reached ? G : '#ccc'} stroke={WH} strokeWidth="2.5" />
                    {reached && <path d={`M${pt.cx - 4} ${pt.cy} L${pt.cx - 1} ${pt.cy + 3} L${pt.cx + 5} ${pt.cy - 4}`} stroke={WH} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" fill="none" />}
                    <text x={pt.cx} y={pt.cy + 20} textAnchor="middle" fill={WH} fontSize="9" fontWeight="700" opacity="0.6">{i === 0 ? 'Start' : i === 1 ? 'Day 30' : 'Day 60'}</text>
                  </g>
                );
              })}
            </svg>
            {/* Boulder + figure */}
            <div style={{ position: 'absolute', left: `calc(${mp}% - 14px)`, bottom: `${8 + mp * 1.3}px`, transition: 'left 1.2s cubic-bezier(.4,0,.2,1), bottom 1.2s cubic-bezier(.4,0,.2,1)', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
              <div style={{ width: 18, height: 18, borderRadius: '50%', background: '#1a1a1a', boxShadow: '0 2px 8px rgba(0,0,0,0.5)' }}>
                <div style={{ width: 5, height: 5, borderRadius: '50%', background: 'rgba(255,255,255,0.25)', margin: '3px 0 0 3px' }} />
              </div>
              <svg width="12" height="16" viewBox="0 0 12 16" style={{ marginTop: 1 }}>
                <circle cx="6" cy="2.5" r="2" fill="#1a1a1a"/>
                <line x1="6" y1="4.5" x2="6" y2="10" stroke="#1a1a1a" strokeWidth="1.6" strokeLinecap="round"/>
                <line x1="2.5" y1="7" x2="9.5" y2="7" stroke="#1a1a1a" strokeWidth="1.6" strokeLinecap="round"/>
                <line x1="6" y1="10" x2="3.5" y2="15" stroke="#1a1a1a" strokeWidth="1.6" strokeLinecap="round"/>
                <line x1="6" y1="10" x2="8.5" y2="15" stroke="#1a1a1a" strokeWidth="1.6" strokeLinecap="round"/>
              </svg>
            </div>
          </div>

          {/* Meal progress */}
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, color: MG, fontWeight: 600, marginBottom: 8 }}>
            <span>Today&apos;s meals logged</span>
            <span>{journey.completedMeals.length} / {journey.todaysMeals ? Object.keys(journey.todaysMeals).length : 5}</span>
          </div>
          <div style={{ height: 6, background: '#f0f0f0', borderRadius: 3, overflow: 'hidden' }}>
            <div style={{ height: '100%', background: G, borderRadius: 3, width: `${mealProgress()}%`, transition: 'width 0.6s ease' }} />
          </div>
        </div>

        {/* Macro tiles */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 12, marginBottom: 16 }}>
          {[
            { l: 'CALORIES', v: calculated.dailyCalories, u: 'kcal', c: G },
            { l: 'PROTEIN', v: calculated.protein, u: 'g', c: '#f5a623' },
            { l: 'CARBS', v: calculated.carbs, u: 'g', c: '#276ef1' },
            { l: 'FATS', v: calculated.fats, u: 'g', c: '#e53e3e' },
          ].map(s => (
            <div key={s.l} style={{ background: WH, border: '2px solid #e8e8e8', borderRadius: 16, padding: '16px 12px', textAlign: 'center' }}>
              <div style={{ fontSize: 10, fontWeight: 700, color: MG, letterSpacing: '0.08em', marginBottom: 6 }}>{s.l}</div>
              <div style={{ fontSize: 22, fontWeight: 900, color: s.c, letterSpacing: '-0.5px' }}>{s.v}</div>
              <div style={{ fontSize: 11, color: '#bbb', fontWeight: 500 }}>{s.u}</div>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div style={{ display: 'flex', gap: 8, marginBottom: 20 }}>
          {([['meals', 'Meals'], ['stats', 'Stats'], ['grocery', 'Grocery']] as const).map(([k, l]) => (
            <button key={k} onClick={() => setActiveTab(k)} style={{
              padding: '10px 22px', borderRadius: 100, border: 'none', cursor: 'pointer',
              fontFamily: 'inherit', fontSize: 14, fontWeight: 700, transition: 'all 0.18s',
              background: activeTab === k ? BK : '#e8e8e8',
              color: activeTab === k ? WH : MG,
            }}>{l}</button>
          ))}
        </div>

        {/* ── MEALS TAB ── */}
        {activeTab === 'meals' && (
          <>
            {isLoading ? (
              <div style={{ background: WH, border: '2px solid #e8e8e8', borderRadius: 20, padding: '60px 40px', textAlign: 'center' }}>
                <div style={{ width: 36, height: 36, border: `3px solid ${LG}`, borderTopColor: G, borderRadius: '50%', animation: 'spin 0.9s linear infinite', margin: '0 auto 20px' }} />
                <p style={{ fontSize: 15, color: MG, fontWeight: 500 }}>Generating your meal plan...</p>
              </div>
            ) : journey.todaysMeals ? (
              <>
                {(['breakfast', 'lunch', 'snack', 'drink', 'dinner'] as const).map(type => {
                  const meal = journey.todaysMeals![type];
                  if (!meal) return null;
                  const done = journey.completedMeals.includes(type);
                  return (
                    <motion.div key={type} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
                      style={{ background: WH, border: `2px solid ${done ? `${G}40` : '#e8e8e8'}`, borderRadius: 20, padding: '24px 28px', marginBottom: 12, opacity: done ? 0.7 : 1, transition: 'all 0.2s' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 16 }}>
                        <div>
                          <div style={{ fontSize: 11, fontWeight: 700, color: G, letterSpacing: '0.12em', marginBottom: 4 }}>{type.toUpperCase()}</div>
                          <h3 style={{ fontSize: 20, fontWeight: 900, color: BK, letterSpacing: '-0.5px', lineHeight: 1.2 }}>{meal.name}</h3>
                        </div>
                        {done && (
                          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, background: `${G}15`, color: G, padding: '6px 14px', borderRadius: 100, fontSize: 12, fontWeight: 800 }}>
                            <svg width="10" height="10" viewBox="0 0 10 10" fill="none"><path d="M1.5 5l2.5 2.5 5-5" stroke={G} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg>
                            Logged
                          </div>
                        )}
                      </div>

                      {/* Nutrition pills */}
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 20 }}>
                        {[
                          { l: `${meal.calories} kcal`, bg: `${G}12`, c: '#047042' },
                          { l: `${meal.protein}g protein`, bg: 'rgba(245,166,35,0.12)', c: '#b37200' },
                          ...(meal.carbs > 0 ? [{ l: `${meal.carbs}g carbs`, bg: 'rgba(39,110,241,0.1)', c: '#1a5fd1' }] : []),
                          ...(meal.fats > 0 ? [{ l: `${meal.fats}g fats`, bg: 'rgba(229,62,62,0.08)', c: '#c53030' }] : []),
                          { l: meal.prepTime, bg: '#f6f6f6', c: MG },
                          ...(meal.batchFriendly ? [{ l: 'Batch friendly', bg: `${G}12`, c: '#047042' }] : []),
                        ].map((p, i) => (
                          <span key={i} style={{ padding: '5px 12px', borderRadius: 100, background: p.bg, fontSize: 12, fontWeight: 700, color: p.c }}>{p.l}</span>
                        ))}
                      </div>

                      {!done && (
                        <>
                          {/* Cook / Order options */}
                          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 16 }}>
                            <div style={{ background: LG, borderRadius: 12, padding: '16px 18px' }}>
                              <div style={{ fontSize: 11, fontWeight: 700, color: MG, letterSpacing: '0.08em', marginBottom: 8 }}>COOK AT HOME</div>
                              <p style={{ fontSize: 13, color: BK, lineHeight: 1.6, margin: 0 }}>{meal.cookOption}</p>
                            </div>
                            <div style={{ background: `${G}08`, borderRadius: 12, padding: '16px 18px', border: `1px solid ${G}25` }}>
                              <div style={{ fontSize: 11, fontWeight: 700, color: G, letterSpacing: '0.08em', marginBottom: 8 }}>ORDER ON UBEREATS</div>
                              <p style={{ fontSize: 13, color: BK, lineHeight: 1.6, margin: 0 }}>{meal.orderOption}</p>
                            </div>
                          </div>

                          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                            <PillButton variant="black" onClick={() => logMeal(type)} style={{ width: '100%', justifyContent: 'center' }}>
                              Log Meal
                            </PillButton>
                            <PillButton variant="outline" onClick={() => setRecipeModal({ mealType: type, meal })} style={{ width: '100%', justifyContent: 'center' }}>
                              Full Recipe
                            </PillButton>
                          </div>
                        </>
                      )}
                    </motion.div>
                  );
                })}

                {canCompleteDay() ? (
                  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                    <PillButton variant="green" disabled={completingDay} onClick={completeDay}
                      style={{ width: '100%', justifyContent: 'center', padding: '18px 24px', fontSize: 16, marginTop: 8 }}>
                      {completingDay ? `Loading Day ${journey.currentDay + 1}...` : `Complete Day ${journey.currentDay}`}
                      {!completingDay && <svg width="18" height="18" viewBox="0 0 18 18" fill="none"><path d="M6 9h6M9 6l3 3-3 3" stroke={WH} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>}
                    </PillButton>
                  </motion.div>
                ) : (
                  <div style={{ background: WH, border: '2px dashed #e8e8e8', borderRadius: 16, padding: '20px 24px', textAlign: 'center', marginTop: 8 }}>
                    <p style={{ color: MG, fontSize: 14, fontWeight: 500 }}>Log breakfast, lunch, and dinner to complete today</p>
                  </div>
                )}
              </>
            ) : (
              <div style={{ background: WH, border: '2px solid #e8e8e8', borderRadius: 20, padding: 40, textAlign: 'center' }}>
                <p style={{ color: MG }}>No meals loaded.</p>
              </div>
            )}
          </>
        )}

        {/* ── STATS TAB ── */}
        {activeTab === 'stats' && (
          <div style={{ display: 'grid', gap: 16 }}>
            {/* Body metrics */}
            <div style={{ background: WH, border: '2px solid #e8e8e8', borderRadius: 20, padding: '28px' }}>
              <Tag color={G}>BODY METRICS</Tag>
              <h3 style={{ fontSize: 20, fontWeight: 900, color: BK, letterSpacing: '-0.5px', marginBottom: 24 }}>Your numbers</h3>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24 }}>
                {(() => { const c = getBMILabel(calculated.bmi); return (
                  <div>
                    <div style={{ fontSize: 11, fontWeight: 700, color: MG, letterSpacing: '0.08em', marginBottom: 6 }}>BMI</div>
                    <div style={{ fontSize: 40, fontWeight: 900, color: c.color, letterSpacing: '-1px' }}>{calculated.bmi}</div>
                    <div style={{ fontSize: 13, color: c.color, fontWeight: 700, marginTop: 4 }}>{c.label}</div>
                  </div>
                ); })()}
                <div>
                  <div style={{ fontSize: 11, fontWeight: 700, color: MG, letterSpacing: '0.08em', marginBottom: 6 }}>RESTING BMR</div>
                  <div style={{ fontSize: 40, fontWeight: 900, color: '#276ef1', letterSpacing: '-1px' }}>{calculated.bmr}</div>
                  <div style={{ fontSize: 13, color: MG, fontWeight: 500, marginTop: 4 }}>kcal per day</div>
                </div>
              </div>
            </div>

            {/* Journey stats */}
            <div style={{ background: BK, borderRadius: 20, padding: '28px' }}>
              <Tag color={G}>JOURNEY STATS</Tag>
              <h3 style={{ fontSize: 20, fontWeight: 900, color: WH, letterSpacing: '-0.5px', marginBottom: 24 }}>Progress overview</h3>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 20, textAlign: 'center' }}>
                {[['TOTAL DAYS', journey.currentDay], ['STREAK', journey.streak], ['LEVEL', level]].map(([l, v]) => (
                  <div key={String(l)}>
                    <div style={{ fontSize: 10, fontWeight: 700, color: '#555', letterSpacing: '0.1em', marginBottom: 8 }}>{l}</div>
                    <div style={{ fontSize: 40, fontWeight: 900, color: WH, letterSpacing: '-1px' }}>{v}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Macro targets */}
            <div style={{ background: WH, border: '2px solid #e8e8e8', borderRadius: 20, padding: '28px' }}>
              <Tag color={G}>MACRO TARGETS</Tag>
              <h3 style={{ fontSize: 20, fontWeight: 900, color: BK, letterSpacing: '-0.5px', marginBottom: 24 }}>Daily goals</h3>
              {[
                { l: 'Protein', v: calculated.protein, ref: 250, c: '#f5a623', u: 'g' },
                { l: 'Carbohydrates', v: calculated.carbs, ref: 400, c: '#276ef1', u: 'g' },
                { l: 'Fats', v: calculated.fats, ref: 100, c: '#e53e3e', u: 'g' },
              ].map(m => (
                <div key={m.l} style={{ marginBottom: 20 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
                    <span style={{ fontSize: 14, fontWeight: 700, color: BK }}>{m.l}</span>
                    <span style={{ fontSize: 14, fontWeight: 900, color: m.c }}>{m.v}{m.u}</span>
                  </div>
                  <div style={{ height: 6, background: '#f0f0f0', borderRadius: 3, overflow: 'hidden' }}>
                    <div style={{ height: '100%', background: m.c, borderRadius: 3, width: `${Math.min((m.v / m.ref) * 100, 100)}%`, transition: 'width 0.6s ease' }} />
                  </div>
                </div>
              ))}
            </div>

            {/* Profile summary */}
            <div style={{ background: WH, border: '2px solid #e8e8e8', borderRadius: 20, padding: '28px' }}>
              <Tag color={G}>PROFILE</Tag>
              <h3 style={{ fontSize: 20, fontWeight: 900, color: BK, letterSpacing: '-0.5px', marginBottom: 20 }}>Your settings</h3>
              {[
                ['Name', userData.name],
                ['Goals', userData.goals.map(g => g.replace(/_/g, ' ')).join(', ')],
                ['Activity', userData.activityLevel.replace(/_/g, ' ')],
                ['Cooking', userData.cookingFrequency],
                ['Diet', userData.dietaryStyle.join(', ') || 'Omnivore'],
                ['Location', userData.location || '—'],
              ].map(([k, v]) => (
                <div key={String(k)} style={{ display: 'flex', justifyContent: 'space-between', padding: '12px 0', borderBottom: '1px solid #f0f0f0', fontSize: 14 }}>
                  <span style={{ color: MG, fontWeight: 500 }}>{k}</span>
                  <span style={{ fontWeight: 700, color: BK, textTransform: 'capitalize', textAlign: 'right', maxWidth: '60%' }}>{v}</span>
                </div>
              ))}
              <PillButton variant="outline" onClick={handleReset} style={{ width: '100%', justifyContent: 'center', marginTop: 24 }}>
                Reset and start over
              </PillButton>
            </div>
          </div>
        )}

        {/* ── GROCERY TAB ── */}
        {activeTab === 'grocery' && (
          <div>
            {/* Header card */}
            <div style={{ background: WH, border: '2px solid #e8e8e8', borderRadius: 20, padding: '28px', marginBottom: 16 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 16 }}>
                <div>
                  <Tag color={G}>WEEKLY GROCERY LIST</Tag>
                  <h3 style={{ fontSize: 20, fontWeight: 900, color: BK, letterSpacing: '-0.5px' }}>What to stock up on</h3>
                </div>
                <Badge bg={G}>AI-CURATED</Badge>
              </div>
              <p style={{ fontSize: 14, color: MG, lineHeight: 1.65, marginBottom: 20 }}>
                Tailored to your {userData.dietaryStyle.join(', ') || 'omnivore'} diet and ingredient preferences.{userData.location ? ` Near ${userData.location}.` : ''}
              </p>

              {/* Go to UberEats grocery — navigates to the Grocery section of the main app */}
              <button
                onClick={() => { sessionStorage.setItem('uf_goto_category', 'Grocery'); router.push('/'); }}
                style={{
                  width: '100%', padding: '14px 24px', borderRadius: 100,
                  background: G, color: WH, border: 'none',
                  fontSize: 14, fontWeight: 700, cursor: 'pointer',
                  fontFamily: 'inherit', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10,
                  boxShadow: `0 4px 16px ${G}40`, transition: 'all 0.18s',
                }}>
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M13 5H3a1 1 0 00-1 1v5a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 00-1-1z" stroke={WH} strokeWidth="1.5" fill="none"/>
                  <path d="M5 5V4a3 3 0 016 0v1" stroke={WH} strokeWidth="1.5" strokeLinecap="round"/>
                </svg>
                Shop Grocery on UberEats
              </button>
            </div>

            {/* Pantry reminder */}
            {userData.currentGroceries && (
              <div style={{ background: `${G}08`, border: `2px solid ${G}25`, borderRadius: 16, padding: '18px 22px', marginBottom: 16 }}>
                <div style={{ fontSize: 11, fontWeight: 700, color: G, letterSpacing: '0.1em', marginBottom: 8 }}>ALREADY IN YOUR PANTRY</div>
                <p style={{ fontSize: 14, color: BK, lineHeight: 1.6, margin: 0 }}>{userData.currentGroceries}</p>
              </div>
            )}

            {/* Grocery categories */}
            {[
              {
                cat: 'PROTEINS',
                items: userData.dietaryStyle.includes('vegan')
                  ? ['Tofu', 'Tempeh', 'Lentils', 'Chickpeas', 'Black beans', 'Edamame']
                  : userData.dietaryStyle.includes('vegetarian')
                  ? ['Greek yogurt', 'Eggs', 'Cottage cheese', 'Lentils', 'Chickpeas', 'Paneer']
                  : ['Chicken breast', 'Salmon fillet', 'Greek yogurt', 'Eggs', 'Lentils', 'Lean beef'],
              },
              { cat: 'VEGETABLES', items: ['Spinach', 'Broccoli', 'Bell peppers', 'Cherry tomatoes', 'Zucchini', 'Sweet potato'] },
              {
                cat: 'GRAINS',
                items: userData.dietaryStyle.includes('keto')
                  ? ['Cauliflower rice', 'Almond flour', 'Shirataki noodles']
                  : ['Brown rice', 'Quinoa', 'Oats', 'Whole wheat bread', 'Sweet potato'],
              },
              {
                cat: 'HEALTHY FATS',
                items: userData.allergies.includes('dairy')
                  ? ['Avocado', 'Olive oil', 'Coconut oil', 'Almonds', 'Walnuts']
                  : ['Avocado', 'Olive oil', 'Greek yogurt', 'Almonds', 'Feta cheese'],
              },
              { cat: 'FRUITS', items: ['Bananas', 'Blueberries', 'Apples', 'Oranges'] },
              { cat: 'SPICES & CONDIMENTS', items: ['Garlic', 'Ginger', 'Turmeric', 'Olive oil', 'Soy sauce', 'Tahini'] },
            ].map(g => (
              <div key={g.cat} style={{ background: WH, border: '2px solid #e8e8e8', borderRadius: 16, padding: '20px 22px', marginBottom: 12 }}>
                <div style={{ fontSize: 11, fontWeight: 700, color: MG, letterSpacing: '0.1em', marginBottom: 14 }}>{g.cat}</div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                  {g.items.map(item => (
                    <span key={item} style={{ padding: '6px 14px', borderRadius: 100, border: '2px solid #e8e8e8', fontSize: 13, fontWeight: 600, color: BK, background: WH }}>
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </main>

      {/* ── RECIPE MODAL ── */}
      <AnimatePresence>
        {recipeModal && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={() => setRecipeModal(null)}
            style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.6)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 999, padding: 20, backdropFilter: 'blur(4px)' }}>
            <motion.div initial={{ scale: 0.94, y: 20 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.94, y: 20 }}
              onClick={(e: { stopPropagation: () => any; }) => e.stopPropagation()}
              style={{ background: WH, borderRadius: 24, padding: '32px', maxWidth: 520, width: '100%', maxHeight: '88vh', overflowY: 'auto' }}>
              <Tag color={G}>{recipeModal.mealType.toUpperCase()}</Tag>
              <h3 style={{ fontSize: 24, fontWeight: 900, color: BK, letterSpacing: '-0.8px', marginBottom: 24 }}>{recipeModal.meal.name}</h3>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 10, marginBottom: 24 }}>
                {[
                  { l: 'Cal', v: recipeModal.meal.calories, c: G },
                  { l: 'Protein', v: `${recipeModal.meal.protein}g`, c: '#f5a623' },
                  { l: 'Carbs', v: `${recipeModal.meal.carbs}g`, c: '#276ef1' },
                  { l: 'Fats', v: `${recipeModal.meal.fats}g`, c: '#e53e3e' },
                ].map(s => (
                  <div key={s.l} style={{ background: LG, borderRadius: 12, padding: '14px 10px', textAlign: 'center' }}>
                    <div style={{ fontSize: 18, fontWeight: 900, color: s.c, letterSpacing: '-0.5px' }}>{s.v}</div>
                    <div style={{ fontSize: 10, color: MG, fontWeight: 700, marginTop: 4 }}>{s.l}</div>
                  </div>
                ))}
              </div>

              <div style={{ marginBottom: 20 }}>
                <div style={{ fontSize: 11, fontWeight: 700, color: BK, letterSpacing: '0.1em', marginBottom: 12 }}>COOKING INSTRUCTIONS</div>
                <div style={{ background: LG, borderRadius: 12, padding: '18px', fontSize: 14, lineHeight: 1.75, color: BK }}>
                  {recipeModal.meal.cookOption}
                </div>
              </div>

              <div style={{ marginBottom: 28 }}>
                <div style={{ fontSize: 11, fontWeight: 700, color: G, letterSpacing: '0.1em', marginBottom: 12 }}>ORDER FROM UBEREATS</div>
                <div style={{ background: `${G}08`, borderRadius: 12, padding: '18px', fontSize: 14, lineHeight: 1.65, color: BK, border: `1px solid ${G}20` }}>
                  {recipeModal.meal.orderOption}
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                <PillButton variant="green" onClick={() => { logMeal(recipeModal.mealType); setRecipeModal(null); }} style={{ justifyContent: 'center' }}>
                  Log Meal
                </PillButton>
                <PillButton variant="outline" onClick={() => setRecipeModal(null)} style={{ justifyContent: 'center' }}>
                  Close
                </PillButton>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── MONTHLY CHECKPOINT MODAL ── */}
      <AnimatePresence>
        {showCheckpoint && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={() => setShowCheckpoint(false)}
            style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.6)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 999, padding: 20, backdropFilter: 'blur(4px)' }}>
            <motion.div initial={{ scale: 0.9 }} animate={{ scale: 1 }} exit={{ scale: 0.9 }}
              onClick={(e: React.MouseEvent<HTMLDivElement>) => e.stopPropagation()}
              style={{ background: WH, borderRadius: 24, padding: '36px', maxWidth: 460, width: '100%', textAlign: 'center' }}>
              <div style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: 64, height: 64, borderRadius: '50%', background: '#f5a623', marginBottom: 20 }}>
                <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
                  <path d="M14 3L17.09 9.26 L24 10.27 L19 15.14 L20.18 22 L14 18.77 L7.82 22 L9 15.14 L4 10.27 L10.91 9.26 Z" fill={WH}/>
                </svg>
              </div>
              <Badge bg="#f5a623">LEVEL {level} COMPLETE</Badge>
              <h2 style={{ fontSize: 26, fontWeight: 900, color: BK, letterSpacing: '-0.8px', marginBottom: 8 }}>Month Complete</h2>
              <p style={{ color: MG, fontSize: 15, marginBottom: 24, lineHeight: 1.65 }}>
                You have completed <strong>{journey.currentDay - 1} days</strong>. Time for your monthly check-in.
              </p>
              <div style={{ background: LG, borderRadius: 12, padding: '18px', marginBottom: 24, textAlign: 'left' }}>
                {['Weigh yourself and note any changes', 'Take progress photos if desired', 'Rate your energy levels this month', 'Update food preferences if needed'].map(item => (
                  <div key={item} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '8px 0', borderBottom: '1px solid #e8e8e8', fontSize: 14, color: BK, fontWeight: 500 }}>
                    <div style={{ width: 6, height: 6, borderRadius: '50%', background: G, flexShrink: 0 }} />
                    {item}
                  </div>
                ))}
              </div>
              <PillButton variant="green" onClick={() => setShowCheckpoint(false)} style={{ width: '100%', justifyContent: 'center', padding: '16px 24px', fontSize: 15 }}>
                Continue the journey
              </PillButton>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── WEEKLY TREAT MODAL ── */}
      <AnimatePresence>
        {showTreat && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={() => setShowTreat(false)}
            style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.6)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 999, padding: 20, backdropFilter: 'blur(4px)' }}>
            <motion.div initial={{ scale: 0.9 }} animate={{ scale: 1 }} exit={{ scale: 0.9 }}
              onClick={(e: React.MouseEvent<HTMLDivElement>) => e.stopPropagation()}
              style={{ background: BK, borderRadius: 24, padding: '36px', maxWidth: 440, width: '100%', textAlign: 'center' }}>
              <div style={{ fontSize: 12, fontWeight: 700, color: G, letterSpacing: '0.12em', marginBottom: 12 }}>WEEK {Math.floor(journey.currentDay / 7)} COMPLETE</div>
              <h2 style={{ fontSize: 26, fontWeight: 900, color: WH, letterSpacing: '-0.8px', marginBottom: 10 }}>You earned a treat.</h2>
              <p style={{ color: MG, fontSize: 15, marginBottom: 28, lineHeight: 1.65 }}>
                Consistency wins. Reward yourself tonight — guilt-free.
              </p>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginBottom: 28 }}>
                {['Your favorite dessert in moderation', 'New workout gear', 'Massage or recovery session', 'UberEats cheat meal'].map(t => (
                  <div key={t} style={{ background: '#111', border: '1px solid #222', borderRadius: 12, padding: '14px 12px', fontSize: 13, color: WH, fontWeight: 600, lineHeight: 1.4, textAlign: 'left' }}>{t}</div>
                ))}
              </div>
              <PillButton variant="green" onClick={() => setShowTreat(false)} style={{ width: '100%', justifyContent: 'center', padding: '16px 24px', fontSize: 15 }}>
                Tomorrow we push again
              </PillButton>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// INPUT STYLES (local vars — no global class injection for onboarding forms)
// ─────────────────────────────────────────────────────────────────────────────

const inputStyle: React.CSSProperties = {
  width: '100%', padding: '14px 18px',
  fontSize: 16, fontWeight: 500,
  border: '2px solid #e8e8e8', borderRadius: 12,
  fontFamily: "'UberMove', 'UberMoveText', -apple-system, sans-serif",
  outline: 'none', background: WH, color: BK,
  transition: 'border-color 0.2s',
  boxSizing: 'border-box',
};

const textareaStyle: React.CSSProperties = {
  width: '100%', padding: '14px 18px',
  fontSize: 14, fontWeight: 500, lineHeight: 1.6,
  border: '2px solid #e8e8e8', borderRadius: 12,
  fontFamily: "'UberMove', 'UberMoveText', -apple-system, sans-serif",
  outline: 'none', background: WH, color: BK,
  resize: 'vertical', minHeight: 100,
  transition: 'border-color 0.2s',
  boxSizing: 'border-box',
};

// ─────────────────────────────────────────────────────────────────────────────
// BASE STYLES (minimal — just animation keyframe)
// ─────────────────────────────────────────────────────────────────────────────

const baseStyles = `
  @keyframes spin { to { transform: rotate(360deg); } }
  * { margin: 0; padding: 0; box-sizing: border-box; }
`;