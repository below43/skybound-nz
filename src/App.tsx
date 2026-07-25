import { useState, useEffect } from 'react'
import skyboundLogo from '@/imports/SkyboundLogo.png'
import skyboundLogoTrimmed from '@/imports/SkyboundLogo-trimmed.png'

// ─── Colour tokens ────────────────────────────────────────────────────────────
const C = {
  navy:    '#0F3460',
  blue:    '#1A6FD4',
  azure:   '#2D7FF9',
  emerald: '#10B981',
  ink:     '#0D1B2A',
  slate:   '#374151',
  muted:   '#6B7280',
  border:  '#E5E8EF',
  surface: '#F7F9FC',
  white:   '#FFFFFF',
}

// ─── Minimal icon set ─────────────────────────────────────────────────────────
const Icon = {
  Menu: () => (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
      <path d="M3 5h14M3 10h14M3 15h14" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/>
    </svg>
  ),
  X: () => (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
      <path d="M5 5l10 10M15 5L5 15" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/>
    </svg>
  ),
  ArrowRight: ({ size = 14 }: { size?: number }) => (
    <svg width={size} height={size} viewBox="0 0 14 14" fill="none">
      <path d="M2 7h10M8 3l4 4-4 4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
  Check: () => (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
      <path d="M3 8l3.5 3.5L13 4" stroke={C.azure} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
  // Capability / service icons
  Code: () => (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
      <path d="M6 7L2 10l4 3M14 7l4 3-4 3M11 5l-2 10" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
  Link: () => (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
      <path d="M9 11a4 4 0 006 0l2-2a4 4 0 00-6-6L9.5 4.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/>
      <path d="M11 9a4 4 0 00-6 0L3 11a4 4 0 006 6l1.5-1.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/>
    </svg>
  ),
  Monitor: () => (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
      <rect x="2" y="3" width="16" height="11" rx="1.5" stroke="currentColor" strokeWidth="1.3"/>
      <path d="M7 17h6M10 14v3" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/>
    </svg>
  ),
  Cloud: () => (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
      <path d="M15.5 13A3.5 3.5 0 0015 6h-.3A5.5 5.5 0 104.5 13.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/>
    </svg>
  ),
  Workflow: () => (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
      <circle cx="4" cy="10" r="2" stroke="currentColor" strokeWidth="1.3"/>
      <circle cx="16" cy="4" r="2" stroke="currentColor" strokeWidth="1.3"/>
      <circle cx="16" cy="16" r="2" stroke="currentColor" strokeWidth="1.3"/>
      <path d="M6 9.3L14 5M6 10.7L14 15" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/>
    </svg>
  ),
  Shield: () => (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
      <path d="M10 2L3 5v4.5c0 4 3.1 7.7 7 8.5 3.9-.8 7-4.5 7-8.5V5L10 2z" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round"/>
      <path d="M7 10l2 2 4-4" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
  BarChart: () => (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
      <rect x="3" y="9" width="3.5" height="8" rx="0.8" stroke="currentColor" strokeWidth="1.3"/>
      <rect x="8.25" y="5" width="3.5" height="12" rx="0.8" stroke="currentColor" strokeWidth="1.3"/>
      <rect x="13.5" y="2" width="3.5" height="15" rx="0.8" stroke="currentColor" strokeWidth="1.3"/>
    </svg>
  ),
  Database: () => (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
      <ellipse cx="10" cy="5" rx="7" ry="2.5" stroke="currentColor" strokeWidth="1.3"/>
      <path d="M3 5v5c0 1.4 3.1 2.5 7 2.5s7-1.1 7-2.5V5" stroke="currentColor" strokeWidth="1.3"/>
      <path d="M3 10v5c0 1.4 3.1 2.5 7 2.5s7-1.1 7-2.5v-5" stroke="currentColor" strokeWidth="1.3"/>
    </svg>
  ),
  Calendar: () => (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
      <rect x="2" y="4" width="16" height="14" rx="1.5" stroke="currentColor" strokeWidth="1.3"/>
      <path d="M2 8h16M7 2v4M13 2v4" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/>
    </svg>
  ),
  Heart: () => (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
      <path d="M10 17S3 12.5 3 7.5A3.5 3.5 0 019.5 5.5c.2 0 .35.03.5.06A3.5 3.5 0 0117 7.5C17 12.5 10 17 10 17z" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round"/>
    </svg>
  ),
  Dollar: () => (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
      <path d="M10 2v16M14.5 5.5H7.75a3.25 3.25 0 000 6.5h4.5a3.25 3.25 0 010 6.5H5.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/>
    </svg>
  ),
  Settings: () => (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
      <circle cx="10" cy="10" r="2.5" stroke="currentColor" strokeWidth="1.3"/>
      <path d="M10 2v2M10 16v2M4 4l1.4 1.4M14.6 14.6L16 16M2 10h2M16 10h2M4 16l1.4-1.4M14.6 5.4L16 4" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/>
    </svg>
  ),
  Building: () => (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
      <rect x="3" y="2" width="9" height="16" rx="0.8" stroke="currentColor" strokeWidth="1.3"/>
      <path d="M12 7h5v11H12M6 6h3M6 9.5h3M6 13h3M15 10.5h1M15 13.5h1" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/>
    </svg>
  ),
  Migration: () => (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
      <path d="M5 10h10M11 6l4 4-4 4" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/>
      <rect x="1" y="5" width="5" height="10" rx="1" stroke="currentColor" strokeWidth="1.3"/>
      <rect x="14" y="5" width="5" height="10" rx="1" stroke="currentColor" strokeWidth="1.3"/>
    </svg>
  ),
  Support: () => (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
      <circle cx="10" cy="10" r="7.5" stroke="currentColor" strokeWidth="1.3"/>
      <circle cx="10" cy="10" r="3" stroke="currentColor" strokeWidth="1.3"/>
      <path d="M10 2.5v5M10 12.5v5M2.5 10h5M12.5 10h5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/>
    </svg>
  ),
  Rules: () => (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
      <path d="M4 5h12M4 9h8M4 13h10M4 17h6" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/>
    </svg>
  ),
  Finance: () => (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
      <path d="M3 17l3.5-5 3.5 2.5 3.5-6 3.5 3" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
  Globe: () => (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
      <circle cx="10" cy="10" r="7.5" stroke="currentColor" strokeWidth="1.3"/>
      <path d="M10 2.5c-2 2.5-3 4.7-3 7.5s1 5 3 7.5M10 2.5c2 2.5 3 4.7 3 7.5s-1 5-3 7.5M2.5 10h15" stroke="currentColor" strokeWidth="1.3"/>
    </svg>
  ),
  MapPin: () => (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
      <path d="M7 1.5A3.5 3.5 0 013.5 5C3.5 8 7 12.5 7 12.5S10.5 8 10.5 5A3.5 3.5 0 007 1.5z" stroke="currentColor" strokeWidth="1.1"/>
      <circle cx="7" cy="5" r="1.25" stroke="currentColor" strokeWidth="1.1"/>
    </svg>
  ),
  Mail: () => (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
      <rect x="1" y="3" width="12" height="8" rx="1.2" stroke="currentColor" strokeWidth="1.1"/>
      <path d="M1 4l6 4 6-4" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round"/>
    </svg>
  ),
  LinkedIn: () => (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor">
      <path d="M11.93 11.93H9.85V8.68c0-.77-.01-1.77-1.08-1.77-1.08 0-1.25.84-1.25 1.71v3.31H5.44V5.25h2v.91h.03c.28-.53.97-1.08 2-.1 2.13 0 2.52 1.4 2.52 3.23v3.54h-.06zM3.11 4.34a1.2 1.2 0 110-2.4 1.2 1.2 0 010 2.4zm1.01 7.59H2.1V5.25h2.02v6.68zM12.93 0H1.07C.48 0 0 .45 0 1v12c0 .55.48 1 1.07 1h11.86c.59 0 1.07-.45 1.07-1V1c0-.55-.48-1-1.07-1z"/>
    </svg>
  ),
}

// ─── Abstract hero graphic ────────────────────────────────────────────────────
const HeroGraphic = () => (
  <svg viewBox="30 20 420 320" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
    {/* Soft glow */}
    <ellipse cx="240" cy="180" rx="200" ry="150" fill="url(#glow)" opacity="0.35"/>

    {/* Concentric arcs */}
    <path d="M60 280 Q240 20 420 280" stroke="url(#arcBlue)" strokeWidth="1" strokeDasharray="6 4" opacity="0.5"/>
    <path d="M90 290 Q240 50 390 290" stroke="url(#arcBlue)" strokeWidth="1" strokeDasharray="4 6" opacity="0.4"/>
    <path d="M120 295 Q240 80 360 295" stroke="url(#arcBlue)" strokeWidth="1" strokeDasharray="3 5" opacity="0.3"/>

    {/* Node cluster — cloud/network */}
    {/* Central hub */}
    <circle cx="240" cy="175" r="22" fill="url(#nodeCenter)" opacity="0.95"/>
    <circle cx="240" cy="175" r="30" stroke={C.azure} strokeWidth="1" opacity="0.25"/>
    <circle cx="240" cy="175" r="38" stroke={C.azure} strokeWidth="0.5" opacity="0.12"/>

    {/* Orbiting nodes */}
    {[
      [145, 120], [335, 120], [145, 230], [335, 230],
      [195, 80],  [285, 80],  [195, 270], [285, 270],
    ].map(([cx, cy], i) => (
      <g key={i}>
        <line x1={cx} y1={cy} x2="240" y2="175" stroke={C.azure} strokeWidth="0.8" opacity="0.2"/>
        <circle cx={cx} cy={cy} r={i < 4 ? 9 : 6} fill={i < 4 ? `${C.blue}18` : `${C.azure}12`} stroke={i < 4 ? C.blue : C.azure} strokeWidth="0.8" opacity="0.6"/>
      </g>
    ))}

    {/* Floating labels */}
    <g opacity="0.7">
      <rect x="96" y="138" width="68" height="20" rx="4" fill="white" opacity="0.9"/>
      <text x="130" y="152" textAnchor="middle" fontSize="7.5" fontFamily="Inter,sans-serif" fontWeight="500" fill={C.navy}>Applications</text>

      <rect x="316" y="138" width="68" height="20" rx="4" fill="white" opacity="0.9"/>
      <text x="350" y="152" textAnchor="middle" fontSize="7.5" fontFamily="Inter,sans-serif" fontWeight="500" fill={C.navy}>Cloud Platform</text>

      <rect x="96" y="222" width="68" height="20" rx="4" fill="white" opacity="0.9"/>
      <text x="130" y="236" textAnchor="middle" fontSize="7.5" fontFamily="Inter,sans-serif" fontWeight="500" fill={C.navy}>Integrations</text>

      <rect x="316" y="222" width="68" height="20" rx="4" fill="white" opacity="0.9"/>
      <text x="350" y="236" textAnchor="middle" fontSize="7.5" fontFamily="Inter,sans-serif" fontWeight="500" fill={C.navy}>Security</text>
    </g>

    {/* Centre label */}
    <text x="240" y="171" textAnchor="middle" fontSize="8" fontFamily="Inter,sans-serif" fontWeight="700" fill="white" opacity="0.9">SkyGen</text>
    <text x="240" y="182" textAnchor="middle" fontSize="6" fontFamily="Inter,sans-serif" fontWeight="400" fill="white" opacity="0.7">Platform</text>

    <defs>
      <radialGradient id="glow" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor={C.azure} stopOpacity="0.3"/>
        <stop offset="100%" stopColor={C.azure} stopOpacity="0"/>
      </radialGradient>
      <linearGradient id="nodeCenter" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor={C.navy}/>
        <stop offset="100%" stopColor={C.blue}/>
      </linearGradient>
      <linearGradient id="arcBlue" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stopColor={C.azure} stopOpacity="0"/>
        <stop offset="50%" stopColor={C.azure} stopOpacity="1"/>
        <stop offset="100%" stopColor={C.azure} stopOpacity="0"/>
      </linearGradient>
    </defs>
  </svg>
)

// ─── SkyGen simple diagram ─────────────────────────────────────────────────────
const SkyGenDiagram = () => {
  const layers = [
    { label: 'Applications', color: C.blue, bg: `${C.blue}10` },
    { label: 'Business Services', color: C.navy, bg: `${C.navy}08` },
    { label: 'Cloud Infrastructure', color: C.emerald, bg: `${C.emerald}10` },
  ]
  return (
    <div className="flex flex-col items-center gap-0">
      {layers.map((l, i) => (
        <div key={i} className="flex flex-col items-center">
          <div className="px-8 py-2.5 rounded-xl text-xs font-semibold border w-52 text-center"
            style={{ background: l.bg, borderColor: l.color + '25', color: l.color }}>
            {l.label}
          </div>
          {i < layers.length - 1 && (
            <div className="flex flex-col items-center py-1">
              <div className="w-px h-4" style={{ background: `${C.azure}40` }}/>
              <svg width="10" height="6" viewBox="0 0 10 6" fill="none">
                <path d="M1 1l4 4 4-4" stroke={C.azure} strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
          )}
        </div>
      ))}
    </div>
  )
}

// ─── Nav ──────────────────────────────────────────────────────────────────────
const NAV_LINKS = [
  { label: 'Services',      id: 'services' },
  { label: 'Industries',    id: 'industries' },
  { label: 'Why Skybound',  id: 'why' },
  { label: 'Approach',      id: 'approach' },
  { label: 'AI',            id: 'ai' },
]

const Nav = ({ scrolled }: { scrolled: boolean }) => {
  const [open, setOpen] = useState(false)
  const go = (id: string) => { setOpen(false); document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }) }

  return (
    <header className="fixed top-0 inset-x-0 z-50 transition-all duration-300"
      style={{
        background: scrolled ? 'rgba(255,255,255,0.97)' : 'transparent',
        backdropFilter: scrolled ? 'blur(16px)' : 'none',
        boxShadow: scrolled ? '0 1px 0 rgba(0,0,0,0.06)' : 'none',
      }}>
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          <img src={skyboundLogo} alt="Skybound Consulting" className="h-9 object-contain"/>
        </button>

        <nav className="hidden md:flex items-center gap-7">
          {NAV_LINKS.map(l => (
            <button key={l.id} onClick={() => go(l.id)}
              className={`cursor-pointer text-sm font-medium transition-colors hover:text-blue-600 ${scrolled ? 'text-slate-700' : 'text-gray-800'}`}>
              {l.label}
            </button>
          ))}
        </nav>

        <a href="mailto:hello@skybound.co.nz"
          className="hidden md:inline-flex items-center gap-1.5 text-sm font-semibold px-4 py-2 rounded-lg text-white transition-opacity hover:opacity-90"
          style={{ background: C.blue }}>
          Contact Us
        </a>

        <button className="md:hidden cursor-pointer" style={{ color: C.ink }} onClick={() => setOpen(v => !v)}>
          {open ? <Icon.X/> : <Icon.Menu/>}
        </button>
      </div>

      {open && (
        <div className="md:hidden bg-white border-t px-6 py-5 flex flex-col gap-4" style={{ borderColor: C.border }}>
          {NAV_LINKS.map(l => (
            <button key={l.id} onClick={() => go(l.id)} className="cursor-pointer text-sm font-medium text-left text-slate-700 transition-colors hover:text-blue-600">
              {l.label}
            </button>
          ))}
          <a href="mailto:hello@skybound.co.nz"
            className="text-sm font-semibold text-white px-4 py-2.5 rounded-lg text-center"
            style={{ background: C.blue }}>
            Contact Us
          </a>
        </div>
      )}
    </header>
  )
}

// ─── Hero ─────────────────────────────────────────────────────────────────────
const Hero = () => (
  <section className="relative min-h-screen flex items-center overflow-hidden"
    style={{ background: `linear-gradient(160deg, #f0f5ff 0%, #e8f0fe 45%, #f5f9ff 100%)` }}>
    {/* Subtle dot grid */}
    <div className="absolute inset-0 opacity-30"
      style={{ backgroundImage: `radial-gradient(circle, ${C.azure}20 1px, transparent 1px)`, backgroundSize: '28px 28px' }}/>
    {/* Gradient orb top-right */}
    <div className="absolute -top-20 -right-20 w-[500px] h-[500px] rounded-full opacity-20 blur-3xl pointer-events-none"
      style={{ background: `radial-gradient(circle, ${C.azure}, transparent 70%)` }}/>

    <div className="relative max-w-7xl mx-auto px-6 pt-24 pb-16 grid md:grid-cols-2 gap-12 items-center">
      <div>
        <div className="inline-flex items-center gap-2 text-xs font-semibold px-3 py-1.5 rounded-full mb-7"
          style={{ background: `${C.blue}12`, color: C.blue, border: `1px solid ${C.blue}25` }}>
          <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: C.blue }}/>
          New Zealand · Enterprise Software Consultancy
        </div>
        <h1 className="text-5xl md:text-[3.4rem] font-bold tracking-tight leading-[1.1] mb-6" style={{ color: C.ink }}>
          Software Built Around<br/>
          <span style={{ color: C.navy }}>Your Business</span>
        </h1>
        <p className="text-base leading-relaxed mb-3 max-w-xl" style={{ color: C.slate }}>
          We design and build modern software that streamlines operations, connects systems and supports the way your organisation works.
        </p>
        <p className="text-base leading-relaxed mb-10 max-w-xl" style={{ color: C.muted }}>
          From healthcare and finance to complex operational environments, we create secure, scalable solutions that simplify business processes and enable future growth.
        </p>
        <div className="flex flex-wrap gap-3">
          <a href="mailto:hello@skybound.co.nz"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold text-white transition-all hover:opacity-90 hover:-translate-y-px"
            style={{ background: `linear-gradient(135deg, ${C.navy}, ${C.blue})`, boxShadow: `0 4px 18px ${C.blue}40` }}>
            Start a Conversation
            <Icon.ArrowRight/>
          </a>
          <button onClick={() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })}
            className="cursor-pointer inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold transition-all hover:bg-white"
            style={{ color: C.navy, border: `1.5px solid ${C.navy}25`, background: 'rgba(255,255,255,0.6)' }}>
            Our Services
            <Icon.ArrowRight/>
          </button>
        </div>
      </div>

      <div className="flex justify-center items-center">
        <div className="w-full max-w-xl aspect-[4/3]">
          <HeroGraphic/>
        </div>
      </div>
    </div>
  </section>
)

