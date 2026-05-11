"use client";

import { useState } from "react";
import {
  Compass,
  Search,
  TrendingUp,
  Users,
  Zap,
  Bell,
  ChevronRight,
  Check,
  Star,
  Menu,
  X,
} from "lucide-react";

// ─── Types ───────────────────────────────────────────────────────────────────

interface MicroNiche {
  name: string;
  opportunityScore: number;
  cpmLow: number;
  cpmHigh: number;
  competition: "Low" | "Medium" | "High";
  demographics: string;
  firstMoverGrade: "A" | "B" | "C";
}

// ─── Mock Data ──────────────────────────────────────────────────────────────

const MOCK_NICHES: Record<string, MicroNiche[]> = {
  gaming: [
    {
      name: "Minimalist Gaming Desk Setup under $200",
      opportunityScore: 91,
      cpmLow: 4.2,
      cpmHigh: 7.8,
      competition: "Low",
      demographics: "18-24 | Male | NA",
      firstMoverGrade: "A",
    },
    {
      name: "Elden Ring Chalice Dungeon Guides",
      opportunityScore: 84,
      cpmLow: 3.8,
      cpmHigh: 6.5,
      competition: "Low",
      demographics: "25-34 | Male | NA/EU",
      firstMoverGrade: "A",
    },
    {
      name: "Mobile Gaming Accessories under $50",
      opportunityScore: 78,
      cpmLow: 2.9,
      cpmHigh: 5.1,
      competition: "Medium",
      demographics: "18-30 | All | Global",
      firstMoverGrade: "B",
    },
  ],
  fitness: [
    {
      name: "Home Workout for Men over 40",
      opportunityScore: 88,
      cpmLow: 3.5,
      cpmHigh: 6.2,
      competition: "Low",
      demographics: "40-55 | Male | NA",
      firstMoverGrade: "A",
    },
    {
      name: "Calisthenics for Complete Beginners",
      opportunityScore: 85,
      cpmLow: 3.1,
      cpmHigh: 5.7,
      competition: "Medium",
      demographics: "16-28 | All | Global",
      firstMoverGrade: "A",
    },
    {
      name: "Keto Diet for PCOS — Real Meal Plans",
      opportunityScore: 82,
      cpmLow: 4.0,
      cpmHigh: 7.2,
      competition: "Low",
      demographics: "20-38 | Female | NA",
      firstMoverGrade: "A",
    },
  ],
  cooking: [
    {
      name: "Budget Air Fryer Recipes under $3/serving",
      opportunityScore: 87,
      cpmLow: 3.2,
      cpmHigh: 5.8,
      competition: "Low",
      demographics: "25-45 | Female | NA",
      firstMoverGrade: "A",
    },
    {
      name: "Iron Deficiency — Heme vs Non-Heme Foods",
      opportunityScore: 79,
      cpmLow: 4.5,
      cpmHigh: 8.0,
      competition: "Low",
      demographics: "18-35 | Female | NA/EU",
      firstMoverGrade: "B",
    },
    {
      name: "One-Pan Moroccan Tagines for Students",
      opportunityScore: 75,
      cpmLow: 2.8,
      cpmHigh: 4.9,
      competition: "Medium",
      demographics: "18-28 | All | EU/Global",
      firstMoverGrade: "B",
    },
  ],
};

const FALLBACK_NICHES: MicroNiche[] = [
  {
    name: "Minimalist Productivity for Remote Workers",
    opportunityScore: 89,
    cpmLow: 3.9,
    cpmHigh: 6.8,
    competition: "Low",
    demographics: "22-38 | All | NA/EU",
    firstMoverGrade: "A",
  },
  {
    name: "DIY Smart Home under $300 — No Subscription",
    opportunityScore: 83,
    cpmLow: 3.4,
    cpmHigh: 5.9,
    competition: "Low",
    demographics: "25-45 | Male | NA",
    firstMoverGrade: "A",
  },
  {
    name: "Vintage Camera Restoration on a Budget",
    opportunityScore: 76,
    cpmLow: 2.7,
    cpmHigh: 4.6,
    competition: "Medium",
    demographics: "18-35 | All | Global",
    firstMoverGrade: "B",
  },
];

