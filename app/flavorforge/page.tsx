'use client';

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { mockRestaurants } from "@/app/data/restaurants";

// ═══════════════════════════════════════════════════════════════════════════
// THEME
// ═══════════════════════════════════════════════════════════════════════════
const THEME = {
  primary: '#06c167',
  black: '#000000',
  darkGray: '#545454',
  gray: '#8b8b8b',
  lightGray: '#e8e8e8',
  bg: '#f6f6f6',
  white: '#ffffff',
  border: '#eeeeee',
};

// ═══════════════════════════════════════════════════════════════════════════
// LOCALSTORAGE KEYS  (ff_ namespace = never clashes with voice AI)
// ═══════════════════════════════════════════════════════════════════════════
const LS = {
  PROFILE:   'ff_profile',
  LIKES:     'ff_likes',      // number[]
  SAVES:     'ff_saves',      // number[]
  CONNECTED: 'ff_connected',  // string[]
  ORDERS:    'orderHistory',  // written by voice AI – READ ONLY here
};

function lsGet<T>(key: string, fallback: T): T {
  if (typeof window === 'undefined') return fallback;
  try { const v = localStorage.getItem(key); return v ? JSON.parse(v) : fallback; }
  catch { return fallback; }
}
function lsSet(key: string, value: unknown) {
  if (typeof window === 'undefined') return;
  try { localStorage.setItem(key, JSON.stringify(value)); } catch {}
}

// ═══════════════════════════════════════════════════════════════════════════
// TYPES
// ═══════════════════════════════════════════════════════════════════════════
interface Cuisine  { id: string; label: string; icon: string; flag: string; color: string; region: string; vibe: string; cultural: string; playlist: string; fact: string; }
interface Genre    { id: string; label: string; icon: string; color: string; artist: string; vibe: string; }
interface Option   { id: string; label: string; icon?: string; flag?: string; color: string; }
interface QuizStep { id: string; type: 'grid4' | 'single5'; title: string; sub: string; options: Option[]; }

interface UserData {
  cuisine: string; allCuisines: string[]; genre: string; allGenres: string[];
  topVibe: string; spiceLevel: string; dietary: string; occasions: string[];
  profile: Cuisine; genreData: Genre;
}

interface Reel {
  id: number; creator: string; verified: boolean; title: string;
  cuisine: string; flag: string; region: string;
  likes: number; comments: string; saves: number;
  music: string; duration: string; tags: string[];
  desc: string; steps: string[]; restaurantCuisine: string;
}
interface Match { id: string; name: string; uni: string; avatar: string; cuisine: string; music: string; city: string; match: number; icebreaker: string; }

// ═══════════════════════════════════════════════════════════════════════════
// STATIC DATA
// ═══════════════════════════════════════════════════════════════════════════
const CUISINES: Cuisine[] = [
  { id:"japanese",   label:"Japanese",   icon:"🍜", flag:"🇯🇵", color:"#276ef1", region:"East Asia",     vibe:"Ramen meditation",      cultural:"Slurping = respect",          playlist:"Nujabes",          fact:"Most Michelin stars"      },
  { id:"korean",     label:"Korean",     icon:"🥩", flag:"🇰🇷", color:"#e8532a", region:"East Asia",     vibe:"KBBQ is love",          cultural:"Eat with friends",             playlist:"K-Pop",            fact:"Kimchi every meal"        },
  { id:"chinese",    label:"Chinese",    icon:"🥟", flag:"🇨🇳", color:"#f550a3", region:"East Asia",     vibe:"Dumplings fix all",     cultural:"Yum cha ritual",               playlist:"Mandopop",         fact:"8 culinary traditions"    },
  { id:"vietnamese", label:"Vietnamese", icon:"🍲", flag:"🇻🇳", color:"#06c167", region:"SE Asia",       vibe:"Pho at dawn",           cultural:"Herb customization",           playlist:"V-pop",            fact:"French-Vietnamese fusion" },
  { id:"thai",       label:"Thai",       icon:"🌶️", flag:"🇹🇭", color:"#ff8000", region:"SE Asia",       vibe:"4 flavors at once",     cultural:"Rice is sacred",               playlist:"Thai indie",       fact:"40K vendors Bangkok"      },
  { id:"indian",     label:"Indian",     icon:"🍛", flag:"🇮🇳", color:"#ffc043", region:"South Asia",    vibe:"Curry = soul hug",      cultural:"Hand eating",                  playlist:"Bollywood",        fact:"6 cooking traditions"     },
  { id:"italian",    label:"Italian",    icon:"🍕", flag:"🇮🇹", color:"#e8532a", region:"Mediterranean", vibe:"Pasta thrice weekly",   cultural:"No cappuccino after 11",       playlist:"Italian classics", fact:"350+ pasta shapes"        },
  { id:"mexican",    label:"Mexican",    icon:"🌮", flag:"🇲🇽", color:"#ff8000", region:"North America", vibe:"Tacos cure all",        cultural:"Never refrigerate tortillas",  playlist:"Banda",            fact:"UNESCO heritage"          },
];

