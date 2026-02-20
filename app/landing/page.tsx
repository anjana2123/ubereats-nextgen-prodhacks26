'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

// ─── Uber Eats exact brand tokens ────────────────────────────────────────────
const G = '#06c167';
const BK = '#000000';
const WH = '#ffffff';
const LG = '#f6f6f6';
const MG = '#545454';

// ─── Feature cards data ───────────────────────────────────────────────────────
const FEATURES = [
  {
    id: 'voice',
    href: '/',
    emoji: '🎙️',
    tag: 'CORE EXPERIENCE',
    title: 'UberEats AI',
    subtitle: 'Voice-Powered Ordering',
    desc: 'Speak naturally. Our AI understands context, mood, and history — then orders for you. Say "I want biryani from somewhere new" and watch it work.',
    bullets: [
      'Understands complex, natural requests',
      'Scans your order history intelligently',
      'Top 3 picks + one-tap confirm',
    ],
    accent: G,
    badgeText: 'LIVE',
    badgeBg: G,
    bgPattern: 'radial-gradient(ellipse at 80% 20%, rgba(6,193,103,0.12) 0%, transparent 60%)',
  },
  {
    id: 'flavorforge',
    href: '/flavorforge',
    emoji: '🔥',
    tag: 'DISCOVERY',
    title: 'FlavorForge',
    subtitle: 'Your Food Identity',
    desc: 'Build your flavor DNA through a quick quiz. Get restaurant matches, watch food reels, and connect with people who eat like you.',
    bullets: [
      'Personalized taste profile quiz',
      'Short-form food content reels',
      'Match with food-compatible people',
    ],
    accent: '#ff6b35',
    badgeText: 'NEW',
    badgeBg: '#ff6b35',
    bgPattern: 'radial-gradient(ellipse at 20% 80%, rgba(255,107,53,0.12) 0%, transparent 60%)',
  },
  {
    id: 'uberfits',
    href: '/uberfits',
    emoji: '🏃',
    tag: 'WELLNESS',
    title: 'UberFit',
    subtitle: 'Nutrition Meets Delivery',
    desc: 'AI-generated daily meal plans built around your goals. Every meal links to UberEats delivery or gives you a full recipe. Push the boulder every day.',
    bullets: [
      'Precision macro calculation (Mifflin-St Jeor)',
      'AI meal variety — never repeats within a week',
      'One-tap order from your daily plan',
    ],
    accent: G,
    badgeText: 'NEW',
    badgeBg: G,
    bgPattern: 'radial-gradient(ellipse at 50% 10%, rgba(6,193,103,0.12) 0%, transparent 60%)',
  },
];

// ─── Animated counter ─────────────────────────────────────────────────────────
function Counter({ target, suffix = '' }: { target: number; suffix?: string }) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    let start = 0;
    const step = target / 60;
    const timer = setInterval(() => {
      start += step;
      if (start >= target) { setCount(target); clearInterval(timer); }
      else setCount(Math.floor(start));
    }, 16);
    return () => clearInterval(timer);
  }, [target]);
  return <>{count.toLocaleString()}{suffix}</>;
}