// ─── What We Do ───────────────────────────────────────────────────────────────
const SERVICES = [
  {
    icon: <Icon.Code/>,
    title: 'Custom Software',
    body: "Applications designed around your business—not forced into off-the-shelf software.",
    color: C.navy,
  },
  {
    icon: <Icon.Link/>,
    title: 'Systems Integration',
    body: "Connect existing business systems, third-party platforms and cloud services into one seamless solution.",
    color: C.blue,
  },
  {
    icon: <Icon.Monitor/>,
    title: 'Mobile & Web Applications',
    body: "Modern web portals and mobile applications that provide a consistent experience across every device.",
    color: C.azure,
  },
  {
    icon: <Icon.Cloud/>,
    title: 'Cloud Platforms',
    body: "Secure, scalable Microsoft Azure solutions designed for performance, reliability and long-term growth.",
    color: C.emerald,
  },
]

const WhatWeDo = () => (
  <section id="services" className="py-24" style={{ background: C.white }}>
    <div className="max-w-7xl mx-auto px-6">
      <div className="mb-14 max-w-xl">
        <p className="text-xs font-semibold uppercase tracking-widest mb-3" style={{ color: C.azure }}>What We Do</p>
        <h2 className="text-3xl md:text-4xl font-bold" style={{ color: C.ink }}>
          Solutions that fit how you work.
        </h2>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {SERVICES.map((s, i) => (
          <div key={i}
            className="p-7 rounded-2xl border group cursor-default transition-all duration-300 hover:shadow-lg hover:-translate-y-1"
            style={{ border: `1px solid ${C.border}`, background: C.surface }}>
            <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-6 transition-colors duration-200"
              style={{ background: `${s.color}12`, color: s.color }}>
              {s.icon}
            </div>
            <h3 className="text-base font-semibold mb-2.5" style={{ color: C.ink }}>{s.title}</h3>
            <p className="text-sm leading-relaxed" style={{ color: C.muted }}>{s.body}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
)

// ─── Industries ───────────────────────────────────────────────────────────────
const INDUSTRIES = [
  {
    icon: <Icon.Heart/>,
    name: 'Healthcare',
    color: C.navy,
    items: ['Scheduling', 'Clinical workflows', 'Patient systems'],
  },
  {
    icon: <Icon.Finance/>,
    name: 'Finance',
    color: C.blue,
    items: ['Business processes', 'Billing', 'Compliance', 'Reporting'],
  },
  {
    icon: <Icon.Settings/>,
    name: 'Commercial',
    color: C.azure,
    items: ['Operations', 'Workflow automation', 'Business intelligence'],
  },
  {
    icon: <Icon.Building/>,
    name: 'Government & Not-for-Profit',
    color: C.emerald,
    items: ['Secure platforms', 'Public services', 'Complex approvals', 'Integration'],
  },
]

const Industries = () => (
  <section id="industries" className="py-24" style={{ background: `linear-gradient(180deg, #f0f5ff 0%, #e8f0fe 100%)` }}>
    <div className="max-w-7xl mx-auto px-6">
      <div className="mb-14">
        <p className="text-xs font-semibold uppercase tracking-widest mb-3" style={{ color: C.azure }}>Industries</p>
        <h2 className="text-3xl md:text-4xl font-bold" style={{ color: C.ink }}>Sectors we serve.</h2>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {INDUSTRIES.map((ind, i) => (
          <div key={i}
            className="p-7 rounded-2xl border transition-all duration-300 hover:shadow-lg hover:-translate-y-1"
            style={{ background: C.white, border: `1px solid ${C.border}` }}>
            <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-5"
              style={{ background: `${ind.color}12`, color: ind.color }}>
              {ind.icon}
            </div>
            <h3 className="text-base font-bold mb-4" style={{ color: C.ink }}>{ind.name}</h3>
            <ul className="space-y-1.5">
              {ind.items.map((item, j) => (
                <li key={j} className="flex items-center gap-2 text-xs font-medium" style={{ color: C.muted }}>
                  <span className="w-1 h-1 rounded-full flex-shrink-0" style={{ background: ind.color }}/>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  </section>
)

// ─── Why Skybound ─────────────────────────────────────────────────────────────
const FEATURES = [
  'Experienced software architects',
  'Modern Microsoft technologies',
  'Long-term partnerships',
  'Practical, business-focused solutions',
]

const WhySkybound = () => (
  <section id="why" className="py-24" style={{ background: C.white }}>
    <div className="max-w-7xl mx-auto px-6">
      <div className="grid md:grid-cols-2 gap-16 items-center">
        {/* Text */}
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest mb-3" style={{ color: C.azure }}>Why Skybound</p>
          <h2 className="text-3xl md:text-4xl font-bold mb-6" style={{ color: C.ink }}>
            Experience That<br/>Reduces Risk
          </h2>
          <p className="text-base leading-relaxed mb-3" style={{ color: C.slate }}>
            Successful software projects require more than good developers.
          </p>
          <p className="text-base leading-relaxed mb-10" style={{ color: C.muted }}>
            Our team combines decades of experience designing enterprise systems with a practical understanding of business operations, ensuring technology supports people—not the other way around.
          </p>
          <ul className="space-y-4">
            {FEATURES.map((f, i) => (
              <li key={i} className="flex items-center gap-3">
                <div className="w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0"
                  style={{ background: `${C.azure}14`, border: `1px solid ${C.azure}25` }}>
                  <Icon.Check/>
                </div>
                <span className="text-sm font-medium" style={{ color: C.slate }}>{f}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Visual stat block */}
        <div className="grid grid-cols-2 gap-4">
          {[
            { num: '20+', label: 'Years of enterprise experience' },
            { num: '100%', label: 'Cloud-native solutions' },
            { num: 'NZ', label: 'Based in Christchurch' },
            { num: '∞', label: 'Long-term partnerships' },
          ].map((s, i) => (
            <div key={i}
              className="p-7 rounded-2xl flex flex-col justify-center"
              style={{
                background: i % 2 === 0
                  ? `linear-gradient(135deg, ${C.navy}08, ${C.blue}10)`
                  : `linear-gradient(135deg, ${C.azure}08, ${C.navy}06)`,
                border: `1px solid ${C.border}`,
              }}>
              <div className="text-3xl font-bold mb-1" style={{ color: C.navy }}>{s.num}</div>
              <div className="text-xs leading-snug" style={{ color: C.muted }}>{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  </section>
)

// ─── Capabilities ─────────────────────────────────────────────────────────────
const CAPABILITIES = [
  { icon: <Icon.Code/>,      label: 'Enterprise Software' },
  { icon: <Icon.Workflow/>,  label: 'Workflow Automation' },
  { icon: <Icon.Link/>,      label: 'API Integration' },
  { icon: <Icon.Cloud/>,     label: 'Cloud Migration' },
  { icon: <Icon.BarChart/>,  label: 'Reporting & Analytics' },
  { icon: <Icon.Shield/>,    label: 'Identity & Security' },
  { icon: <Icon.Rules/>,     label: 'Business Rules' },
  { icon: <Icon.Calendar/>,  label: 'Scheduling Systems' },
  { icon: <Icon.Dollar/>,    label: 'Financial Systems' },
  { icon: <Icon.Heart/>,     label: 'Healthcare Integration' },
  { icon: <Icon.Migration/>, label: 'Data Migration' },
  { icon: <Icon.Support/>,   label: 'Support & Maintenance' },
]

const Capabilities = () => (
  <section id="capabilities" className="py-24" style={{ background: `linear-gradient(180deg, #f0f5ff 0%, #e8f0fe 100%)` }}>
    <div className="max-w-7xl mx-auto px-6">
      <div className="mb-14">
        <p className="text-xs font-semibold uppercase tracking-widest mb-3" style={{ color: C.azure }}>Our Capabilities</p>
        <h2 className="text-3xl md:text-4xl font-bold" style={{ color: C.ink }}>What we deliver.</h2>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-3">
        {CAPABILITIES.map((cap, i) => (
          <div key={i}
            className="flex flex-col items-center text-center gap-3 py-6 px-4 rounded-2xl border transition-all duration-200 hover:shadow-md hover:border-blue-200 hover:-translate-y-1 group"
            style={{ background: C.white, border: `1px solid ${C.border}` }}>
            <div className="w-10 h-10 rounded-xl flex items-center justify-center group-hover:text-white transition-all duration-200"
              style={{ background: `${C.navy}0a`, color: C.navy }}
              onMouseEnter={e => {
                const el = e.currentTarget
                el.style.background = C.blue
                el.style.color = 'white'
              }}
              onMouseLeave={e => {
                const el = e.currentTarget
                el.style.background = `${C.navy}0a`
                el.style.color = C.navy
              }}>
              {cap.icon}
            </div>
            <span className="text-xs font-semibold leading-tight" style={{ color: C.slate }}>{cap.label}</span>
          </div>
        ))}
      </div>
    </div>
  </section>
)

// ─── Approach ─────────────────────────────────────────────────────────────────
const STEPS = [
  { num: '01', name: 'Understand', desc: 'We learn how your business works.' },
  { num: '02', name: 'Design',     desc: 'We create a practical solution.' },
  { num: '03', name: 'Build',      desc: 'Modern software developed iteratively.' },
  { num: '04', name: 'Deploy',     desc: 'Carefully managed implementation.' },
  { num: '05', name: 'Evolve',     desc: 'Ongoing support and continuous improvement.' },
]

const Approach = () => (
  <section id="approach" className="py-24" style={{ background: C.white }}>
    <div className="max-w-7xl mx-auto px-6">
      <div className="mb-14">
        <p className="text-xs font-semibold uppercase tracking-widest mb-3" style={{ color: C.azure }}>Our Approach</p>
        <h2 className="text-3xl md:text-4xl font-bold" style={{ color: C.ink }}>How we work.</h2>
      </div>

      {/* Horizontal timeline */}
      <div className="relative">
        {/* Connecting line (desktop) */}
        <div className="hidden lg:block absolute top-[2.25rem] left-0 right-0 h-px"
          style={{ background: `linear-gradient(to right, transparent, ${C.azure}40 10%, ${C.azure}40 90%, transparent)` }}/>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
          {STEPS.map((s, i) => (
            <div key={i} className="relative flex flex-col items-center lg:items-center text-left lg:text-center">
              {/* Step dot */}
              <div className="relative w-[4.5rem] h-[4.5rem] rounded-2xl flex items-center justify-center mb-5 z-10 flex-shrink-0"
                style={{ background: `linear-gradient(135deg, ${C.navy}, ${C.blue})`, boxShadow: `0 4px 14px ${C.blue}30` }}>
                <span className="text-sm font-bold text-white">{s.num}</span>
              </div>
              <h3 className="text-base font-bold mb-1.5" style={{ color: C.ink }}>{s.name}</h3>
              <p className="text-xs leading-relaxed" style={{ color: C.muted }}>{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  </section>
)

// ─── Technology ───────────────────────────────────────────────────────────────
const TECHNOLOGIES = [
  { name: 'Microsoft Azure', abbr: 'Az' },
  { name: '.NET',            abbr: '.N' },
  { name: 'Angular',         abbr: 'Ng' },
  { name: 'TypeScript',      abbr: 'TS' },
  { name: 'SQL Server',      abbr: 'SQL' },
  { name: 'Power BI',        abbr: 'BI' },
]

const tColors = [C.navy, C.blue, C.azure, C.slate, C.navy, C.blue, C.azure, C.emerald, C.slate]

const Technology = () => (
  <section id="technology" className="py-24" style={{ background: `linear-gradient(180deg, #f0f5ff 0%, #e8f0fe 100%)` }}>
    <div className="max-w-7xl mx-auto px-6">
      <div className="mb-14">
        <p className="text-xs font-semibold uppercase tracking-widest mb-3" style={{ color: C.azure }}>Technology</p>
        <h2 className="text-3xl font-bold mb-4" style={{ color: C.ink }}>Our stack.</h2>
      </div>
      <div className="flex flex-wrap gap-3 mb-8">
        {TECHNOLOGIES.map((tech, i) => (
          <div key={i}
            className="flex items-center gap-2.5 px-4 py-2.5 rounded-xl border transition-all hover:shadow-md hover:-translate-y-px"
            style={{ background: C.white, border: `1px solid ${C.border}` }}>
            <div className="w-7 h-7 rounded-lg flex items-center justify-center text-[9px] font-black text-white flex-shrink-0"
              style={{ background: `linear-gradient(135deg, ${tColors[i]}, ${tColors[(i + 2) % tColors.length]})` }}>
              {tech.abbr}
            </div>
            <span className="text-sm font-medium" style={{ color: C.slate }}>{tech.name}</span>
          </div>
        ))}
      </div>
      <p className="text-sm" style={{ color: C.muted }}>
        We select technology based on what best fits the problem, with a strong focus on modern Microsoft cloud platforms.
      </p>
    </div>
  </section>
)

// ─── SkyGen (small section) ───────────────────────────────────────────────────
const SkyGen = () => (
  <section id="skygen" className="py-20" style={{ background: C.white }}>
    <div className="max-w-7xl mx-auto px-6">
      <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest mb-3" style={{ color: C.azure }}>SkyGen</p>
          <h2 className="text-2xl font-bold mb-4" style={{ color: C.ink }}>Powered by SkyGen</h2>
          <p className="text-sm leading-relaxed" style={{ color: C.muted }}>
            Our solutions are built using SkyGen, our internal application platform that provides proven capabilities such as authentication, security, workflow and integrations. This allows us to focus on solving your business challenges while reducing delivery risk and accelerating development.
          </p>
        </div>
        <div className="flex justify-center">
          <SkyGenDiagram/>
        </div>
      </div>
    </div>
  </section>
)

// ─── AI ───────────────────────────────────────────────────────────────────────
const AI_CAPABILITIES = [
  {
    title: 'Intelligent Workflow Automation',
    desc: 'Embed AI-driven decision logic into operational workflows—automating approvals, routing and exception handling that previously required manual review.',
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
        <path d="M10 2a8 8 0 100 16A8 8 0 0010 2z" stroke="currentColor" strokeWidth="1.3"/>
        <path d="M7 10l2 2 4-4" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M10 6v1M10 13v1M6 10H5M15 10h-1" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round"/>
      </svg>
    ),
  },
  {
    title: 'Document & Data Extraction',
    desc: 'Process unstructured documents—forms, clinical notes, invoices, contracts—and extract structured data that flows directly into your business systems.',
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
        <rect x="4" y="2" width="12" height="16" rx="1.5" stroke="currentColor" strokeWidth="1.3"/>
        <path d="M7 6h6M7 9h6M7 12h4" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/>
        <path d="M13 14l2 2" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/>
        <circle cx="13" cy="13.5" r="2" stroke="currentColor" strokeWidth="1.1"/>
      </svg>
    ),
  },
  {
    title: 'Conversational Interfaces',
    desc: 'Surface business data and trigger actions through natural language—giving staff and customers an intuitive interface to complex systems without bespoke training.',
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
        <path d="M3 5a2 2 0 012-2h10a2 2 0 012 2v7a2 2 0 01-2 2H8l-4 3V5z" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round"/>
        <path d="M7 8h6M7 11h4" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/>
      </svg>
    ),
  },
  {
    title: 'Predictive & Analytical Models',
    desc: 'Apply machine learning to operational data—forecasting demand, flagging anomalies, scoring risk—integrated directly into the platforms your teams already use.',
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
        <path d="M3 15l4-5 3 3 3-6 4 3" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/>
        <circle cx="16" cy="4" r="2" stroke="currentColor" strokeWidth="1.2"/>
      </svg>
    ),
  },
]

const AI = () => (
  <section id="ai" className="py-24" style={{ background: `linear-gradient(180deg, #f0f5ff 0%, #e8f0fe 100%)` }}>
    <div className="max-w-7xl mx-auto px-6">
      {/* Header */}
      <div className="grid md:grid-cols-2 gap-12 items-end mb-14">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest mb-3" style={{ color: C.azure }}>Artificial Intelligence</p>
          <h2 className="text-3xl md:text-4xl font-bold" style={{ color: C.ink }}>
            AI built into<br/>your operations.
          </h2>
        </div>
        <div>
          <p className="text-sm leading-relaxed" style={{ color: C.muted }}>
            We integrate practical AI capabilities directly into the software platforms we build—not as standalone tools, but as embedded intelligence that makes your systems smarter and your people more effective. Every AI feature we deliver is grounded in your real data and operational context.
          </p>
        </div>
      </div>

      {/* Capability cards */}
      <div className="grid sm:grid-cols-2 gap-5 mb-12">
        {AI_CAPABILITIES.map((cap, i) => (
          <div key={i}
            className="p-7 rounded-2xl border transition-all duration-300 hover:shadow-lg hover:-translate-y-1 group"
            style={{ background: C.white, border: `1px solid ${C.border}` }}>
            <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-5 transition-all duration-200"
              style={{ background: `${C.navy}0a`, color: C.navy }}
              onMouseEnter={e => { const el = e.currentTarget; el.style.background = C.blue; el.style.color = 'white' }}
              onMouseLeave={e => { const el = e.currentTarget; el.style.background = `${C.navy}0a`; el.style.color = C.navy }}>
              {cap.icon}
            </div>
            <h3 className="text-base font-semibold mb-2.5" style={{ color: C.ink }}>{cap.title}</h3>
            <p className="text-sm leading-relaxed" style={{ color: C.muted }}>{cap.desc}</p>
          </div>
        ))}
      </div>

      {/* Anchor statement */}
      <div className="rounded-2xl p-8 flex flex-col md:flex-row items-start md:items-center gap-6"
        style={{ background: `linear-gradient(135deg, ${C.navy}08, ${C.blue}10)`, border: `1px solid ${C.navy}12` }}>
        <div className="w-12 h-12 rounded-2xl flex items-center justify-center flex-shrink-0"
          style={{ background: `linear-gradient(135deg, ${C.navy}, ${C.blue})` }}>
          <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
            <path d="M11 3a8 8 0 100 16A8 8 0 0011 3z" stroke="white" strokeWidth="1.4"/>
            <path d="M8 11h6M11 8v6" stroke="white" strokeWidth="1.4" strokeLinecap="round"/>
          </svg>
        </div>
        <div>
          <div className="text-sm font-semibold mb-1" style={{ color: C.ink }}>Pragmatic by design</div>
          <p className="text-sm leading-relaxed" style={{ color: C.muted }}>
            We don't build AI for its own sake. Every capability we deliver is chosen because it solves a real problem in your organisation—reducing manual effort, improving accuracy or surfacing insight that was previously out of reach.
          </p>
        </div>
      </div>
    </div>
  </section>
)

// ─── Final CTA ────────────────────────────────────────────────────────────────
const CTA = () => (
  <section className="py-24"
    style={{ background: `linear-gradient(135deg, ${C.navy} 0%, #1a52c2 50%, ${C.blue} 100%)` }}>
    <div className="max-w-3xl mx-auto px-6 text-center">
      <h2 className="text-3xl md:text-4xl font-bold text-white mb-5">
        {"Let's build something that lasts."}
      </h2>
      <p className="text-base mb-10 max-w-xl mx-auto" style={{ color: 'rgba(255,255,255,0.7)' }}>
        Whether you're replacing legacy software, modernising business processes or building something entirely new, we'd love to talk.
      </p>
      <a href="mailto:hello@skybound.nz"
        className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl text-sm font-semibold bg-white transition-all hover:bg-blue-50 shadow-xl"
        style={{ color: C.navy }}>
        Contact Skybound
        <Icon.ArrowRight/>
      </a>
    </div>
  </section>
)

// ─── Footer ───────────────────────────────────────────────────────────────────
const Footer = () => (
  <footer style={{ background: C.ink }}>
    <div className="max-w-7xl mx-auto px-6 py-12 grid sm:grid-cols-3 gap-10">
      <div>
        <img src={skyboundLogoTrimmed} alt="Skybound Consulting" className="h-8 object-contain mb-4 brightness-0 invert opacity-85"/>
        <p className="text-xs leading-relaxed" style={{ color: 'rgba(255,255,255,0.4)' }}>
          Enterprise software consultancy.<br/>Christchurch, New Zealand.
        </p>
      </div>

      <div>
        <div className="text-[10px] font-semibold uppercase tracking-widest mb-4" style={{ color: 'rgba(255,255,255,0.3)' }}>Navigation</div>
        <ul className="space-y-2.5">
          {NAV_LINKS.map(l => (
            <li key={l.id}>
              <button onClick={() => document.getElementById(l.id)?.scrollIntoView({ behavior: 'smooth' })}
                className="text-xs transition-colors hover:text-white" style={{ color: 'rgba(255,255,255,0.45)' }}>
                {l.label}
              </button>
            </li>
          ))}
        </ul>
      </div>

      <div>
        <div className="text-[10px] font-semibold uppercase tracking-widest mb-4" style={{ color: 'rgba(255,255,255,0.3)' }}>Contact</div>
        <div className="space-y-3">
          <div className="flex items-center gap-2 text-xs" style={{ color: 'rgba(255,255,255,0.45)' }}>
            <Icon.MapPin/>Christchurch, New Zealand
          </div>
          <a href="mailto:hello@skybound.co.nz"
            className="flex items-center gap-2 text-xs transition-colors hover:text-white"
            style={{ color: 'rgba(255,255,255,0.45)' }}>
            <Icon.Mail/>hello@skybound.co.nz
          </a>
          {/* <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer"
            className="flex items-center gap-2 text-xs transition-colors hover:text-white"
            style={{ color: 'rgba(255,255,255,0.45)' }}>
            <Icon.LinkedIn/>LinkedIn
          </a> */}
        </div>
      </div>
    </div>

    <div className="max-w-7xl mx-auto px-6 py-5 border-t flex flex-col sm:flex-row justify-between items-center gap-2"
      style={{ borderColor: 'rgba(255,255,255,0.05)' }}>
      <p className="text-[11px]" style={{ color: 'rgba(255,255,255,0.25)' }}>
        © {new Date().getFullYear()} Skybound Consulting Ltd. All rights reserved.
      </p>
      <p className="text-[11px]" style={{ color: 'rgba(255,255,255,0.18)' }}>Christchurch · New Zealand</p>
    </div>
  </footer>
)

// ─── App ──────────────────────────────────────────────────────────────────────
export default function App() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 48)
    window.addEventListener('scroll', handler, { passive: true })
    return () => window.removeEventListener('scroll', handler)
  }, [])

  return (
    <div className="min-h-screen">
      <Nav scrolled={scrolled}/>
      <Hero/>
      <WhatWeDo/>
      <Industries/>
      <WhySkybound/>
      <Capabilities/>
      <Approach/>
      <Technology/>
      <SkyGen/>
      <AI/>
      <CTA/>
      <Footer/>
    </div>
  )
}