const GENRES: Genre[] = [
  { id:"afrobeats", label:"Afrobeats",    icon:"🥁", color:"#e8532a", artist:"Burna Boy",      vibe:"Everyone dancing"        },
  { id:"jazz",      label:"Jazz & Blues", icon:"🎷", color:"#ffc043", artist:"Miles Davis",     vibe:"Cool & considered"       },
  { id:"hiphop",    label:"Hip-Hop",      icon:"🎤", color:"#7e5ce6", artist:"Kendrick",        vibe:"Bars over everything"    },
  { id:"kpop",      label:"K-Pop",        icon:"💜", color:"#f550a3", artist:"BTS",             vibe:"Synchronized perfection" },
  { id:"indie",     label:"Indie Rock",   icon:"🎸", color:"#00a38c", artist:"Phoebe Bridgers", vibe:"Feelings first"          },
  { id:"rnb",       label:"R&B & Soul",   icon:"🎙️", color:"#7e5ce6", artist:"SZA",             vibe:"Vulnerable beauty"       },
];

const OCCASIONS: Option[] = [
  { id:"solo",     label:"Solo Dining", color:"#7e5ce6" },
  { id:"group",    label:"Group Feast", color:"#06c167" },
  { id:"date",     label:"Date Night",  color:"#f550a3" },
  { id:"midnight", label:"Late Night",  color:"#276ef1" },
];
const SPICE_LEVELS: Option[] = [
  { id:"none",   label:"No spice", color:"#276ef1" },
  { id:"mild",   label:"Mild",     color:"#06c167" },
  { id:"medium", label:"Medium",   color:"#ff8000" },
  { id:"hot",    label:"Hot",      color:"#e8532a" },
];
const DIETARY: Option[] = [
  { id:"anything",   label:"Everything",  color:"#06c167" },
  { id:"vegan",      label:"Vegan",       color:"#06c167" },
  { id:"vegetarian", label:"Vegetarian",  color:"#06c167" },
  { id:"halal",      label:"Halal",       color:"#06c167" },
  { id:"glutenfree", label:"Gluten-free", color:"#06c167" },
];
const VIBES: Option[] = [
  { id:"comfort",    label:"Comfort Food",    color:"#ff8000" },
  { id:"adventurer", label:"Food Adventurer", color:"#06c167" },
  { id:"aesthetic",  label:"Aesthetic Eater", color:"#f550a3" },
  { id:"health",     label:"Health Focus",    color:"#00a38c" },
];

const QUIZ_STEPS: QuizStep[] = [
  { id:"cuisines",  type:"grid4",   title:"What cuisines do you love?",     sub:"Select all that apply",       options: CUISINES.map(c => ({ id:c.id, label:c.label, flag:c.flag,  color:c.color })) },
  { id:"music",     type:"grid4",   title:"Your music taste?",              sub:"Pick your favorite genres",   options: GENRES.map(g   => ({ id:g.id, label:g.label,             color:g.color })) },
  { id:"occasions", type:"grid4",   title:"When do you usually eat out?",   sub:"Select your dining occasions",options: OCCASIONS  },
  { id:"spice",     type:"single5", title:"How much spice can you handle?", sub:"Choose one",                  options: SPICE_LEVELS },
  { id:"dietary",   type:"grid4",   title:"Any dietary preferences?",       sub:"Select all that apply",       options: DIETARY    },
  { id:"vibe",      type:"grid4",   title:"What's your eating style?",      sub:"Pick what resonates",         options: VIBES      },
];

// Reels reference cuisines so we can find real restaurants dynamically
const REELS: Reel[] = [
  {
    id:1, creator:"@tokyokitchen", verified:true,
    title:"48-Hour Tonkotsu Ramen", cuisine:"Japanese", flag:"🇯🇵", region:"East Asia",
    likes:847000, comments:"12.4K", saves:203000,
    music:"Nujabes – Reflection Eternal", duration:"2:14",
    tags:["#ramen","#japanese","#tonkotsu"],
    desc:"The broth takes 2 days. Worth every minute.",
    steps:["Roast pork bones at 400°F for 45 min","Simmer 18 hours with kombu","Make tare: soy sauce, mirin, sake","Pull fresh noodles","Assemble with chashu and soft egg"],
    restaurantCuisine:"Japanese",
  },
  {
    id:2, creator:"@seoulchef", verified:true,
    title:"Perfect Korean Fried Chicken", cuisine:"Korean", flag:"🇰🇷", region:"East Asia",
    likes:1200000, comments:"45K", saves:380000,
    music:"NewJeans – Ditto", duration:"1:52",
    tags:["#kfc","#korean","#crispy"],
    desc:"Double-fried for maximum crunch. Game changer.",
    steps:["Brine chicken overnight","Coat in potato starch","First fry at 325°F","Second fry at 375°F","Toss in gochujang sauce"],
    restaurantCuisine:"Korean",
  },
  {
    id:3, creator:"@dumplingsforever", verified:false,
    title:"Hand-Pulled Noodles from Scratch", cuisine:"Chinese", flag:"🇨🇳", region:"East Asia",
    likes:654000, comments:"8.2K", saves:145000,
    music:"Jay Chou – Mojito", duration:"3:05",
    tags:["#noodles","#chinese","#handmade"],
    desc:"The stretch and fold is meditative. Pure therapy.",
    steps:["Mix flour, water, salt","Rest dough 2 hours","Stretch and fold 100 times","Pull into noodles","Boil 2 minutes"],
    restaurantCuisine:"Chinese",
  },
  {
    id:4, creator:"@currylover", verified:true,
    title:"Butter Chicken From Scratch", cuisine:"Indian", flag:"🇮🇳", region:"South Asia",
    likes:920000, comments:"22K", saves:310000,
    music:"A.R. Rahman – Jai Ho", duration:"2:45",
    tags:["#butterchicken","#indian","#curry"],
    desc:"The marinade is everything. Don't skip the charring.",
    steps:["Marinate chicken in yogurt + spices 4h","Grill on high heat until charred","Blitz onion-tomato sauce","Add cream and butter","Simmer together 20 min"],
    restaurantCuisine:"Indian",
  },
];

