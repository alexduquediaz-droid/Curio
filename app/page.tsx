'use client';

import React, { useState, useEffect, useMemo } from 'react';

type MarketMode = 'auction' | 'buy_now' | 'trade';
type ShelfStatus = 'owned' | 'iso' | null;
type TabType = 'discover' | 'auctions' | 'shelf' | 'iso';
type ViewMode = 'spatial' | 'matrix';

interface ProvenanceRecord {
  owner: string;
  date: string;
  note: string;
}

interface CommunityReview {
  user: string;
  rating: number;
  text: string;
}

interface CatalogItem {
  id: string;
  title: string;
  creator: string;
  category: 'Vinyl & Audio' | 'Art & Design Books' | 'Archive Fashion' | 'Analog Tech';
  edition: string;
  accent: string;
  secondaryAccent: string;
  rating: number;
  reviewsCount: number;
  ownedCount: number;
  isoCount: number;
  marketMode: MarketMode;
  price: number;
  bids: number;
  timeLeftSec: number;
  condition: string;
  seller: string;
  tasteMatch: number;
  userShelfStatus: ShelfStatus;
  gradient: string;
  badgeText: string;
  provenance: ProvenanceRecord[];
  reviews: CommunityReview[];
}

interface ToastMessage {
  id: string;
  title: string;
  message: string;
  color: 'indigo' | 'pink' | 'emerald' | 'amber';
}