// ─── Feature Card ─────────────────────────────────────────────────────────────
function FeatureCard({ feature, index }: { feature: typeof FEATURES[0]; index: number }) {
  const [hovered, setHovered] = useState(false);

  return (
    <Link
      href={feature.href}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        display: 'block',
        background: WH,
        border: `2px solid ${hovered ? feature.accent : '#e8e8e8'}`,
        borderRadius: 20,
        padding: '36px 32px',
        cursor: 'pointer',
        textDecoration: 'none',
        position: 'relative',
        overflow: 'hidden',
        transition: 'border-color 0.2s, transform 0.2s, box-shadow 0.2s',
        transform: hovered ? 'translateY(-4px)' : 'translateY(0)',
        boxShadow: hovered
          ? `0 20px 60px rgba(0,0,0,0.10), 0 0 0 1px ${feature.accent}20`
          : '0 2px 12px rgba(0,0,0,0.04)',
        animationDelay: `${index * 0.1}s`,
      }}>

      {/* Background glow */}
      <div style={{
        position: 'absolute', inset: 0, pointerEvents: 'none',
        background: feature.bgPattern,
        opacity: hovered ? 1 : 0,
        transition: 'opacity 0.3s',
      }} />

      {/* Badge */}
      <div style={{
        display: 'inline-flex', alignItems: 'center',
        background: feature.badgeBg, color: WH,
        fontSize: 10, fontWeight: 800, letterSpacing: '0.08em',
        padding: '4px 10px', borderRadius: 100,
        marginBottom: 20,
      }}>
        {feature.badgeText}
      </div>

      {/* Tag */}
      <div style={{
        fontSize: 11, fontWeight: 700, color: feature.accent,
        letterSpacing: '0.12em', marginBottom: 8,
      }}>
        {feature.tag}
      </div>

      {/* Emoji + Title */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 8 }}>
        <span style={{ fontSize: 36 }}>{feature.emoji}</span>
        <div>
          <div style={{ fontSize: 26, fontWeight: 900, color: BK, lineHeight: 1.1 }}>
            {feature.title}
          </div>
          <div style={{ fontSize: 14, color: MG, fontWeight: 500, marginTop: 2 }}>
            {feature.subtitle}
          </div>
        </div>
      </div>

      {/* Divider */}
      <div style={{ height: 1, background: '#f0f0f0', margin: '20px 0' }} />

      {/* Description */}
      <p style={{
        fontSize: 15, color: MG, lineHeight: 1.65,
        marginBottom: 20, fontWeight: 400,
      }}>
        {feature.desc}
      </p>

      {/* Bullets */}
      <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 24px 0', display: 'flex', flexDirection: 'column', gap: 8 }}>
        {feature.bullets.map(b => (
          <li key={b} style={{ display: 'flex', alignItems: 'flex-start', gap: 10, fontSize: 13, color: '#333' }}>
            <span style={{
              width: 18, height: 18, borderRadius: '50%',
              background: `${feature.accent}18`,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              flexShrink: 0, marginTop: 1,
            }}>
              <svg width="8" height="8" viewBox="0 0 8 8" fill="none">
                <path d="M1 4l2 2 4-4" stroke={feature.accent} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </span>
            {b}
          </li>
        ))}
      </ul>

      {/* CTA */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <span style={{ fontSize: 14, fontWeight: 700, color: feature.accent }}>
          Open feature →
        </span>
        <div style={{
          width: 36, height: 36, borderRadius: '50%',
          background: hovered ? feature.accent : `${feature.accent}15`,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          transition: 'background 0.2s',
        }}>
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
            <path d="M3 7h8M8 4l3 3-3 3"
              stroke={hovered ? WH : feature.accent}
              strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>
      </div>
    </Link>
  );
}