const MATCHES: Match[] = [
  { id:"1", name:"Adaeze O.", uni:"CMU '26", avatar:"A", cuisine:"Nigerian", music:"Afrobeats", city:"Pittsburgh",    match:96, icebreaker:"You both ordered Jollof this week!" },
  { id:"2", name:"Yuki T.",   uni:"CMU '26", avatar:"Y", cuisine:"Japanese", music:"Lofi",      city:"Oakland",       match:89, icebreaker:"Ramen at 11PM? Same energy."        },
  { id:"3", name:"Carlos M.", uni:"CMU '25", avatar:"C", cuisine:"Mexican",  music:"Reggaeton", city:"Squirrel Hill", match:92, icebreaker:"Taco Tuesday believers unite!"       },
  { id:"4", name:"Priya K.",  uni:"CMU '27", avatar:"P", cuisine:"Indian",   music:"Bollywood", city:"Shadyside",     match:88, icebreaker:"Spice level: extreme. Matched!"      },
];

// ═══════════════════════════════════════════════════════════════════════════
// HELPERS
// ═══════════════════════════════════════════════════════════════════════════
function getCuisine(id: string): Cuisine { return CUISINES.find(c => c.id === id) || CUISINES[0]; }
function getGenre(id: string): Genre     { return GENRES.find(g => g.id === id)   || GENRES[0];   }

function fmtCount(n: number): string {
  if (n >= 1_000_000) return (n / 1_000_000).toFixed(1).replace(/\.0$/, '') + 'M';
  if (n >= 1_000)     return Math.round(n / 1_000) + 'K';
  return String(n);
}

function findRestaurantByCuisine(cuisineLabel: string) {
  return mockRestaurants.find(r => r.cuisine?.toLowerCase() === cuisineLabel.toLowerCase()) || null;
}