// ─── Components ─────────────────────────────────────────────────────────────

function NavBar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-white border-b border-[#fed7aa] shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-[#c2410c] flex items-center justify-center">
              <Compass className="w-5 h-5 text-white" />
            </div>
            <span className="font-bold text-xl text-[#1c1917]">NicheFinder</span>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            <a
              href="#how-it-works"
              className="text-sm font-medium text-[#78716c] hover:text-[#c2410c] transition-colors relative group"
            >
              How It Works
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#c2410c] transition-all group-hover:w-full" />
            </a>
            <a
              href="#pricing"
              className="text-sm font-medium text-[#78716c] hover:text-[#c2410c] transition-colors relative group"
            >
              Pricing
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#c2410c] transition-all group-hover:w-full" />
            </a>
            <a
              href="#"
              className="text-sm font-medium text-[#78716c] hover:text-[#c2410c] transition-colors"
            >
              Login
            </a>
            <a
              href="#hero"
              className="px-4 py-2 bg-[#c2410c] text-white text-sm font-semibold rounded-lg hover:bg-[#9a3009] transition-colors flex items-center gap-2"
            >
              Find Your Niche
              <ChevronRight className="w-4 h-4" />
            </a>
          </div>

          {/* Mobile toggle */}
          <button
            className="md:hidden p-2 text-[#78716c]"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="md:hidden bg-white border-t border-[#fed7aa] px-4 py-4 flex flex-col gap-4">
          <a href="#how-it-works" className="text-sm font-medium text-[#78716c]" onClick={() => setMobileOpen(false)}>How It Works</a>
          <a href="#pricing" className="text-sm font-medium text-[#78716c]" onClick={() => setMobileOpen(false)}>Pricing</a>
          <a href="#" className="text-sm font-medium text-[#78716c]" onClick={() => setMobileOpen(false)}>Login</a>
          <a href="#hero" className="px-4 py-2 bg-[#c2410c] text-white text-sm font-semibold rounded-lg hover:bg-[#9a3009] transition-colors text-center" onClick={() => setMobileOpen(false)}>
            Find Your Niche
          </a>
        </div>
      )}
    </nav>
  );
}