// ─── Main Landing Page ────────────────────────────────────────────────────────
export default function LandingPage() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', fn);
    return () => window.removeEventListener('scroll', fn);
  }, []);

  return (
    <div style={{ minHeight: '100vh', background: WH, fontFamily: "'UberMove', 'UberMoveText', -apple-system, BlinkMacSystemFont, 'Helvetica Neue', Arial, sans-serif" }}>

      {/* ── Navbar ──────────────────────────────────────────────────────────── */}
      <nav style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
        background: scrolled ? 'rgba(255,255,255,0.95)' : WH,
        backdropFilter: scrolled ? 'blur(12px)' : 'none',
        borderBottom: scrolled ? '1px solid #f0f0f0' : '1px solid transparent',
        transition: 'all 0.3s',
        padding: '0 32px',
        height: 64,
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      }}>
        {/* Logo */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 0 }}>
          <span style={{ fontSize: 22, fontWeight: 900, color: BK, letterSpacing: '-0.5px' }}>Uber</span>
          <span style={{ fontSize: 22, fontWeight: 900, color: G, letterSpacing: '-0.5px' }}>Eats</span>
          <span style={{
            marginLeft: 10, fontSize: 10, fontWeight: 700,
            color: G, background: `${G}15`,
            padding: '3px 8px', borderRadius: 100, letterSpacing: '0.08em'
          }}>
            NEXT GEN
          </span>
        </div>

        {/* Nav links */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <Link href="/" style={{
            padding: '10px 20px', borderRadius: 100,
            fontSize: 14, fontWeight: 600, color: BK,
            textDecoration: 'none', transition: 'background 0.15s',
          }}
          onMouseEnter={e => (e.currentTarget.style.background = LG)}
          onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}>
            Voice AI
          </Link>
          <Link href="/flavorforge" style={{
            padding: '10px 20px', borderRadius: 100,
            fontSize: 14, fontWeight: 600, color: BK,
            textDecoration: 'none', transition: 'background 0.15s',
          }}
          onMouseEnter={e => (e.currentTarget.style.background = LG)}
          onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}>
            FlavorForge
          </Link>
          {/* ── UberFit added to nav ── */}
          <Link href="/uberfits" style={{
            padding: '10px 20px', borderRadius: 100,
            fontSize: 14, fontWeight: 600, color: BK,
            textDecoration: 'none', transition: 'background 0.15s',
          }}
          onMouseEnter={e => (e.currentTarget.style.background = LG)}
          onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}>
            UberFit
          </Link>
          <Link href="/" style={{
            padding: '10px 22px', borderRadius: 100,
            fontSize: 14, fontWeight: 700, color: WH,
            background: BK, textDecoration: 'none',
          }}>
            Get Started
          </Link>
        </div>
      </nav>

      {/* ── Hero ────────────────────────────────────────────────────────────── */}
      <section style={{
        paddingTop: 140, paddingBottom: 80,
        paddingLeft: 32, paddingRight: 32,
        maxWidth: 900, margin: '0 auto',
        textAlign: 'center',
      }}>
        {/* Top pill */}
        <div style={{
          display: 'inline-flex', alignItems: 'center', gap: 8,
          background: `${G}12`, border: `1px solid ${G}30`,
          padding: '8px 18px', borderRadius: 100, marginBottom: 32,
        }}>
          <span style={{ width: 7, height: 7, borderRadius: '50%', background: G, display: 'inline-block' }}/>
          <span style={{ fontSize: 13, fontWeight: 600, color: G, letterSpacing: '0.04em' }}>
            BTG ProdHacks 2026 — Product Track Submission
          </span>
        </div>

        {/* Main headline */}
        <h1 style={{
          fontSize: 'clamp(44px, 7vw, 80px)',
          fontWeight: 900, color: BK,
          lineHeight: 1.05, letterSpacing: '-2px',
          marginBottom: 24,
        }}>
          Food ordering,{' '}
          <span style={{
            color: G,
            background: `linear-gradient(135deg, #06c167, #04a857)`,
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
          }}>
            reimagined
          </span>
          <br />from the ground up.
        </h1>

        {/* Subhead */}
        <p style={{
          fontSize: 'clamp(16px, 2.5vw, 20px)',
          color: MG, lineHeight: 1.6,
          maxWidth: 580, margin: '0 auto 40px',
          fontWeight: 400,
        }}>
          Three features that transform how you discover, order, and experience food —
          powered by voice AI, social discovery, and wellness intelligence.
        </p>

        {/* CTA group */}
        <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link href="/" style={{
            padding: '16px 36px', borderRadius: 100,
            background: G, color: WH,
            fontSize: 16, fontWeight: 700,
            textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: 8,
            boxShadow: `0 4px 24px ${G}40`,
          }}>
            🎙️ Try Voice AI
          </Link>
          <Link href="/flavorforge" style={{
            padding: '16px 36px', borderRadius: 100,
            background: WH, color: BK,
            border: '2px solid #e8e8e8',
            fontSize: 16, fontWeight: 700,
            textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: 8,
          }}>
            🔥 Explore FlavorForge
          </Link>
          <Link href="/uberfits" style={{
            padding: '16px 36px', borderRadius: 100,
            background: WH, color: BK,
            border: '2px solid #e8e8e8',
            fontSize: 16, fontWeight: 700,
            textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: 8,
          }}>
            Start UberFit
          </Link>
        </div>

        {/* Stats bar */}
        <div style={{
          display: 'flex', gap: 0, justifyContent: 'center',
          marginTop: 64, borderTop: '1px solid #f0f0f0', paddingTop: 40,
          flexWrap: 'wrap',
        }}>
          {[
            { label: 'Voice commands understood', value: 50, suffix: '+' },
            { label: 'Scenario types handled', value: 12, suffix: '' },
            { label: 'Avg response time', value: 2, suffix: 's' },
            { label: 'Features built', value: 3, suffix: '' },
          ].map((stat, i) => (
            <div key={i} style={{
              padding: '0 40px',
              borderRight: i < 3 ? '1px solid #f0f0f0' : 'none',
              textAlign: 'center',
            }}>
              <div style={{ fontSize: 36, fontWeight: 900, color: BK, letterSpacing: '-1px' }}>
                <Counter target={stat.value} suffix={stat.suffix} />
              </div>
              <div style={{ fontSize: 12, color: '#999', fontWeight: 500, marginTop: 4, letterSpacing: '0.02em' }}>
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── Feature Cards ───────────────────────────────────────────────────── */}
      <section style={{ padding: '20px 32px 80px', maxWidth: 1200, margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: 52 }}>
          <div style={{ fontSize: 12, fontWeight: 700, color: G, letterSpacing: '0.12em', marginBottom: 12 }}>
            THE PLATFORM
          </div>
          <h2 style={{ fontSize: 36, fontWeight: 900, color: BK, letterSpacing: '-1px', margin: 0 }}>
            Three features, one vision.
          </h2>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: 24,
        }}>
          {FEATURES.map((f, i) => (
            <FeatureCard key={f.id} feature={f} index={i} />
          ))}
        </div>
      </section>

      {/* ── How it works strip ──────────────────────────────────────────────── */}
      <section style={{ background: BK, padding: '72px 32px', textAlign: 'center' }}>
        <div style={{ maxWidth: 900, margin: '0 auto' }}>
          <div style={{ fontSize: 12, fontWeight: 700, color: G, letterSpacing: '0.12em', marginBottom: 16 }}>
            HOW IT WORKS
          </div>
          <h2 style={{
            fontSize: 'clamp(28px, 4vw, 48px)',
            fontWeight: 900, color: WH,
            letterSpacing: '-1.5px', marginBottom: 56, lineHeight: 1.1,
          }}>
            From craving to doorstep.<br />
            <span style={{ color: G }}>Hands-free.</span>
          </h2>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 8 }}>
            {[
              { step: '01', icon: '🗣️', title: 'Speak freely', body: 'Say anything. "I want something spicy but not from places I\'ve tried."' },
              { step: '02', icon: '🧠', title: 'AI understands', body: 'Parses intent, checks your order history, applies filters.' },
              { step: '03', icon: '📋', title: 'Top 3 shown', body: 'Best-matched restaurants surface instantly with reasoning.' },
              { step: '04', icon: '✅', title: 'Confirm & done', body: 'Say "order the first one" — it places it. You\'re done.' },
            ].map(s => (
              <div key={s.step} style={{ padding: '28px 20px', textAlign: 'center' }}>
                <div style={{ fontSize: 11, fontWeight: 800, color: G, letterSpacing: '0.1em', marginBottom: 16 }}>{s.step}</div>
                <div style={{ fontSize: 32, marginBottom: 12 }}>{s.icon}</div>
                <div style={{ fontSize: 16, fontWeight: 700, color: WH, marginBottom: 8 }}>{s.title}</div>
                <div style={{ fontSize: 13, color: '#999', lineHeight: 1.6 }}>{s.body}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Final CTA ───────────────────────────────────────────────────────── */}
      <section style={{ padding: '80px 32px', textAlign: 'center', background: WH }}>
        <div style={{ maxWidth: 600, margin: '0 auto' }}>
          <h2 style={{
            fontSize: 'clamp(28px, 4vw, 44px)',
            fontWeight: 900, color: BK,
            letterSpacing: '-1.5px', marginBottom: 16, lineHeight: 1.1,
          }}>
            Ready to experience the future of food ordering?
          </h2>
          <p style={{ fontSize: 16, color: MG, marginBottom: 36, lineHeight: 1.6 }}>
            Start with a voice command. Discover through FlavorForge. Fuel your fitness with UberFit.
          </p>
          <Link href="/" style={{
            display: 'inline-flex', alignItems: 'center', gap: 10,
            padding: '18px 44px', borderRadius: 100,
            background: G, color: WH,
            fontSize: 17, fontWeight: 800,
            textDecoration: 'none',
            boxShadow: `0 8px 32px ${G}40`,
          }}>
            🎙️ Start Ordering with Voice
          </Link>
        </div>
      </section>

      {/* ── Footer ──────────────────────────────────────────────────────────── */}
      <footer style={{
        borderTop: '1px solid #f0f0f0',
        padding: '28px 32px',
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        flexWrap: 'wrap', gap: 16,
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
          <span style={{ fontWeight: 900, color: BK }}>Uber</span>
          <span style={{ fontWeight: 900, color: G }}>Eats</span>
          <span style={{ fontSize: 12, color: '#999', marginLeft: 8 }}>BTG ProdHacks 2026</span>
        </div>
        <div style={{ display: 'flex', gap: 24 }}>
          {[
            { label: 'Voice AI', href: '/' },
            { label: 'FlavorForge', href: '/flavorforge' },
            { label: 'UberFit', href: '/uberfits' },
          ].map(l => (
            <Link key={l.label} href={l.href} style={{
              fontSize: 13, color: MG, textDecoration: 'none', fontWeight: 500,
            }}>
              {l.label}
            </Link>
          ))}
        </div>
      </footer>
    </div>
  );
}