// ═══════════════════════════════════════════════════════════════════════════
// ONBOARDING
// ═══════════════════════════════════════════════════════════════════════════
function Onboarding({ onDone }: { onDone: (data: UserData) => void }) {
  const [qIdx,     setQIdx]     = useState(0);
  const [selected, setSelected] = useState<Record<string, string[]>>({});

  const currentStep = QUIZ_STEPS[qIdx];
  const progress    = ((qIdx + 1) / QUIZ_STEPS.length) * 100;
  const sel         = selected[currentStep.id] || [];

  function toggleOption(stepId: string, id: string, single = false) {
    setSelected(prev => {
      const cur = prev[stepId] || [];
      if (single) return { ...prev, [stepId]: [id] };
      return cur.includes(id)
        ? { ...prev, [stepId]: cur.filter(x => x !== id) }
        : { ...prev, [stepId]: [...cur, id] };
    });
  }

  function advance() {
    if (qIdx + 1 < QUIZ_STEPS.length) { setQIdx(qIdx + 1); } else { finalize(); }
  }

  function finalize() {
    const allCuisines = selected.cuisines || [];
    const allGenres   = selected.music    || [];
    const data: UserData = {
      cuisine:    allCuisines[0] || "japanese",
      allCuisines,
      genre:      allGenres[0]   || "afrobeats",
      allGenres,
      topVibe:    (selected.vibe    || [])[0] || "adventurer",
      spiceLevel: (selected.spice   || [])[0] || "medium",
      dietary:    (selected.dietary || [])[0] || "anything",
      occasions:  selected.occasions || [],
      profile:    getCuisine(allCuisines[0] || "japanese"),
      genreData:  getGenre(allGenres[0]     || "afrobeats"),
    };
    sessionStorage.setItem(LS.PROFILE, JSON.stringify(data));
    onDone(data);
  }

  return (
    <div className="min-h-screen bg-white flex flex-col">
      <div className="px-6 pt-6 pb-4 border-b border-gray-200">
        <div className="flex justify-between items-center mb-4">
          <span className="text-xs font-semibold text-gray-500">STEP {qIdx + 1} OF {QUIZ_STEPS.length}</span>
          <span className="text-xs text-gray-500">{sel.length} selected</span>
        </div>
        <div className="h-1 bg-gray-200 rounded-full overflow-hidden">
          <div className="h-full transition-all duration-300 rounded-full" style={{ width:`${progress}%`, backgroundColor:THEME.primary }}/>
        </div>
      </div>

      <div className="px-6 py-6">
        <h1 className="text-2xl font-bold text-black mb-2">{currentStep.title}</h1>
        <p className="text-base text-gray-600">{currentStep.sub}</p>
      </div>

      <div className="flex-1 overflow-y-auto px-6 pb-32">
        {currentStep.type === "grid4" && (
          <div className="grid grid-cols-2 gap-3">
            {currentStep.options.map(opt => {
              const isSel = sel.includes(opt.id);
              return (
                <button key={opt.id} onClick={() => toggleOption(currentStep.id, opt.id)}
                  className="rounded-lg p-4 text-left transition-all border-2"
                  style={{ backgroundColor:THEME.white, borderColor: isSel ? THEME.black : THEME.border }}>
                  {opt.flag && <div className="text-3xl mb-3">{opt.flag}</div>}
                  <div className="font-semibold text-base text-black">{opt.label}</div>
                  {isSel && (
                    <div className="mt-3 w-5 h-5 rounded-full flex items-center justify-center text-white text-xs font-bold"
                      style={{ backgroundColor:THEME.black }}>✓</div>
                  )}
                </button>
              );
            })}
          </div>
        )}
        {currentStep.type === "single5" && (
          <div className="flex flex-col gap-3">
            {currentStep.options.map(opt => {
              const isSel = sel.includes(opt.id);
              return (
                <button key={opt.id} onClick={() => toggleOption(currentStep.id, opt.id, true)}
                  className="rounded-lg p-5 text-left font-semibold text-base transition-all border-2"
                  style={{ backgroundColor:THEME.white, borderColor: isSel ? THEME.black : THEME.border, color:THEME.black }}>
                  {opt.label}
                </button>
              );
            })}
          </div>
        )}
      </div>

      <div className="fixed bottom-0 left-0 right-0 p-6 bg-white border-t border-gray-200">
        <div className="max-w-md mx-auto flex gap-3">
          {qIdx > 0 && (
            <button onClick={() => setQIdx(qIdx - 1)}
              className="px-6 py-4 rounded-full font-semibold border border-gray-300 text-black">Back</button>
          )}
          <button onClick={advance} disabled={sel.length === 0}
            className="flex-1 py-4 rounded-full font-bold text-white disabled:opacity-40 disabled:cursor-not-allowed"
            style={{ backgroundColor: sel.length > 0 ? THEME.primary : THEME.gray }}>
            {qIdx + 1 === QUIZ_STEPS.length ? "Complete" : "Continue"}
          </button>
        </div>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════
// PROFILE COMPLETE
// ═══════════════════════════════════════════════════════════════════════════
function ProfileComplete({ userData, onEnter }: { userData: UserData; onEnter: () => void }) {
  const p = userData.profile;
  return (
    <div className="min-h-screen bg-white flex flex-col items-center justify-center p-6">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="text-6xl mb-4">{p.flag}</div>
          <h1 className="text-3xl font-bold text-black mb-2">Profile Complete!</h1>
          <p className="text-lg text-gray-600">Your flavor profile: <span className="font-semibold text-black">{p.label}</span></p>
        </div>
        <div className="bg-gray-50 rounded-xl p-5 mb-4 border border-gray-200">
          <p className="text-sm font-semibold text-black mb-3">Your cuisines:</p>
          <div className="flex flex-wrap gap-2">
            {userData.allCuisines.slice(0, 4).map(id => {
              const c = getCuisine(id);
              return (
                <span key={id} className="inline-flex items-center px-3 py-1.5 rounded-full text-sm font-medium border border-gray-300 bg-white">
                  <span className="mr-1.5">{c.flag}</span>{c.label}
                </span>
              );
            })}
            {userData.allCuisines.length > 4 && (
              <span className="inline-flex items-center px-3 py-1.5 rounded-full text-sm font-medium border border-gray-300 bg-white text-gray-600">
                +{userData.allCuisines.length - 4} more
              </span>
            )}
          </div>
        </div>
        <div className="bg-green-50 border border-green-200 rounded-xl p-5 mb-8">
          <p className="text-sm font-semibold text-green-900 mb-2">Living Profile</p>
          <p className="text-sm text-green-800">Your profile evolves with every order. The more you explore, the better your recommendations!</p>
        </div>
        <button onClick={onEnter} className="w-full py-4 rounded-full text-white font-bold text-lg" style={{ backgroundColor:THEME.primary }}>
          Continue to FlavorForge
        </button>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════
// FOOD TAB  — real restaurants, real images, clickable → restaurant route
// ═══════════════════════════════════════════════════════════════════════════
function FoodTab({ userData }: { userData: UserData }) {
  const router = useRouter();

  const matched = mockRestaurants
    .filter(r => userData.allCuisines.includes(r.cuisine?.toLowerCase()))
    .sort((a, b) => b.rating - a.rating)
    .slice(0, 8);

  const restaurants = matched.length > 0
    ? matched
    : [...mockRestaurants].sort((a, b) => b.rating - a.rating).slice(0, 8);

  // Stable per-restaurant match score (based on cuisine + rating, no random flicker)
  function matchScore(r: typeof mockRestaurants[0]): number {
    const cuisineBonus = userData.allCuisines.includes(r.cuisine?.toLowerCase()) ? 20 : 0;
    return Math.min(99, Math.floor(70 + cuisineBonus + (r.rating - 4) * 5));
  }

  return (
    <div className="pb-20">
      <div className="bg-white border-b border-gray-200 px-6 py-4 sticky top-0 z-10">
        <h1 className="text-2xl font-bold text-black">For You</h1>
        <p className="text-sm text-gray-600 mt-1">Based on your {userData.profile.label} profile</p>
      </div>
      <div className="p-4 space-y-3">
        {restaurants.map(r => (
          <button key={r.id} onClick={() => router.push(`/restaurant/${r.id}`)}
            className="w-full bg-white rounded-xl border border-gray-200 overflow-hidden text-left hover:shadow-md active:scale-[0.99] transition-all">
            <div className="h-40 bg-gray-100 overflow-hidden">
              {r.image
                ? <img src={r.image} alt={r.name} className="w-full h-full object-cover"/>
                : <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-gray-100 to-gray-200"><span className="text-5xl">🍽️</span></div>
              }
            </div>
            <div className="p-4">
              <div className="flex items-start justify-between mb-2">
                <div>
                  <h3 className="font-bold text-lg text-black">{r.name}</h3>
                  <p className="text-sm text-gray-600">{r.cuisine}</p>
                </div>
                <div className="text-right">
                  <div className="flex items-center gap-1 mb-1">
                    <span className="font-bold text-black">{matchScore(r)}%</span>
                    <span className="text-xs text-gray-500">match</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <span className="text-sm">⭐</span>
                    <span className="text-sm font-semibold">{r.rating}</span>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-3 text-sm text-gray-600 mb-3">
                <span>{r.deliveryTime}</span>
                <span>•</span>
                <span>{r.distance}</span>
                <span>•</span>
                <span>{r.priceRange}</span>
              </div>
              {r.tags && r.tags.length > 0 && (
                <div className="flex gap-2 flex-wrap">
                  {r.tags.slice(0, 2).map(tag => (
                    <span key={tag} className="px-2 py-1 bg-gray-100 rounded-full text-xs font-medium text-gray-700">{tag}</span>
                  ))}
                </div>
              )}
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════
// REELS TAB  — likes/saves with localStorage, Order routes to real restaurant
// ═══════════════════════════════════════════════════════════════════════════
function ReelsTab() {
  const router = useRouter();
  const [currentIdx, setCurrentIdx] = useState(0);
  const [showSteps,  setShowSteps]  = useState(false);
  const [likedIds,   setLikedIds]   = useState<Set<number>>(new Set());
  const [savedIds,   setSavedIds]   = useState<Set<number>>(new Set());
  const [counts,     setCounts]     = useState<Record<number, { likes: number; saves: number }>>(() =>
    Object.fromEntries(REELS.map(r => [r.id, { likes: r.likes, saves: r.saves }]))
  );

  useEffect(() => {
    setLikedIds(new Set(lsGet<number[]>(LS.LIKES, [])));
    setSavedIds(new Set(lsGet<number[]>(LS.SAVES, [])));
  }, []);

  function toggleLike(id: number) {
    setLikedIds(prev => {
      const next = new Set(prev);
      const delta = next.has(id) ? -1 : 1;
      next.has(id) ? next.delete(id) : next.add(id);
      lsSet(LS.LIKES, [...next]);
      setCounts(c => ({ ...c, [id]: { ...c[id], likes: c[id].likes + delta } }));
      return next;
    });
  }

  function toggleSave(id: number) {
    setSavedIds(prev => {
      const next = new Set(prev);
      const delta = next.has(id) ? -1 : 1;
      next.has(id) ? next.delete(id) : next.add(id);
      lsSet(LS.SAVES, [...next]);
      setCounts(c => ({ ...c, [id]: { ...c[id], saves: c[id].saves + delta } }));
      return next;
    });
  }

  function orderFromReel(reel: Reel) {
    const restaurant = findRestaurantByCuisine(reel.restaurantCuisine);
    if (restaurant) router.push(`/restaurant/${restaurant.id}`);
  }

  function navigate(dir: 1 | -1) {
    setCurrentIdx(i => i + dir);
    setShowSteps(false);
  }

  const reel    = REELS[currentIdx];
  const isLiked = likedIds.has(reel.id);
  const isSaved = savedIds.has(reel.id);
  const cnt     = counts[reel.id];

  return (
    <div className="h-screen bg-black relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-gray-800 to-gray-900">
        <span className="text-[160px] opacity-20 select-none">{reel.flag}</span>
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-black/30"/>

      {/* Main content */}
      <div className="absolute inset-0 flex flex-col justify-end p-6 pb-24">
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center text-lg">{reel.flag}</div>
            <span className="font-semibold text-white text-sm">{reel.creator}</span>
            {reel.verified && <span className="text-blue-400 text-xs">✓</span>}
            <span className="ml-auto text-white/50 text-xs">{reel.duration}</span>
          </div>
          <h2 className="text-2xl font-bold text-white leading-tight">{reel.title}</h2>
          <p className="text-white/80 text-sm leading-relaxed">{reel.desc}</p>
          <div className="flex gap-2 flex-wrap">
            {reel.tags.map(tag => <span key={tag} className="text-white/50 text-xs">{tag}</span>)}
          </div>
          <div className="flex items-center gap-2 text-white/50 text-xs">
            <span>♫</span><span className="truncate">{reel.music}</span>
          </div>
          <div className="flex gap-3 pt-2">
            <button onClick={() => setShowSteps(!showSteps)}
              className="flex-1 py-3 rounded-full font-bold border-2 border-white text-white text-sm">
              {showSteps ? 'Hide Recipe' : '📋 View Recipe'}
            </button>
            <button onClick={() => orderFromReel(reel)}
              className="flex-1 py-3 rounded-full font-bold text-white text-sm"
              style={{ backgroundColor: THEME.primary }}>
              🛒 Order Now
            </button>
          </div>
        </div>
      </div>

      {/* Right actions */}
      <div className="absolute right-4 bottom-32 space-y-5">
        <button onClick={() => toggleLike(reel.id)} className="flex flex-col items-center gap-1">
          <div className={`w-12 h-12 rounded-full flex items-center justify-center text-2xl transition-all active:scale-90 ${isLiked ? 'bg-red-500/40 scale-110' : 'bg-white/20'}`}>
            {isLiked ? '❤️' : '🤍'}
          </div>
          <span className="text-white text-xs font-semibold">{fmtCount(cnt?.likes ?? reel.likes)}</span>
        </button>
        <div className="flex flex-col items-center gap-1">
          <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center text-2xl">💬</div>
          <span className="text-white text-xs font-semibold">{reel.comments}</span>
        </div>
        <button onClick={() => toggleSave(reel.id)} className="flex flex-col items-center gap-1">
          <div className={`w-12 h-12 rounded-full flex items-center justify-center text-2xl transition-all active:scale-90 ${isSaved ? 'bg-yellow-500/40 scale-110' : 'bg-white/20'}`}>
            {isSaved ? '🔖' : '📑'}
          </div>
          <span className="text-white text-xs font-semibold">{fmtCount(cnt?.saves ?? reel.saves)}</span>
        </button>
      </div>

      {/* Nav dots */}
      <div className="absolute top-8 right-4 flex flex-col gap-1.5 items-center">
        {REELS.map((_, i) => (
          <button key={i} onClick={() => { setCurrentIdx(i); setShowSteps(false); }}
            className="rounded-full transition-all"
            style={{ width:'6px', height: i === currentIdx ? '20px' : '6px', backgroundColor: i === currentIdx ? THEME.primary : 'rgba(255,255,255,0.35)' }}/>
        ))}
      </div>

      {/* Up / Down nav */}
      {currentIdx > 0 && (
        <button onClick={() => navigate(-1)}
          className="absolute top-6 left-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-white/20 flex items-center justify-center text-white text-lg">↑</button>
      )}
      {currentIdx < REELS.length - 1 && (
        <button onClick={() => navigate(1)}
          className="absolute bottom-20 right-20 w-10 h-10 rounded-full bg-white/20 flex items-center justify-center text-white text-lg">↓</button>
      )}

      {/* Recipe modal */}
      {showSteps && (
        <div className="absolute inset-0 bg-black/75 flex items-end z-20" onClick={() => setShowSteps(false)}>
          <div className="w-full bg-white rounded-t-3xl p-6 max-h-[72vh] overflow-y-auto" onClick={e => e.stopPropagation()}>
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xl font-bold">{reel.title}</h3>
              <button onClick={() => setShowSteps(false)} className="text-2xl text-gray-400 hover:text-black">×</button>
            </div>
            <div className="space-y-4">
              {reel.steps.map((step, i) => (
                <div key={i} className="flex gap-3">
                  <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center font-bold text-sm flex-shrink-0">{i + 1}</div>
                  <p className="text-gray-800 pt-1">{step}</p>
                </div>
              ))}
            </div>
            <button onClick={() => orderFromReel(reel)}
              className="w-full mt-6 py-3 rounded-full font-bold text-white"
              style={{ backgroundColor: THEME.primary }}>
              Order the Real Thing →
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════
// MATCH TAB  — Connect persists, View Profile opens modal
// ═══════════════════════════════════════════════════════════════════════════
function MatchTab({ userData: _userData }: { userData: UserData }) {
  const [connectedIds,  setConnectedIds]  = useState<Set<string>>(new Set());
  const [profileModal,  setProfileModal]  = useState<Match | null>(null);

  useEffect(() => {
    setConnectedIds(new Set(lsGet<string[]>(LS.CONNECTED, [])));
  }, []);

  function toggleConnect(id: string) {
    setConnectedIds(prev => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      lsSet(LS.CONNECTED, [...next]);
      return next;
    });
  }

  return (
    <div className="pb-20">
      <div className="bg-white border-b border-gray-200 px-6 py-4 sticky top-0 z-10">
        <h1 className="text-2xl font-bold text-black">Your Matches</h1>
        <p className="text-sm text-gray-600 mt-1">People who share your food DNA</p>
      </div>
      <div className="p-4 space-y-3">
        {MATCHES.map(m => {
          const isConnected = connectedIds.has(m.id);
          return (
            <div key={m.id} className="bg-white rounded-xl border border-gray-200 p-5">
              <div className="flex items-start gap-4 mb-4">
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-green-400 to-blue-500 flex items-center justify-center text-white text-2xl font-bold flex-shrink-0">
                  {m.avatar}
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="font-bold text-lg text-black">{m.name}</h3>
                    <span className="px-2 py-0.5 bg-green-100 text-green-800 text-xs font-semibold rounded">{m.match}% match</span>
                  </div>
                  <p className="text-sm text-gray-600 mb-1">{m.uni}</p>
                  <p className="text-xs text-gray-500">{m.city}</p>
                </div>
              </div>
              <div className="flex gap-2 mb-4">
                <span className="px-3 py-1.5 bg-gray-100 rounded-full text-xs font-medium">🍽️ {m.cuisine}</span>
                <span className="px-3 py-1.5 bg-gray-100 rounded-full text-xs font-medium">🎵 {m.music}</span>
              </div>
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 mb-4">
                <p className="text-sm text-blue-900">💬 {m.icebreaker}</p>
              </div>
              <div className="flex gap-3">
                <button onClick={() => setProfileModal(m)}
                  className="flex-1 py-3 rounded-full font-bold border-2 border-gray-300 text-black text-sm">
                  View Profile
                </button>
                <button onClick={() => toggleConnect(m.id)}
                  className="flex-1 py-3 rounded-full font-bold text-white text-sm transition-colors"
                  style={{ backgroundColor: isConnected ? '#10b981' : THEME.primary }}>
                  {isConnected ? '✓ Connected' : 'Connect'}
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Profile modal */}
      {profileModal && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-end" onClick={() => setProfileModal(null)}>
          <div className="w-full bg-white rounded-t-3xl p-6" onClick={e => e.stopPropagation()}>
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-bold">{profileModal.name}</h3>
              <button onClick={() => setProfileModal(null)} className="text-2xl text-gray-400">×</button>
            </div>
            <div className="flex items-center gap-4 mb-6">
              <div className="w-20 h-20 rounded-full bg-gradient-to-br from-green-400 to-blue-500 flex items-center justify-center text-white text-3xl font-bold">
                {profileModal.avatar}
              </div>
              <div>
                <p className="font-semibold text-lg">{profileModal.name}</p>
                <p className="text-sm text-gray-600">{profileModal.uni} · {profileModal.city}</p>
                <span className="inline-block mt-1 px-3 py-1 bg-green-100 text-green-800 text-xs font-bold rounded-full">
                  {profileModal.match}% flavor match
                </span>
              </div>
            </div>
            <div className="space-y-3 mb-6">
              <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                <span className="text-xl">🍽️</span>
                <div><p className="text-xs text-gray-500">Favorite Cuisine</p><p className="font-semibold">{profileModal.cuisine}</p></div>
              </div>
              <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                <span className="text-xl">🎵</span>
                <div><p className="text-xs text-gray-500">Music Taste</p><p className="font-semibold">{profileModal.music}</p></div>
              </div>
            </div>
            <button onClick={() => { toggleConnect(profileModal.id); setProfileModal(null); }}
              className="w-full py-4 rounded-full font-bold text-white"
              style={{ backgroundColor: connectedIds.has(profileModal.id) ? '#10b981' : THEME.primary }}>
              {connectedIds.has(profileModal.id) ? '✓ Already Connected' : `Connect with ${profileModal.name.split(' ')[0]}`}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════
// PROFILE TAB  — stats derived from localStorage, badges earned dynamically
// ═══════════════════════════════════════════════════════════════════════════
function ProfileTab({ userData, onReset }: { userData: UserData; onReset: () => void }) {
  const p = userData.profile;

  // Read voice AI's order history (non-destructive)
  const orderHistory: unknown[] = lsGet(LS.ORDERS, []);
  const orderCount     = Array.isArray(orderHistory) ? orderHistory.length : 0;
  const connectedCount = lsGet<string[]>(LS.CONNECTED, []).length;
  const flavorPoints   = orderCount * 47 + userData.allCuisines.length * 85 + connectedCount * 30;

  const badges = [
    { show: userData.allCuisines.length >= 3,     icon:"🌍", label:"Explorer"     },
    { show: userData.spiceLevel === 'hot',          icon:"🔥", label:"Spice Lord"   },
    { show: orderCount > 0,                         icon:"⭐", label:"Top Rated"    },
    { show: connectedCount > 0,                     icon:"🤝", label:"Connected"    },
    { show: userData.allGenres.length >= 2,         icon:"🎵", label:"Music Lover"  },
    { show: userData.occasions.includes('midnight'),icon:"🌙", label:"Night Owl"    },
  ].filter(b => b.show);

  return (
    <div className="pb-20">
      <div className="bg-white border-b border-gray-200 px-6 py-6">
        <div className="flex items-center gap-4 mb-4">
          <div className="w-20 h-20 rounded-full bg-gradient-to-br from-green-400 to-blue-500 flex items-center justify-center text-4xl">{p.flag}</div>
          <div>
            <h1 className="text-2xl font-bold text-black">Your Profile</h1>
            <p className="text-sm text-gray-600">Living flavor DNA</p>
          </div>
        </div>
        <div className="grid grid-cols-3 gap-4 mt-4">
          <div className="text-center">
            <div className="text-2xl font-bold text-black">{flavorPoints.toLocaleString()}</div>
            <div className="text-xs text-gray-600">Flavor Points</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-black">{orderCount}</div>
            <div className="text-xs text-gray-600">Orders</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-black">{connectedCount}</div>
            <div className="text-xs text-gray-600">Connected</div>
          </div>
        </div>
      </div>

      <div className="p-4 space-y-4">
        <div className="bg-white rounded-xl border border-gray-200 p-5">
          <h3 className="font-bold text-black mb-3">Top Cuisine</h3>
          <div className="flex items-center gap-3">
            <span className="text-4xl">{p.flag}</span>
            <div>
              <div className="font-bold text-lg">{p.label}</div>
              <div className="text-sm text-gray-600">{p.region}</div>
              <div className="text-xs text-gray-500 mt-1 italic">"{p.vibe}"</div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl border border-gray-200 p-5">
          <h3 className="font-bold text-black mb-3">Your Cuisines ({userData.allCuisines.length})</h3>
          <div className="flex flex-wrap gap-2">
            {userData.allCuisines.map(id => {
              const c = getCuisine(id);
              return <span key={id} className="px-3 py-1.5 bg-gray-100 rounded-full text-sm font-medium">{c.flag} {c.label}</span>;
            })}
          </div>
        </div>

        <div className="bg-white rounded-xl border border-gray-200 p-5">
          <h3 className="font-bold text-black mb-3">Music Taste</h3>
          <div className="flex flex-wrap gap-2">
            {userData.allGenres.map(id => {
              const g = getGenre(id);
              return <span key={id} className="px-3 py-1.5 bg-gray-100 rounded-full text-sm font-medium">{g.icon} {g.label}</span>;
            })}
          </div>
        </div>

        <div className="bg-white rounded-xl border border-gray-200 p-5">
          <h3 className="font-bold text-black mb-3">Preferences</h3>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between"><span className="text-gray-600">Spice Level</span><span className="font-semibold capitalize">{userData.spiceLevel}</span></div>
            <div className="flex justify-between"><span className="text-gray-600">Dietary</span><span className="font-semibold capitalize">{userData.dietary}</span></div>
            <div className="flex justify-between"><span className="text-gray-600">Eating Style</span><span className="font-semibold capitalize">{userData.topVibe}</span></div>
            <div className="flex justify-between"><span className="text-gray-600">Occasions</span><span className="font-semibold capitalize">{userData.occasions.join(', ') || '—'}</span></div>
          </div>
        </div>

        {badges.length > 0 && (
          <div className="bg-white rounded-xl border border-gray-200 p-5">
            <h3 className="font-bold text-black mb-3">Badges Earned</h3>
            <div className="grid grid-cols-3 gap-3">
              {badges.map(b => (
                <div key={b.label} className="text-center">
                  <div className="text-3xl mb-1">{b.icon}</div>
                  <div className="text-xs font-medium">{b.label}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Reset – useful during hackathon demo to show onboarding again */}
        <button onClick={onReset}
          className="w-full py-3 rounded-full border-2 border-gray-200 text-gray-500 font-semibold text-sm hover:border-gray-400 transition-colors">
          Reset Profile (Start Over)
        </button>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════
// BOTTOM NAV
// ═══════════════════════════════════════════════════════════════════════════
function BottomNav({ tab, setTab }: { tab: string; setTab: (t: string) => void }) {
  const tabs = [
    { id:'food',    label:'Food',    icon:'🍽️' },
    { id:'reels',   label:'Reels',   icon:'📱' },
    { id:'match',   label:'Match',   icon:'🤝' },
    { id:'profile', label:'Profile', icon:'👤' },
  ];
  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-2 py-2">
      <div className="flex justify-around items-center">
        {tabs.map(t => (
          <button key={t.id} onClick={() => setTab(t.id)}
            className="flex flex-col items-center gap-1 py-2 px-4 rounded-lg"
            style={{ color: tab === t.id ? THEME.primary : THEME.gray }}>
            <span className="text-xl">{t.icon}</span>
            <span className="text-xs font-semibold">{t.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════
// MAIN APP
// ═══════════════════════════════════════════════════════════════════════════
function MainApp({ userData, onReset }: { userData: UserData; onReset: () => void }) {
  const [tab, setTab] = useState('food');
  return (
    <div className="min-h-screen" style={{ backgroundColor: THEME.bg }}>
      {tab === 'food'    && <FoodTab    userData={userData}/>}
      {tab === 'reels'   && <ReelsTab/>}
      {tab === 'match'   && <MatchTab   userData={userData}/>}
      {tab === 'profile' && <ProfileTab userData={userData} onReset={onReset}/>}
      <BottomNav tab={tab} setTab={setTab}/>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════
// ROOT  — skip onboarding if localStorage profile already exists
// ═══════════════════════════════════════════════════════════════════════════
export default function FlavorForge() {
  const [phase,    setPhase]    = useState<'loading' | 'onboarding' | 'complete' | 'app'>('loading');
  const [userData, setUserData] = useState<UserData | null>(null);

  useEffect(() => {
  const saved = sessionStorage.getItem(LS.PROFILE);
  if (saved) {
    const parsed = JSON.parse(saved);
    setUserData(parsed);
    setPhase('app');
  } else {
    setPhase('onboarding');
  }
}, []);

  function handleQuizDone(data: UserData) {
    setUserData(data);
    setPhase('complete');
  }

  function handleReset() {
    sessionStorage.removeItem(LS.PROFILE);
    setUserData(null);
    setPhase('onboarding');
  }

  if (phase === 'loading') {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="w-8 h-8 rounded-full border-2 border-gray-200 border-t-green-500 animate-spin"/>
      </div>
    );
  }

  return (
    <>
      {phase === 'onboarding' && <Onboarding onDone={handleQuizDone}/>}
      {phase === 'complete'   && userData && <ProfileComplete userData={userData} onEnter={() => setPhase('app')}/>}
      {phase === 'app'        && userData && <MainApp userData={userData} onReset={handleReset}/>}
    </>
  );
}