function Hero() {
  const [query, setQuery] = useState("");
  const [demoStarted, setDemoStarted] = useState(false);

  function handleSearch() {
    if (!query.trim()) return;
    setDemoStarted(true);
    const el = document.getElementById("niche-preview");
    if (el) el.scrollIntoView({ behavior: "smooth", block: "center" });
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Enter") handleSearch();
  }

  return (
    <section id="hero" className="relative overflow-hidden bg-[#fef9f3] pt-20 pb-24 px-4 sm:px-6 lg:px-8">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-30 pointer-events-none">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#fed7aa" strokeWidth="0.5" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      <div className="relative max-w-7xl mx-auto">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#fed7aa]/50 rounded-full text-sm text-[#c2410c] font-medium mb-6 animate-fade-in">
            <Zap className="w-4 h-4" />
            AI-Powered Micro-Niche Discovery
          </div>
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-[#1c1917] leading-tight mb-6 animate-slide-up">
            Stop guessing.
            <br />
            <span className="text-[#c2410c]">Start winning.</span>
          </h1>
          <p className="text-lg sm:text-xl text-[#78716c] mb-10 max-w-2xl mx-auto animate-slide-up" style={{ animationDelay: "0.1s" }}>
            Every successful creator found an underserved corner. NicheFinder gives you the map — so you can claim yours before someone else does.
          </p>

          {/* Search box */}
          <div className="relative max-w-xl mx-auto animate-slide-up" style={{ animationDelay: "0.2s" }}>
            <div className="flex items-center bg-white rounded-2xl shadow-lg border border-[#fed7aa] overflow-hidden">
              <Search className="absolute left-4 w-5 h-5 text-[#78716c]" />
              <input
                type="text"
                placeholder="Try 'gaming', 'fitness', 'cooking'..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={handleKeyDown}
                className="w-full pl-12 pr-32 py-4 text-[#1c1917] placeholder-[#78716c] bg-transparent outline-none text-base"
              />
              <button
                onClick={handleSearch}
                className="absolute right-2 top-2 bottom-2 px-5 bg-[#c2410c] text-white font-semibold rounded-xl hover:bg-[#9a3009] transition-colors"
              >
                Find Your Niche
              </button>
            </div>
          </div>
        </div>

        {/* Hero visual */}
        <div className="max-w-4xl mx-auto mt-8 animate-fade-in" style={{ animationDelay: "0.4s" }}>
          <div className="bg-white rounded-2xl border border-[#fed7aa] shadow-xl p-6 sm:p-8">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-[#fed7aa]" />
                <span className="text-sm font-medium text-[#78716c]">Live Preview</span>
              </div>
              <span className="text-xs text-[#78716c]">NicheFinder v1.0</span>
            </div>

            {!demoStarted ? (
              <div className="flex flex-col items-center justify-center py-12 text-center">
                <Compass className="w-16 h-16 text-[#fed7aa] mb-4" />
                <p className="text-[#78716c] text-base">Enter a broad interest above to see micro-niches surface in real-time</p>
                <p className="text-sm text-[#fed7aa] mt-2">Try "gaming", "fitness", or "cooking"</p>
              </div>
            ) : (
              <NichePreview niches={MOCK_NICHES[query.toLowerCase()] || FALLBACK_NICHES} />
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

function NichePreview({ niches }: { niches: MicroNiche[] }) {
  const [loading, setLoading] = useState(true);

  useState(() => {
    const timer = setTimeout(() => setLoading(false), 1500);
    return () => clearTimeout(timer);
  });

  // Force re-render to trigger animation
  const [, setTick] = useState(0);
  useState(() => {
    setTimeout(() => setTick(1), 100);
  });

  return (
    <div>
      {loading ? (
        <div className="grid gap-4">
          {[1, 2, 3].map((i) => (
            <div key={i} className="shimmer h-32 rounded-xl" />
          ))}
        </div>
      ) : (
        <div className="grid gap-4">
          {niches.map((niche, i) => (
            <MicroNicheCard key={i} niche={niche} index={i} />
          ))}
        </div>
      )}
    </div>
  );
}

function MicroNicheCard({ niche, index }: { niche: MicroNiche; index: number }) {
  function OpportunityBadge({ score }: { score: number }) {
    if (score >= 80) return <span className="px-2 py-0.5 bg-[#16a34a]/10 text-[#16a34a] text-xs font-semibold rounded-full">{score}/100</span>;
    if (score >= 60) return <span className="px-2 py-0.5 bg-[#c2410c]/10 text-[#c2410c] text-xs font-semibold rounded-full">{score}/100</span>;
    return <span className="px-2 py-0.5 bg-[#78716c]/10 text-[#78716c] text-xs font-semibold rounded-full">{score}/100</span>;
  }

  function CompetitionBadge({ level }: { level: "Low" | "Medium" | "High" }) {
    const colors = {
      Low: "bg-[#16a34a]/10 text-[#16a34a]",
      Medium: "bg-[#c2410c]/10 text-[#c2410c]",
      High: "bg-red-100 text-red-700",
    };
    return <span className={`px-2 py-0.5 text-xs font-semibold rounded-full ${colors[level]}`}>{level} Competition</span>;
  }

  return (
    <div
      className="border border-[#fed7aa] rounded-xl p-4 hover:shadow-md hover:-translate-y-1 transition-all duration-200 animate-slide-up"
      style={{ animationDelay: `${index * 0.15}s` }}
    >
      <div className="flex flex-col sm:flex-row sm:items-center gap-4">
        <div className="flex-1">
          <h3 className="font-semibold text-[#1c1917] text-sm sm:text-base mb-2">{niche.name}</h3>
          <div className="flex flex-wrap gap-2 items-center">
            <OpportunityBadge score={niche.opportunityScore} />
            <CompetitionBadge level={niche.competition} />
            <span className="px-2 py-0.5 bg-[#0d9488]/10 text-[#0d9488] text-xs font-semibold rounded-full">Grade {niche.firstMoverGrade}</span>
          </div>
        </div>
        <div className="text-right">
          <p className="text-xs text-[#78716c] mb-1">Est. CPM</p>
          <p className="font-bold text-[#1c1917]">${niche.cpmLow.toFixed(2)} - ${niche.cpmHigh.toFixed(2)}</p>
        </div>
        <div className="text-right hidden sm:block">
          <p className="text-xs text-[#78716c] mb-1">Audience</p>
          <p className="text-sm text-[#78716c]">{niche.demographics}</p>
        </div>
      </div>
    </div>
  );
}

function Features() {
  const features = [
    {
      icon: Compass,
      title: "Micro-Niche Discovery",
      desc: "Our AI breaks any broad category into hundreds of specific micro-niches — the ones big enough for an audience, small enough to own.",
      color: "bg-[#c2410c]/10 text-[#c2410c]",
    },
    {
      icon: TrendingUp,
      title: "CPM & Revenue Estimates",
      desc: "See real advertising rate ranges per niche — not generic numbers. Know your earning potential before you record a single video.",
      color: "bg-[#0d9488]/10 text-[#0d9488]",
    },
    {
      icon: Users,
      title: "Competition Scoring",
      desc: "Saturation analysis across YouTube and TikTok. We grade each micro-niche Low / Medium / High so you know exactly what you're walking into.",
      color: "bg-[#16a34a]/10 text-[#16a34a]",
    },
    {
      icon: Zap,
      title: "First-Mover Opportunity Score",
      desc: "A proprietary grade (A/B/C) that tells you how much white space exists. A = wide open. C = getting crowded. Pick accordingly.",
      color: "bg-[#c2410c]/10 text-[#c2410c]",
    },
    {
      icon: Search,
      title: "Audience Demographics",
      desc: "Age, gender, geography — broken down per micro-niche. Build for the audience that's actually there, not the one you wish was there.",
      color: "bg-[#0d9488]/10 text-[#0d9488]",
    },
    {
      icon: Bell,
      title: "Trending Niche Alerts",
      desc: "Set alerts on niches you're watching. When search interest spikes or a niche starts trending, you get notified before the wave hits.",
      color: "bg-[#16a34a]/10 text-[#16a34a]",
    },
  ];

  return (
    <section id="features" className="bg-white py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-[#1c1917] mb-4">
            Everything you need to find your edge
          </h2>
          <p className="text-lg text-[#78716c] max-w-2xl mx-auto">
            Six powerful signals, unified in one dashboard. No more guessing which niche to pick — you'll have the data to decide with confidence.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f, i) => (
            <div
              key={i}
              className="border border-[#fed7aa] rounded-2xl p-6 hover:shadow-md hover:-translate-y-1 transition-all duration-200 group"
            >
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${f.color}`}>
                <f.icon className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-[#1c1917] text-lg mb-2">{f.title}</h3>
              <p className="text-[#78716c] text-sm leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function HowItWorks() {
  const steps = [
    {
      num: "01",
      title: "Enter a Broad Interest",
      desc: "Type in anything — 'gaming', 'fitness', 'cooking', 'tech'. NicheFinder immediately identifies the space you're exploring.",
      icon: Search,
    },
    {
      num: "02",
      title: "AI Analyzes the Space",
      desc: "Our model maps audience demand, advertising rates, competition density, and trend velocity across hundreds of micro-niches in seconds.",
      icon: Zap,
    },
    {
      num: "03",
      title: "Pick Your Micro-Niche",
      desc: "Browse ranked micro-niches with CPM estimates, competition grades, and first-mover scores. Choose the one that fits your style and goals.",
      icon: Compass,
    },
  ];

  return (
    <section id="how-it-works" className="bg-[#fef9f3] py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-[#1c1917] mb-4">How it works</h2>
          <p className="text-lg text-[#78716c]">Three steps between "I'm not sure" and "I found my niche."</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {steps.map((step, i) => (
            <div key={i} className="relative flex flex-col items-center text-center">
              <div className="w-20 h-20 rounded-2xl bg-[#c2410c] flex items-center justify-center mb-6 shadow-lg">
                <step.icon className="w-9 h-9 text-white" />
              </div>
              <span className="text-5xl font-bold text-[#fed7aa] mb-2">{step.num}</span>
              <h3 className="font-bold text-[#1c1917] text-xl mb-3">{step.title}</h3>
              <p className="text-[#78716c] text-sm leading-relaxed">{step.desc}</p>
              {i < steps.length - 1 && (
                <div className="hidden md:block absolute top-10 left-[60%] w-[80%] h-px bg-[#fed7aa]" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function StatsBar() {
  const stats = [
    { value: "14,200+", label: "Micro-Niches Mapped" },
    { value: "$2.8M", label: "Revenue Unlocked by Creators" },
    { value: "92%", label: "Accuracy on CPM Estimates" },
    { value: "3.4min", label: "Average Time to Find a Niche" },
  ];

  return (
    <section className="bg-[#c2410c] py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, i) => (
            <div key={i} className="text-center">
              <p className="text-3xl sm:text-4xl font-bold text-white mb-1">{stat.value}</p>
              <p className="text-sm text-[#fed7aa] font-medium">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Testimonials() {
  const testimonials = [
    {
      quote:
        "I spent 3 months making gaming videos that went nowhere. NicheFinder showed me 'Minimalist Desk Setup under $200' — I had 50k views in week 3. Now at 180k subs.",
      name: "Marcus T.",
      handle: "@marcusbuilds",
      niche: "Gaming → Minimalist Desk Setup",
      grade: "A",
    },
    {
      quote:
        "Every fitness creator targets '18-25 Male'. I found 'Home Workout for Men over 40' — barely any competition, and the audience is starving for good content. 90k subs in 6 months.",
      name: "Priya R.",
      handle: "@priyafitsforty",
      niche: "Fitness → 40+ Home Workouts",
      grade: "A",
    },
    {
      quote:
        "I thought keto was oversaturated too. NicheFinder surfaced 'Keto for PCOS' — completely untapped. I was the first mover and now I'm the authority in that space.",
      name: "Jordan L.",
      handle: "@jordanketo",
      niche: "Cooking → Keto for PCOS",
      grade: "A",
    },
  ];

  return (
    <section className="bg-white py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-[#1c1917] mb-4">Creators who found their edge</h2>
          <p className="text-lg text-[#78716c]">Real stories from real creators who stopped guessing.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <div key={i} className="border border-[#fed7aa] rounded-2xl p-6 hover:shadow-lg transition-shadow">
              <div className="flex gap-1 mb-4">
                {[1, 2, 3, 4, 5].map((s) => (
                  <Star key={s} className="w-4 h-4 text-[#c2410c] fill-[#c2410c]" />
                ))}
              </div>
              <p className="text-[#1c1917] text-sm leading-relaxed mb-6">&ldquo;{t.quote}&rdquo;</p>
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-semibold text-[#1c1917] text-sm">{t.name}</p>
                  <p className="text-xs text-[#78716c]">{t.handle}</p>
                  <p className="text-xs text-[#0d9488] mt-1">Niche: {t.niche}</p>
                </div>
                <span className="px-2 py-1 bg-[#16a34a]/10 text-[#16a34a] text-xs font-bold rounded-lg">Grade {t.grade}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Pricing() {
  const plans = [
    {
      name: "Starter",
      price: "$0",
      period: "/mo",
      desc: "Perfect for testing the waters. Get a taste of micro-niche discovery before committing.",
      features: ["5 niche searches/mo", "Basic CPM estimates", "Competition scoring", "No account required"],
      cta: "Start Free",
      featured: false,
    },
    {
      name: "Creator",
      price: "$15",
      period: "/mo",
      desc: "For serious creators who want actionable data and the ability to track their finds.",
      features: [
        "20 niche searches/mo",
        "Full CPM estimates",
        "Save up to 20 niches",
        "Email trend alerts",
        "Audience demographics (basic)",
      ],
      cta: "Start Creating",
      featured: true,
    },
    {
      name: "Pro",
      price: "$39",
      period: "/mo",
      desc: "Full power. For creators who treat their channel as a real business and need deep data.",
      features: [
        "Unlimited niche searches",
        "API access",
        "Demographic deep-dives",
        "Priority alerts",
        "Trend forecasting (30-day)",
        "Export data to CSV",
      ],
      cta: "Go Pro",
      featured: false,
    },
  ];

  return (
    <section id="pricing" className="bg-[#fef9f3] py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-[#1c1917] mb-4">Pick your plan</h2>
          <p className="text-lg text-[#78716c]">No hidden fees. Cancel anytime. Start free, scale up when you're ready.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {plans.map((plan, i) => (
            <div
              key={i}
              className={`rounded-2xl p-6 border transition-all duration-200 ${
                plan.featured
                  ? "bg-[#c2410c] border-[#c2410c] text-white shadow-xl scale-105"
                  : "bg-white border-[#fed7aa] hover:border-[#c2410c] hover:shadow-md"
              }`}
            >
              {plan.featured && (
                <span className="inline-block px-3 py-1 bg-white text-[#c2410c] text-xs font-bold rounded-full mb-4">
                  Most Popular
                </span>
              )}
              <h3 className={`font-bold text-xl mb-1 ${plan.featured ? "text-white" : "text-[#1c1917]"}`}>
                {plan.name}
              </h3>
              <div className="flex items-end gap-1 mb-4">
                <span className={`text-4xl font-bold ${plan.featured ? "text-white" : "text-[#1c1917]"}`}>
                  {plan.price}
                </span>
                <span className={`text-sm mb-1 ${plan.featured ? "text-[#fed7aa]" : "text-[#78716c]"}`}>
                  {plan.period}
                </span>
              </div>
              <p className={`text-sm mb-6 ${plan.featured ? "text-[#fed7aa]" : "text-[#78716c]"}`}>
                {plan.desc}
              </p>
              <ul className="space-y-3 mb-8">
                {plan.features.map((f, j) => (
                  <li key={j} className="flex items-center gap-2 text-sm">
                    <Check className={`w-4 h-4 flex-shrink-0 ${plan.featured ? "text-[#fed7aa]" : "text-[#16a34a]"}`} />
                    <span className={plan.featured ? "text-white" : "text-[#1c1917]"}>{f}</span>
                  </li>
                ))}
              </ul>
              <button
                className={`w-full py-3 rounded-xl font-semibold text-sm transition-colors ${
                  plan.featured
                    ? "bg-white text-[#c2410c] hover:bg-[#fef9f3]"
                    : "bg-[#c2410c] text-white hover:bg-[#9a3009]"
                }`}
              >
                {plan.cta}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CTA() {
  return (
    <section className="bg-white py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto text-center">
        <h2 className="text-4xl sm:text-5xl font-bold text-[#1c1917] mb-6">
          Your micro-niche is out there.
          <br />
          <span className="text-[#c2410c]">Go find it.</span>
        </h2>
        <p className="text-lg text-[#78716c] mb-10">
          Join thousands of creators who've already stopped competing and started winning. Your edge is one search away.
        </p>
        <a
          href="#hero"
          className="inline-flex items-center gap-2 px-8 py-4 bg-[#c2410c] text-white font-bold text-lg rounded-2xl hover:bg-[#9a3009] transition-colors shadow-lg"
        >
          Find Your Niche Free
          <ChevronRight className="w-5 h-5" />
        </a>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-[#1c1917] py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-[#c2410c] flex items-center justify-center">
                <Compass className="w-5 h-5 text-white" />
              </div>
              <span className="font-bold text-xl text-white">NicheFinder</span>
            </div>
            <p className="text-sm text-[#78716c] leading-relaxed">
              Find underserved micro-niches for YouTube and TikTok before your competitors do.
            </p>
          </div>
          <div>
            <h4 className="font-semibold text-white mb-4">Product</h4>
            <ul className="space-y-2">
              {["Features", "Pricing", "API Docs", "Changelog"].map((l) => (
                <li key={l}>
                  <a href="#" className="text-sm text-[#78716c] hover:text-white transition-colors">{l}</a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-white mb-4">Company</h4>
            <ul className="space-y-2">
              {["About", "Blog", "Careers", "Contact"].map((l) => (
                <li key={l}>
                  <a href="#" className="text-sm text-[#78716c] hover:text-white transition-colors">{l}</a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-white mb-4">Legal</h4>
            <ul className="space-y-2">
              {["Privacy Policy", "Terms of Service", "Cookie Policy"].map((l) => (
                <li key={l}>
                  <a href="#" className="text-sm text-[#78716c] hover:text-white transition-colors">{l}</a>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="border-t border-[#78716c]/30 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-[#78716c]">&copy; {new Date().getFullYear()} NicheFinder. All rights reserved.</p>
          <div className="flex gap-4">
            {["Twitter", "YouTube", "Discord"].map((s) => (
              <a key={s} href="#" className="text-sm text-[#78716c] hover:text-white transition-colors">{s}</a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

// ─── Page ───────────────────────────────────────────────────────────────────

export default function Home() {
  return (
    <main>
      <NavBar />
      <Hero />
      <NichePreviewSection />
      <Features />
      <HowItWorks />
      <StatsBar />
      <Testimonials />
      <Pricing />
      <CTA />
      <Footer />
    </main>
  );
}

function NichePreviewSection() {
  const [query, setQuery] = useState("");
  const [demoStarted, setDemoStarted] = useState(false);

  function handleSearch() {
    setDemoStarted(true);
  }

  const niches = MOCK_NICHES[query.toLowerCase()] || FALLBACK_NICHES;

  return (
    <section id="niche-preview" className="bg-[#fef9f3] py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl sm:text-5xl font-bold text-[#1c1917] mb-4">See micro-niches in action</h2>
          <p className="text-lg text-[#78716c]">Try it live — enter a broad interest and watch the niches surface.</p>
          <div className="max-w-md mx-auto mt-6 flex gap-3">
            <div className="flex-1 flex items-center bg-white rounded-xl border border-[#fed7aa] overflow-hidden">
              <Search className="ml-4 w-4 h-4 text-[#78716c]" />
              <input
                type="text"
                placeholder="Type interest..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="flex-1 px-4 py-3 text-sm text-[#1c1917] placeholder-[#78716c] outline-none bg-transparent"
              />
            </div>
            <button
              onClick={handleSearch}
              className="px-5 py-3 bg-[#c2410c] text-white font-semibold rounded-xl hover:bg-[#9a3009] transition-colors text-sm"
            >
              Analyze
            </button>
          </div>
          <p className="text-xs text-[#fed7aa] mt-2">Try: gaming, fitness, cooking, tech, finance</p>
        </div>

        {demoStarted ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {niches.map((niche, i) => (
              <MicroNicheCard key={i} niche={niche} index={i} />
            ))}
          </div>
        ) : (
          <div className="text-center py-12 text-[#78716c]">
            <Compass className="w-12 h-12 mx-auto mb-4 opacity-40" />
            <p>Type an interest above and hit Analyze</p>
          </div>
        )}
      </div>
    </section>
  );
}