const INITIAL_CATALOG: CatalogItem[] = [
  {
    id: 'curio-1',
    title: 'Blonde (2016 Black Friday 1st Pressing)',
    creator: 'Frank Ocean',
    category: 'Vinyl & Audio',
    edition: 'XL Recordings • Gatefold 2xLP • Barcode 883958014219',
    accent: '#ec4899',
    secondaryAccent: '#8b5cf6',
    rating: 4.94,
    reviewsCount: 1420,
    ownedCount: 842,
    isoCount: 3190,
    marketMode: 'auction',
    price: 640,
    bids: 18,
    timeLeftSec: 5420,
    condition: 'NM / Mint Media',
    seller: '@kai.archive',
    tasteMatch: 98,
    userShelfStatus: 'iso',
    gradient: 'from-zinc-900 via-neutral-800 to-zinc-950',
    badgeText: '1ST PRESS',
    provenance: [
      { owner: '@london_vinyl', date: 'Nov 2016', note: 'Purchased at XL Pop-up' },
      { owner: '@kai.archive', date: 'Mar 2022', note: 'Stored in archival Mylar sleeve' },
    ],
    reviews: [
      { user: '@mira_sound', rating: 5, text: 'Dynamic range on the official XL mastering is leagues ahead of any bootleg.' },
      { user: '@jules_crate', rating: 5, text: 'Matte gatefold jacket scuffs easily—always inspect spine corners before bidding.' },
    ],
  },
  {
    id: 'curio-2',
    title: 'The Medium is the Massage (1967 1st Ed.)',
    creator: 'Marshall McLuhan & Quentin Fiore',
    category: 'Art & Design Books',
    edition: 'Bantam Books • Paperback • Typography by Quentin Fiore',
    accent: '#f59e0b',
    secondaryAccent: '#ef4444',
    rating: 4.82,
    reviewsCount: 890,
    ownedCount: 1210,
    isoCount: 415,
    marketMode: 'buy_now',
    price: 115,
    bids: 0,
    timeLeftSec: 0,
    condition: 'VG+ (No Spine Crease)',
    seller: '@bauhaus.press',
    tasteMatch: 94,
    userShelfStatus: 'owned',
    gradient: 'from-amber-500 via-orange-600 to-red-700',
    badgeText: '1967 PRINT',
    provenance: [
      { owner: '@ny_design_dept', date: '1974', note: 'Ex-studio reference library' },
      { owner: '@bauhaus.press', date: 'Jan 2024', note: 'Cataloged & graded VG+' },
    ],
    reviews: [
      { user: '@type_nerd', rating: 5, text: 'Every spread feels like a physical interface experiment 60 years ahead of its time.' },
    ],
  },
  {
    id: 'curio-3',
    title: 'AW01 "Riot! Riot! Riot!" Bomber Liner',
    creator: 'Raf Simons',
    category: 'Archive Fashion',
    edition: 'Runway Sample • Size 48 • Patchwork Cotton/Nylon',
    accent: '#10b981',
    secondaryAccent: '#06b6d4',
    rating: 4.97,
    reviewsCount: 312,
    ownedCount: 44,
    isoCount: 980,
    marketMode: 'auction',
    price: 2850,
    bids: 31,
    timeLeftSec: 1945,
    condition: '8.5/10 Archival Wear',
    seller: '@antwerp.vault',
    tasteMatch: 91,
    userShelfStatus: 'iso',
    gradient: 'from-emerald-900 via-teal-900 to-zinc-950',
    badgeText: 'RUNWAY ARCHIVE',
    provenance: [
      { owner: '@paris_showroom', date: 'Oct 2001', note: 'Original showroom archive' },
      { owner: '@antwerp.vault', date: 'Aug 2023', note: 'Authenticated via CURIO Vault' },
    ],
    reviews: [
      { user: '@archivist_k', rating: 5, text: 'Fading on the Bauhaus graphic patch is authentic to the 2001 pigment dye batch.' },
    ],
  },
  {
    id: 'curio-4',
    title: 'Walkman TPS-L2 (1979 Blue/Silver 1st Gen)',
    creator: 'Sony Corporation',
    category: 'Analog Tech',
    edition: 'Made in Japan • Dual Headphone Jacks • Hotline Button',
    accent: '#3b82f6',
    secondaryAccent: '#6366f1',
    rating: 4.89,
    reviewsCount: 645,
    ownedCount: 310,
    isoCount: 1120,
    marketMode: 'buy_now',
    price: 520,
    bids: 0,
    timeLeftSec: 0,
    condition: 'Restored / New Belts',
    seller: '@tokyo.analog',
    tasteMatch: 89,
    userShelfStatus: 'owned',
    gradient: 'from-blue-600 via-indigo-700 to-slate-900',
    badgeText: '1979 ORIG',
    provenance: [
      { owner: '@shibuya_audio', date: 'May 2025', note: 'Recapped & speed-calibrated' },
    ],
    reviews: [
      { user: '@tape_head', rating: 5, text: 'The tactile click of the mechanical transport buttons is unmatched.' },
    ],
  },
  {
    id: 'curio-5',
    title: 'Ways of Seeing (1972 Pelican First Edition)',
    creator: 'John Berger',
    category: 'Art & Design Books',
    edition: 'Penguin / BBC • ISBN 0-14-021631-6 • Softcover',
    accent: '#a855f7',
    secondaryAccent: '#ec4899',
    rating: 4.91,
    reviewsCount: 2310,
    ownedCount: 3420,
    isoCount: 210,
    marketMode: 'trade',
    price: 65,
    bids: 0,
    timeLeftSec: 0,
    condition: 'Fine / Clean Pages',
    seller: '@clara.reads',
    tasteMatch: 96,
    userShelfStatus: null,
    gradient: 'from-purple-700 via-fuchsia-800 to-zinc-900',
    badgeText: 'OPEN TO TRADE',
    provenance: [
      { owner: '@clara.reads', date: 'Feb 2021', note: 'Looking to trade for Susan Sontag 1st Eds' },
    ],
    reviews: [
      { user: '@gallery_rat', rating: 5, text: 'Essential visual literacy. First printing has noticeably richer halftone plates.' },
    ],
  },
  {
    id: 'curio-6',
    title: 'Selected Ambient Works 85–92 (1992 Apollo 2xLP)',
    creator: 'Aphex Twin',
    category: 'Vinyl & Audio',
    edition: 'Apollo Records • AMB 3922 • Belgian 1st Press',
    accent: '#06b6d4',
    secondaryAccent: '#10b981',
    rating: 4.96,
    reviewsCount: 1980,
    ownedCount: 620,
    isoCount: 1540,
    marketMode: 'auction',
    price: 295,
    bids: 12,
    timeLeftSec: 980,
    condition: 'VG+ / Clean Labels',
    seller: '@warp.collector',
    tasteMatch: 95,
    userShelfStatus: 'owned',
    gradient: 'from-cyan-600 via-sky-800 to-zinc-950',
    badgeText: 'BELGIAN 1ST',
    provenance: [
      { owner: '@ghent_records', date: 'Nov 1992', note: 'Original Ghent stock' },
      { owner: '@warp.collector', date: 'Jun 2024', note: 'Ultrasonically cleaned' },
    ],
    reviews: [
      { user: '@idm_vault', rating: 5, text: 'Sub-bass warmth on the 1992 Apollo cut has way more air than the 2013 repress.' },
    ],
  },
];

function formatCountdown(seconds: number): string {
  if (seconds <= 0) return 'Ended';
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  const s = seconds % 60;
  if (h > 0) return `${h}h ${String(m).padStart(2, '0')}m ${String(s).padStart(2, '0')}s`;
  return `${m}m ${String(s).padStart(2, '0')}s`;
}

export default function CurioApp() {
  const [items, setItems] = useState<CatalogItem[]>(INITIAL_CATALOG);
  const [activeTab, setActiveTab] = useState<TabType>('discover');
  const [viewMode, setViewMode] = useState<ViewMode>('spatial');
  const [categoryFilter, setCategoryFilter] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [ambientColors, setAmbientColors] = useState({
    primary: '#6366f1',
    secondary: '#ec4899',
  });
  const [inspectedItemId, setInspectedItemId] = useState<string | null>(null);
  const [isAiModalOpen, setIsAiModalOpen] = useState<boolean>(false);
  const [aiScanState, setAiScanState] = useState<'idle' | 'scanning' | 'ready'>('idle');
  const [aiCandidate, setAiCandidate] = useState<CatalogItem | null>(null);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  useEffect(() => {
    const interval = setInterval(() => {
      setItems((prev) =>
        prev.map((item) =>
          item.marketMode === 'auction' && item.timeLeftSec > 0
            ? { ...item, timeLeftSec: item.timeLeftSec - 1 }
            : item
        )
      );
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const triggerToast = (
    title: string,
    message: string,
    color: ToastMessage['color'] = 'indigo'
  ) => {
    const id = `${Date.now()}-${Math.random()}`;
    setToasts((prev) => [...prev, { id, title, message, color }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4000);
  };

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return items.filter((item) => {
      const matchesCategory = categoryFilter === 'all' || item.category === categoryFilter;
      const matchesSearch =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.creator.toLowerCase().includes(q) ||
        item.edition.toLowerCase().includes(q) ||
        item.seller.toLowerCase().includes(q);

      if (!matchesCategory || !matchesSearch) return false;
      if (activeTab === 'auctions') return item.marketMode === 'auction';
      if (activeTab === 'shelf') return item.userShelfStatus === 'owned';
      if (activeTab === 'iso') return item.userShelfStatus === 'iso' || item.marketMode === 'trade';
      return true;
    });
  }, [items, categoryFilter, searchQuery, activeTab]);

  const inspectedItem = useMemo(
    () => items.find((i) => i.id === inspectedItemId) || null,
    [items, inspectedItemId]
  );

  const handleCycleShelf = (id: string) => {
    setItems((prev) =>
      prev.map((item) => {
        if (item.id !== id) return item;
        if (item.userShelfStatus === null) {
          triggerToast('Added to ISO Shelf', `Tracking "${item.title}" for instant match alerts.`, 'amber');
          return { ...item, userShelfStatus: 'iso', isoCount: item.isoCount + 1 };
        }
        if (item.userShelfStatus === 'iso') {
          triggerToast('Moved to Owned Archive', `"${item.title}" added to your permanent collection.`, 'emerald');
          return { ...item, userShelfStatus: 'owned', ownedCount: item.ownedCount + 1 };
        }
        triggerToast('Removed from Shelf', `Removed "${item.title}" from your personal shelves.`, 'indigo');
        return { ...item, userShelfStatus: null };
      })
    );
  };

  const handleQuickBid = (id: string) => {
    setItems((prev) =>
      prev.map((item) => {
        if (item.id !== id) return item;
        const nextPrice = item.price + 25;
        triggerToast('Live Bid Confirmed!', `You are leading on "${item.title}" at $${nextPrice}.`, 'pink');
        return { ...item, price: nextPrice, bids: item.bids + 1 };
      })
    );
  };

  const handleFlipToAuction = (id: string) => {
    setItems((prev) =>
      prev.map((item) => {
        if (item.id !== id) return item;
        triggerToast('Listed Live from Shelf!', `"${item.title}" is now live in the 24h Auction Room.`, 'indigo');
        return {
          ...item,
          marketMode: 'auction',
          timeLeftSec: 86400,
          bids: 1,
          seller: '@you.archive',
        };
      })
    );
    setActiveTab('auctions');
  };

  const handleRunAiScan = (preset: 'braun' | 'akira') => {
    setAiScanState('scanning');
    setTimeout(() => {
      const generated: CatalogItem =
        preset === 'braun'
          ? {
              id: `ai-braun-${Date.now()}`,
              title: 'Braun T3 Pocket Radio (1958 Rams Edition)',
              creator: 'Dieter Rams',
              category: 'Analog Tech',
              edition: 'Braun AG Frankfurt • Polystyrene Chassis • Serial #1958-T3',
              accent: '#f97316',
              secondaryAccent: '#eab308',
              rating: 4.95,
              reviewsCount: 410,
              ownedCount: 89,
              isoCount: 143,
              marketMode: 'buy_now',
              price: 890,
              bids: 0,
              timeLeftSec: 0,
              condition: 'VG+ (Working Dial)',
              seller: '@you.archive',
              tasteMatch: 99,
              userShelfStatus: 'owned',
              gradient: 'from-zinc-200 via-stone-400 to-zinc-700',
              badgeText: 'AI VERIFIED 1958',
              provenance: [{ owner: '@you.archive', date: 'Just now', note: 'Cataloged via CURIO Vision AI' }],
              reviews: [{ user: '@design_curator', rating: 5, text: 'Iconic functionalist industrial artifact.' }],
            }
          : {
              id: `ai-akira-${Date.now()}`,
              title: 'Akira Vol. 1 (1988 Epic Comics 1st Print)',
              creator: 'Katsuhiro Otomo',
              category: 'Art & Design Books',
              edition: 'Epic / Marvel • Steve Oliff Colorization • Squarebound',
              accent: '#ef4444',
              secondaryAccent: '#f59e0b',
              rating: 4.93,
              reviewsCount: 780,
              ownedCount: 312,
              isoCount: 520,
              marketMode: 'buy_now',
              price: 185,
              bids: 0,
              timeLeftSec: 0,
              condition: 'NM- (9.2 Est.)',
              seller: '@you.archive',
              tasteMatch: 97,
              userShelfStatus: 'owned',
              gradient: 'from-red-600 via-rose-800 to-zinc-950',
              badgeText: 'AI VERIFIED 1ST',
              provenance: [{ owner: '@you.archive', date: 'Just now', note: 'Cataloged via CURIO Vision AI' }],
              reviews: [{ user: '@manga_archive', rating: 5, text: 'Historic 1988 English colorized first printing.' }],
            };

      setAiCandidate(generated);
      setAiScanState('ready');
    }, 600);
  };

  const handleConfirmAiListing = () => {
    if (!aiCandidate) return;
    setItems((prev) => [aiCandidate, ...prev]);
    setIsAiModalOpen(false);
    setAiScanState('idle');
    triggerToast('Cataloged & Published!', `"${aiCandidate.title}" added to your shelf and storefront.`, 'emerald');
  };

  return (
    <div className="min-h-screen bg-[#09090b] text-zinc-100 font-sans antialiased selection:bg-indigo-500/30 selection:text-indigo-200 relative overflow-x-hidden">
      <div
        className="fixed inset-0 pointer-events-none z-0 transition-all duration-700"
        style={{
          background: `
            radial-gradient(circle at 18% 15%, ${ambientColors.primary}29 0%, transparent 48%),
            radial-gradient(circle at 82% 78%, ${ambientColors.secondary}22 0%, transparent 52%)
          `,
        }}
      />

      <div className="fixed bottom-5 right-5 z-50 flex flex-col gap-2.5 max-w-sm w-full pointer-events-none px-4 sm:px-0">
        {toasts.map((t) => (
          <div
            key={t.id}
            className="pointer-events-auto rounded-2xl bg-zinc-900/95 backdrop-blur-xl border border-white/15 p-4 shadow-2xl transition-all"
          >
            <div className="flex items-start gap-3">
              <span
                className={`w-2 h-2 rounded-full mt-1.5 shrink-0 ${
                  t.color === 'pink'
                    ? 'bg-pink-400'
                    : t.color === 'emerald'
                    ? 'bg-emerald-400'
                    : t.color === 'amber'
                    ? 'bg-amber-400'
                    : 'bg-indigo-400'
                }`}
              />
              <div>
                <div className="text-xs font-bold text-white">{t.title}</div>
                <div className="text-xs text-zinc-400 mt-0.5 leading-relaxed">{t.message}</div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <header className="sticky top-0 z-30 border-b border-white/10 bg-[#09090b]/80 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-indigo-500 via-purple-500 to-pink-500 flex items-center justify-center shadow-lg shadow-indigo-500/20">
              <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M21 7.5l-9-5.25L3 7.5m18 0l-9 5.25m9-5.25v9l-9 5.25M3 7.5l9 5.25M3 7.5v9l9 5.25m0-9v9" />
              </svg>
            </div>
            <div>
              <span className="font-bold tracking-tight text-lg text-white">CURIO</span>
              <span className="hidden sm:inline-block ml-2 text-[10px] font-semibold uppercase tracking-widest px-2 py-0.5 rounded-full bg-white/5 text-zinc-400 border border-white/10">
                Next.js PWA
              </span>
            </div>
          </div>

          <div className="flex-1 max-w-md hidden md:block">
            <div className="relative">
              <svg
                className="w-4 h-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-4.35-4.35M17 11a6 6 0 11-12 0 6 6 0 0112 0z" />
              </svg>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search canonical editions, barcodes, sellers, or ISO tags..."
                className="w-full bg-white/5 border border-white/10 rounded-2xl pl-10 pr-4 py-2 text-sm text-zinc-100 placeholder-zinc-500 focus:outline-none focus:border-indigo-500/60 focus:bg-white/10 transition-all"
              />
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <button
              onClick={() => {
                setAiScanState('idle');
                setIsAiModalOpen(true);
              }}
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-2xl bg-indigo-500/15 hover:bg-indigo-500/25 text-indigo-300 border border-indigo-500/30 text-xs sm:text-sm font-medium transition-all active:scale-95"
            >
              <span>✦</span>
              <span>AI Scan & List</span>
            </button>

            <button
              onClick={() =>
                triggerToast(
                  'Smart ISO Match!',
                  '1st Press "Blonde" Vinyl was just listed by @kai.archive matching your ISO shelf.',
                  'pink'
                )
              }
              className="relative p-2.5 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 text-zinc-300 transition-all"
              title="ISO Alerts"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
              </svg>
              <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-pink-500" />
            </button>

            <button
              onClick={() => setActiveTab('shelf')}
              className="flex items-center gap-2 pl-1.5 pr-3 py-1 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 transition-all"
            >
              <div className="w-7 h-7 rounded-xl bg-gradient-to-br from-emerald-400 to-cyan-500 flex items-center justify-center text-xs font-bold text-zinc-950">
                YU
              </div>
              <span className="hidden sm:inline text-xs font-medium text-zinc-200">My Shelf</span>
            </button>
          </div>
        </div>

        <div className="md:hidden px-4 pb-3">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search editions, auctions, or shelves..."
            className="w-full bg-white/5 border border-white/10 rounded-2xl px-4 py-2 text-sm text-zinc-100 placeholder-zinc-500 focus:outline-none focus:border-indigo-500/60"
          />
        </div>
      </header>

      <main className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-6">
          <div className="flex items-center gap-1.5 p-1.5 rounded-2xl bg-white/5 border border-white/10 overflow-x-auto">
            {(
              [
                { id: 'discover', label: 'Taste Feed' },
                { id: 'auctions', label: 'Live Auctions' },
                { id: 'shelf', label: 'My Catalog Shelf' },
                { id: 'iso', label: 'Lookbooks & ISO' },
              ] as { id: TabType; label: string }[]
            ).map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-medium whitespace-nowrap transition-all ${
                  activeTab === tab.id
                    ? 'bg-white text-zinc-950 shadow-sm'
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="flex items-center justify-between sm:justify-end gap-3">
            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="bg-white/5 border border-white/10 rounded-2xl px-3.5 py-2 text-xs sm:text-sm text-zinc-200 focus:outline-none focus:border-indigo-500"
            >
              <option value="all" className="bg-zinc-900">All Categories</option>
              <option value="Vinyl & Audio" className="bg-zinc-900">Vinyl & Audio</option>
              <option value="Art & Design Books" className="bg-zinc-900">Art & Design Books</option>
              <option value="Archive Fashion" className="bg-zinc-900">Archive Fashion</option>
              <option value="Analog Tech" className="bg-zinc-900">Analog Tech</option>
            </select>

            <div className="flex items-center p-1 rounded-2xl bg-white/5 border border-white/10">
              <button
                onClick={() => setViewMode('spatial')}
                className={`px-3 py-1.5 rounded-xl text-xs font-medium transition-all ${
                  viewMode === 'spatial'
                    ? 'bg-indigo-500 text-white shadow-sm'
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                Spatial 3D
              </button>
              <button
                onClick={() => setViewMode('matrix')}
                className={`px-3 py-1.5 rounded-xl text-xs font-medium transition-all ${
                  viewMode === 'matrix'
                    ? 'bg-indigo-500 text-white shadow-sm'
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                Matrix
              </button>
            </div>
          </div>
        </div>

        <div className="mb-6 p-4 rounded-2xl bg-white/[0.03] border border-white/10 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="px-2.5 py-1 rounded-xl bg-indigo-500/20 text-indigo-300 text-xs font-semibold">
              {activeTab === 'discover' && 'Taste Graph Active'}
              {activeTab === 'auctions' && 'Live Bidding Room'}
              {activeTab === 'shelf' && 'Personal Archive'}
              {activeTab === 'iso' && 'ISO & Trade Match'}
            </span>
            <p className="text-xs sm:text-sm text-zinc-300">
              {activeTab === 'discover' &&
                'Hover any card to shift ambient lighting. Ranked by shelf overlap & verified editions.'}
              {activeTab === 'auctions' &&
                'Instant +$25 increments with buyer escrow protection and live countdowns.'}
              {activeTab === 'shelf' &&
                'Flip any Owned item from your personal archive directly into a live auction.'}
              {activeTab === 'iso' &&
                'Items on your wishlist or open for peer-to-peer collection swaps.'}
            </p>
          </div>
          <span className="text-xs text-zinc-500">{filteredItems.length} artifacts</span>
        </div>

        {filteredItems.length === 0 ? (
          <div className="text-center py-16 px-4 rounded-3xl bg-white/[0.02] border border-white/10">
            <h3 className="text-base font-semibold text-zinc-200">No artifacts match this filter</h3>
            <p className="text-sm text-zinc-500 mt-1">Try switching tabs or clearing your search query.</p>
          </div>
        ) : viewMode === 'spatial' ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredItems.map((item) => (
              <SpatialCard
                key={item.id}
                item={item}
                isShelfTab={activeTab === 'shelf'}
                onHover={() =>
                  setAmbientColors({ primary: item.accent, secondary: item.secondaryAccent })
                }
                onInspect={() => setInspectedItemId(item.id)}
                onCycleShelf={() => handleCycleShelf(item.id)}
                onQuickBid={() => handleQuickBid(item.id)}
                onFlipToAuction={() => handleFlipToAuction(item.id)}
              />
            ))}
          </div>
        ) : (
          <div className="flex flex-col gap-3">
            {filteredItems.map((item) => (
              <div
                key={item.id}
                onMouseEnter={() =>
                  setAmbientColors({ primary: item.accent, secondary: item.secondaryAccent })
                }
                onClick={() => setInspectedItemId(item.id)}
                className="rounded-2xl bg-zinc-900/80 hover:bg-zinc-800/80 border border-white/10 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 cursor-pointer transition-all"
              >
                <div className="flex items-center gap-4">
                  <div
                    className={`w-12 h-12 rounded-xl bg-gradient-to-br ${item.gradient} shrink-0 border border-white/15 flex items-center justify-center text-xs font-bold text-white`}
                  >
                    ★ {item.rating}
                  </div>
                  <div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <h4 className="font-semibold text-sm text-white">{item.title}</h4>
                      <span className="text-[11px] px-2 py-0.5 rounded-md bg-white/5 text-zinc-400">
                        {item.condition}
                      </span>
                    </div>
                    <p className="text-xs text-zinc-400 mt-0.5">
                      {item.creator} • {item.edition}
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between sm:justify-end gap-4">
                  {item.marketMode === 'auction' && (
                    <div className="text-right">
                      <div className="text-xs font-mono text-pink-400">
                        {formatCountdown(item.timeLeftSec)}
                      </div>
                      <div className="text-[11px] text-zinc-500">{item.bids} bids</div>
                    </div>
                  )}
                  <span className="px-3 py-1 rounded-xl bg-white/10 text-xs font-semibold text-white">
                    ${item.price}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>

      {inspectedItem && (
        <div
          onClick={() => setInspectedItemId(null)}
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/75 backdrop-blur-md"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-3xl bg-zinc-900 border border-white/15 shadow-2xl p-5 sm:p-8"
          >
            <button
              onClick={() => setInspectedItemId(null)}
              className="absolute top-5 right-5 w-9 h-9 rounded-2xl bg-white/5 hover:bg-white/15 border border-white/10 flex items-center justify-center text-zinc-300"
            >
              ✕
            </button>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-8">
              <div className="md:col-span-5 flex flex-col gap-4">
                <div
                  className={`h-60 rounded-2xl bg-gradient-to-br ${inspectedItem.gradient} p-6 flex flex-col justify-between border border-white/15 shadow-2xl`}
                >
                  <span className="self-start text-xs font-bold tracking-widest uppercase px-3 py-1 rounded-xl bg-black/50 text-white border border-white/15">
                    {inspectedItem.badgeText}
                  </span>
                  <div>
                    <div className="text-xs text-white/75">{inspectedItem.category}</div>
                    <div className="text-lg font-bold text-white mt-0.5">{inspectedItem.creator}</div>
                  </div>
                </div>

                <div className="rounded-2xl bg-white/[0.03] border border-white/10 p-4">
                  <div className="text-xs font-semibold uppercase tracking-wider text-zinc-400 mb-3">
                    Verified Provenance Chain
                  </div>
                  <div className="space-y-3 border-l-2 border-indigo-500/40 pl-3 ml-1">
                    {inspectedItem.provenance.map((p, idx) => (
                      <div key={idx}>
                        <div className="flex items-center justify-between text-xs">
                          <span className="font-semibold text-zinc-200">{p.owner}</span>
                          <span className="text-zinc-500">{p.date}</span>
                        </div>
                        <p className="text-[11px] text-zinc-400 mt-0.5">{p.note}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="md:col-span-7 flex flex-col justify-between">
                <div>
                  <div className="text-xs text-indigo-400 font-medium mb-1">
                    Canonical Catalog Entry • {inspectedItem.tasteMatch}% Taste Match
                  </div>
                  <h2 className="text-2xl font-bold text-white leading-tight">{inspectedItem.title}</h2>
                  <p className="text-xs text-zinc-400 mt-2 font-mono bg-white/5 px-3 py-1.5 rounded-xl border border-white/10 inline-block">
                    {inspectedItem.edition}
                  </p>

                  <div className="grid grid-cols-3 gap-3 my-5">
                    <div className="p-3 rounded-2xl bg-white/5 border border-white/10 text-center">
                      <div className="text-base font-bold text-amber-400">★ {inspectedItem.rating}</div>
                      <div className="text-[11px] text-zinc-400">{inspectedItem.reviewsCount} Ratings</div>
                    </div>
                    <div className="p-3 rounded-2xl bg-white/5 border border-white/10 text-center">
                      <div className="text-base font-bold text-white">{inspectedItem.ownedCount}</div>
                      <div className="text-[11px] text-zinc-400">Shelved Owned</div>
                    </div>
                    <div className="p-3 rounded-2xl bg-white/5 border border-white/10 text-center">
                      <div className="text-base font-bold text-pink-400">{inspectedItem.isoCount}</div>
                      <div className="text-[11px] text-zinc-400">Active ISOs</div>
                    </div>
                  </div>

                  <div className="p-4 rounded-2xl bg-gradient-to-r from-indigo-500/15 to-pink-500/15 border border-white/15 mb-5">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div>
                        <div className="text-xs text-zinc-300">
                          Seller: <strong>{inspectedItem.seller}</strong> • {inspectedItem.condition}
                        </div>
                        <div className="text-2xl font-bold text-white mt-1">
                          ${inspectedItem.price}
                          {inspectedItem.marketMode === 'auction' && (
                            <span className="text-xs font-normal text-pink-300 ml-2">
                              ({inspectedItem.bids} bids • {formatCountdown(inspectedItem.timeLeftSec)} left)
                            </span>
                          )}
                        </div>
                      </div>

                      {inspectedItem.marketMode === 'auction' ? (
                        <button
                          onClick={() => handleQuickBid(inspectedItem.id)}
                          className="px-5 py-2.5 rounded-2xl bg-white text-zinc-950 hover:bg-indigo-100 font-bold text-sm shadow-lg transition-all active:scale-95"
                        >
                          Place Bid ${inspectedItem.price + 25}
                        </button>
                      ) : (
                        <button
                          onClick={() => {
                            triggerToast(
                              'Escrow Checkout Ready',
                              `Reserved "${inspectedItem.title}" for $${inspectedItem.price}.`,
                              'emerald'
                            );
                            setInspectedItemId(null);
                          }}
                          className="px-5 py-2.5 rounded-2xl bg-emerald-400 text-zinc-950 hover:bg-emerald-300 font-bold text-sm shadow-lg transition-all active:scale-95"
                        >
                          Buy Now ${inspectedItem.price}
                        </button>
                      )}
                    </div>
                  </div>

                  <div>
                    <h4 className="text-xs font-semibold uppercase tracking-wider text-zinc-400 mb-2.5">
                      Community Edition Notes
                    </h4>
                    <div className="space-y-2.5">
                      {inspectedItem.reviews.map((r, idx) => (
                        <div
                          key={idx}
                          className="p-3 rounded-2xl bg-white/[0.03] border border-white/10 text-xs"
                        >
                          <div className="flex items-center justify-between mb-1">
                            <span className="font-semibold text-zinc-200">{r.user}</span>
                            <span className="text-amber-400">{'★'.repeat(r.rating)}</span>
                          </div>
                          <p className="text-zinc-400 leading-relaxed">{r.text}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {isAiModalOpen && (
        <div
          onClick={() => setIsAiModalOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-lg rounded-3xl bg-zinc-900 border border-white/15 shadow-2xl p-6 sm:p-8"
          >
            <button
              onClick={() => setIsAiModalOpen(false)}
              className="absolute top-5 right-5 w-9 h-9 rounded-2xl bg-white/5 hover:bg-white/15 flex items-center justify-center text-zinc-400"
            >
              ✕
            </button>

            <div className="text-indigo-400 text-xs font-semibold uppercase tracking-wider mb-2">
              ✦ Multimodal Vision Cataloging
            </div>
            <h2 className="text-xl font-bold text-white mb-2">Snap to Catalog or List</h2>
            <p className="text-sm text-zinc-400 mb-6">
              Select a sample camera capture below to see how CURIO identifies the canonical edition and pulls recent sales comps.
            </p>

            <div className="grid grid-cols-2 gap-3 mb-6">
              <button
                onClick={() => handleRunAiScan('braun')}
                className="p-3.5 rounded-2xl bg-white/5 hover:bg-indigo-500/15 border border-white/10 hover:border-indigo-500/40 text-left transition-all"
              >
                <div className="text-xs font-semibold text-white mb-1">Braun T3 Pocket Radio</div>
                <div className="text-[11px] text-zinc-400">1958 Rams Edition • Object Scan</div>
              </button>
              <button
                onClick={() => handleRunAiScan('akira')}
                className="p-3.5 rounded-2xl bg-white/5 hover:bg-indigo-500/15 border border-white/10 hover:border-indigo-500/40 text-left transition-all"
              >
                <div className="text-xs font-semibold text-white mb-1">Akira Vol. 1 (1988 Epic)</div>
                <div className="text-[11px] text-zinc-400">1st Print Color • Cover Scan</div>
              </button>
            </div>

            {aiScanState === 'scanning' && (
              <div className="rounded-2xl bg-black/40 border border-white/10 p-4 text-xs text-indigo-300">
                Running visual embedding &amp; canonical edition match...
              </div>
            )}

            {aiScanState === 'ready' && aiCandidate && (
              <div className="rounded-2xl bg-black/40 border border-white/10 p-4">
                <div className="text-xs text-emerald-400 font-semibold mb-1">
                  ✓ Canonical Match Found (99.4% Confidence)
                </div>
                <div className="font-bold text-sm text-white">{aiCandidate.title}</div>
                <div className="text-xs text-zinc-400 mt-0.5 mb-3">
                  Suggested Market Value: <strong className="text-white">${aiCandidate.price}</strong> •{' '}
                  {aiCandidate.isoCount} active ISOs
                </div>
                <button
                  onClick={handleConfirmAiListing}
                  className="w-full py-2.5 rounded-xl bg-indigo-500 hover:bg-indigo-400 text-white text-xs font-bold transition-all"
                >
                  Add to My Shelf &amp; List Live
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

interface SpatialCardProps {
  item: CatalogItem;
  isShelfTab: boolean;
  onHover: () => void;
  onInspect: () => void;
  onCycleShelf: () => void;
  onQuickBid: () => void;
  onFlipToAuction: () => void;
}

function SpatialCard({
  item,
  isShelfTab,
  onHover,
  onInspect,
  onCycleShelf,
  onQuickBid,
  onFlipToAuction,
}: SpatialCardProps) {
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0, isHovered: false });

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = ((y - centerY) / centerY) * -6;
    const rotateY = ((x - centerX) / centerX) * 6;
    setTilt({ rotateX, rotateY, isHovered: true });
  };

  const handleMouseLeave = () => {
    setTilt({ rotateX: 0, rotateY: 0, isHovered: false });
  };

  const isOwned = item.userShelfStatus === 'owned';
  const isIso = item.userShelfStatus === 'iso';

  return (
    <article
      onMouseEnter={onHover}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={onInspect}
      style={{
        transform: `perspective(1000px) rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg) scale3d(${
          tilt.isHovered ? 1.015 : 1
        }, ${tilt.isHovered ? 1.015 : 1}, 1)`,
        boxShadow: tilt.isHovered
          ? `0 22px 45px -12px rgba(0,0,0,0.75), 0 0 24px -4px ${item.accent}4D`
          : undefined,
      }}
      className="rounded-3xl bg-zinc-900/65 backdrop-blur-xl border border-white/10 hover:border-white/25 p-5 flex flex-col justify-between cursor-pointer transition-all duration-200"
    >
      <div>
        <div className="flex items-center justify-between gap-2 mb-4">
          <div className="flex items-center gap-2">
            <span className="text-xs font-medium text-zinc-400">{item.seller}</span>
            <span className="text-[11px] px-2 py-0.5 rounded-full bg-white/5 text-indigo-300 border border-white/10">
              {item.tasteMatch}% Match
            </span>
          </div>

          <button
            onClick={(e) => {
              e.stopPropagation();
              onCycleShelf();
            }}
            className={`px-2.5 py-1 rounded-xl text-[11px] font-semibold border transition-all ${
              isOwned
                ? 'bg-emerald-500/20 border-emerald-500/40 text-emerald-300'
                : isIso
                ? 'bg-amber-500/20 border-amber-500/40 text-amber-300'
                : 'bg-white/5 border-white/10 text-zinc-400 hover:text-white'
            }`}
          >
            {isOwned ? '✓ Owned' : isIso ? '★ On ISO' : '+ Shelve'}
          </button>
        </div>

        <div
          className={`relative h-48 w-full rounded-2xl bg-gradient-to-br ${item.gradient} p-5 flex flex-col justify-between overflow-hidden mb-4 border border-white/10 shadow-xl`}
        >
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold tracking-widest uppercase px-2.5 py-1 rounded-lg bg-black/45 backdrop-blur-md text-white border border-white/15">
              {item.badgeText}
            </span>
            <span className="text-xs font-semibold text-white bg-black/45 backdrop-blur-md px-2.5 py-1 rounded-lg">
              ★ {item.rating}
            </span>
          </div>

          <div className="my-auto self-center w-16 h-16 rounded-full border border-white/20 flex items-center justify-center bg-white/5 backdrop-blur-sm">
            <div className="w-5 h-5 rounded-full border border-white/30 bg-black/40" />
          </div>

          <div className="flex items-center justify-between text-[11px] text-white/80">
            <span>{item.category}</span>
            <span>{item.condition}</span>
          </div>
        </div>

        <h3 className="font-bold text-base text-white line-clamp-1">{item.title}</h3>
        <p className="text-xs text-zinc-400 mt-0.5 mb-3">
          {item.creator} • <span className="text-zinc-500">{item.ownedCount} shelved</span>
        </p>
      </div>

      <div className="pt-3 border-t border-white/10 flex items-center justify-between gap-2">
        {item.marketMode === 'auction' ? (
          <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-xl bg-pink-500/20 border border-pink-500/30 text-pink-300 text-xs font-semibold">
            <span className="w-1.5 h-1.5 rounded-full bg-pink-400 animate-pulse" />
            <span>LIVE BID • ${item.price}</span>
          </div>
        ) : item.marketMode === 'trade' ? (
          <div className="px-2.5 py-1 rounded-xl bg-purple-500/20 border border-purple-500/30 text-purple-300 text-xs font-semibold">
            TRADE / ${item.price}
          </div>
        ) : (
          <div className="px-2.5 py-1 rounded-xl bg-emerald-500/20 border border-emerald-500/30 text-emerald-300 text-xs font-semibold">
            BUY NOW • ${item.price}
          </div>
        )}

        {item.marketMode === 'auction' ? (
          <button
            onClick={(e) => {
              e.stopPropagation();
              onQuickBid();
            }}
            className="px-3 py-1.5 rounded-xl bg-white text-zinc-950 hover:bg-indigo-200 text-xs font-bold transition-all active:scale-95"
          >
            Bid ${item.price + 25}
          </button>
        ) : isShelfTab ? (
          <button
            onClick={(e) => {
              e.stopPropagation();
              onFlipToAuction();
            }}
            className="px-3 py-1.5 rounded-xl bg-indigo-500 hover:bg-indigo-400 text-white text-xs font-semibold transition-all"
          >
            Flip to Auction
          </button>
        ) : (
          <button
            onClick={(e) => {
              e.stopPropagation();
              onInspect();
            }}
            className="px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-medium transition-all"
          >
            Inspect
          </button>
        )}
      </div>
    </article>
  );
}
