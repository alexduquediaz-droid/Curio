'use client';

import React, { useState, useEffect, useMemo } from 'react';

// ============================================================================
// 1. THEORETICAL DATA MODELS & EMPTY SIGNIFIER REGISTERS
// ============================================================================
type MarketMode = 'lion_drop' | 'timed_auction' | 'trade';
type ShelfStatus = 'owned' | 'iso' | null;
type TabType = 'archive' | 'drops' | 'assemblage' | 'shelf';
type ViewMode = 'spatial' | 'matrix';
type BrandRegisterKey = 'INDEX / TRACE' | 'NON-SITE' | 'DEADSTOCK / SIGNAL' | 'PARATEXT';

interface BrandRegisterSpec {
  key: BrandRegisterKey;
  thesis: string;
  hook: string;
  accentColor: string;
}

const BRAND_REGISTERS: Record<BrandRegisterKey, BrandRegisterSpec> = {
  'INDEX / TRACE': {
    key: 'INDEX / TRACE',
    thesis: 'What survives the circulation.',
    hook: 'Forensic archival register: treats garments as physical evidence of lived labor rather than nostalgic costumes.',
    accentColor: '#3b82f6',
  },
  'NON-SITE': {
    key: 'NON-SITE',
    thesis: 'Objects displaced from their origin.',
    hook: 'Brutalist coordinate register: tracks sign-value mutation when utilitarian gear leaves its factory or tour context.',
    accentColor: '#a855f7',
  },
  'DEADSTOCK / SIGNAL': {
    key: 'DEADSTOCK / SIGNAL',
    thesis: 'Noise filtered into form.',
    hook: 'High-contrast boundary register: rescues pre-algorithmic artifacts before landfill entropy.',
    accentColor: '#10b981',
  },
  PARATEXT: {
    key: 'PARATEXT',
    thesis: 'The margin is the main text.',
    hook: 'Editorial footnote register: shifts focus from the brand logo (commodity sign) to inside seams, stitching & provenance.',
    accentColor: '#f59e0b',
  },
};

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

interface AffectiveMateriality {
  weightOz: string;
  drape: string;
  handFeel: string;
  silhouetteTension: string;
}

interface ArchiveArtifact {
  id: string;
  title: string;
  origin: string;
  coordinates: string;
  subcultureNiche: 'Union Workwear' | 'Japanese Selvedge' | 'Avant-Garde Tailoring' | 'Indie Cinema & Rave';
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
  museumConditionReport: string;
  curator: string;
  userShelfStatus: ShelfStatus;
  gradient: string;
  systemCode: string;
  semioticSignValue: string;
  secondOrderObservation: string;
  paratextFootnote: string;
  affect: AffectiveMateriality;
  intertextualNodes: string[];
  provenance: ProvenanceRecord[];
  reviews: CommunityReview[];
}

interface ToastMessage {
  id: string;
  title: string;
  message: string;
  color: 'indigo' | 'pink' | 'emerald' | 'amber';
}

// ============================================================================
// 2. RELATIONAL ARCHIVE SEED DATA (Chain of Equivalence Across Micro-Niches)
// ============================================================================
const INITIAL_ARCHIVE: ArchiveArtifact[] = [
  {
    id: 'art-1',
    title: '1984 Union-Made Hickory Stripe Chore Coat',
    origin: 'OshKosh B’Gosh • USA Union Label',
    coordinates: '44.0247° N, 88.5426° W • Oshkosh Rail Yard',
    subcultureNiche: 'Union Workwear',
    edition: 'Sanforized 12oz Cotton • Triple-Stitched Seams • Brass Donut Buttons',
    accent: '#3b82f6',
    secondaryAccent: '#6366f1',
    rating: 4.95,
    reviewsCount: 318,
    ownedCount: 142,
    isoCount: 690,
    marketMode: 'lion_drop',
    price: 240,
    bids: 0,
    timeLeftSec: 0,
    museumConditionReport: 'Honest locomotive grease staining on right cuff; UV sun-fade across left shoulder; zero dry-rot.',
    curator: '@curio.system',
    userShelfStatus: 'owned',
    gradient: 'from-blue-900 via-slate-800 to-zinc-950',
    systemCode: 'TRACE // 001',
    semioticSignValue:
      'Signifies pre-globalization American industrial labor; oil staining along the cuff acts as an indexical trace of physical work that no distressing factory can simulate.',
    secondOrderObservation:
      'Selected out of 400+ rag-house work jackets because the chain-stitched gusset and original ILGWU union tag survived intact.',
    paratextFootnote:
      'Footnote 01: Triple-needle felled seams (11 stitches/inch) engineered for mechanical tension rather than seasonal turnover.',
    affect: {
      weightOz: '12.5 oz Rigid Twill',
      drape: 'Boxy, architectural shoulder drop',
      handFeel: 'Dry, broken-in chalky cotton',
      silhouetteTension: 'Cropped torso / wide gusseted sleeve',
    },
    intertextualNodes: [
      'Paris, Texas (1984)',
      '12oz Broken Twill',
      'ILGWU Union Tag',
      'Anti-Fast-Fashion',
    ],
    provenance: [
      { owner: 'Midwest Rail Yard', date: '1984', note: 'Original issue workwear' },
      { owner: '@curio.system', date: 'This Week', note: 'Passed Luhmann System Selection' },
    ],
    reviews: [
      { user: '@selvedge_lab', rating: 5, text: 'The indigo-white hickory weave reads almost like CRT static from five feet away.' },
    ],
  },
  {
    id: 'art-2',
    title: '1996 Okayama Loomstate Selvedge Type-II Jacket',
    origin: 'Kurabo Mills • Kojima, Japan',
    coordinates: '34.4778° N, 133.8058° E • Kojima District',
    subcultureNiche: 'Japanese Selvedge',
    edition: '14.5oz Unsanforized Rope-Dyed Indigo • Red-Line Selvedge Placket',
    accent: '#06b6d4',
    secondaryAccent: '#3b82f6',
    rating: 4.98,
    reviewsCount: 512,
    ownedCount: 89,
    isoCount: 1140,
    marketMode: 'timed_auction',
    price: 420,
    bids: 14,
    timeLeftSec: 4820,
    museumConditionReport: 'High-contrast honeycomb creasing at inner elbows; natural oxidation on iron cinch buckle; unwashed loomstate.',
    curator: '@curio.system',
    userShelfStatus: 'iso',
    gradient: 'from-cyan-900 via-indigo-950 to-zinc-950',
    systemCode: 'TRACE // 002',
    semioticSignValue:
      'Hyperreal preservation of 1950s American workwear perfected on vintage Toyoda shuttle looms in Okayama—an artifact of cross-Pacific subcultural obsession.',
    secondOrderObservation:
      'Chosen for its slubby, irregular warp yarn tension; zero artificial stone-washing—all vertical fading developed naturally over 28 years.',
    paratextFootnote:
      'Footnote 02: Rope-dyed pure indigo leaves the cotton yarn core white, recording every physical crease as a topological map.',
    affect: {
      weightOz: '14.5 oz Loomstate Denim',
      drape: 'Armor-like, molds to elbow crease',
      handFeel: 'Coarse, hairy slub texture',
      silhouetteTension: 'Pleated front expansion / cinch back',
    },
    intertextualNodes: [
      '12oz Broken Twill',
      'Kojima Shuttle Loom',
      '1990s Tokyo Ura-Hara',
      'Anti-Fast-Fashion',
    ],
    provenance: [
      { owner: '@osaka_archive', date: 'Nov 1996', note: 'One-wash initial soak in Kojima' },
      { owner: '@curio.system', date: '2 days ago', note: 'Measured & Condition Reported' },
    ],
    reviews: [
      { user: '@indigo_dialectic', rating: 5, text: 'Pairs effortlessly with either wool tailoring or heavy canvas.' },
    ],
  },
  {
    id: 'art-3',
    title: 'AW01 "Riot! Riot! Riot!" Deconstructed Wool Coat',
    origin: 'Antwerp Atelier • Belgium',
    coordinates: '51.2194° N, 4.4025° E • Antwerp Archive',
    subcultureNiche: 'Avant-Garde Tailoring',
    edition: 'Boiled Virgin Wool • Raw Exposed Inside Seams • Horn Buttons',
    accent: '#ec4899',
    secondaryAccent: '#8b5cf6',
    rating: 4.97,
    reviewsCount: 289,
    ownedCount: 31,
    isoCount: 940,
    marketMode: 'timed_auction',
    price: 1650,
    bids: 22,
    timeLeftSec: 2140,
    museumConditionReport: 'Intentional raw frayed hem threads intact; minor pilling along underarm gusset; original press-sample care tag.',
    curator: '@antwerp.vault',
    userShelfStatus: 'iso',
    gradient: 'from-fuchsia-950 via-zinc-900 to-neutral-950',
    systemCode: 'TRACE // 003',
    semioticSignValue:
      'Turns bourgeois tailoring inside-out; exposed seam allowances function as a critique of luxury simulacra and late-capitalist uniformity.',
    secondOrderObservation:
      'Observers who check inside seams first will recognize the hand-basted shoulder canvas—constructed to age like an armor shell rather than delicate luxury.',
    paratextFootnote:
      'Footnote 03: Unfinished outer seam allowances invert sartorial hierarchy—making structural labor visible on the exterior.',
    affect: {
      weightOz: '18.0 oz Boiled Melton Wool',
      drape: 'Heavy vertical column, fluid hem',
      handFeel: 'Dense, felted lanolin warmth',
      silhouetteTension: 'Elongated torso / razor-narrow armscye',
    },
    intertextualNodes: [
      'Antwerp Six Lineage',
      '1990s Tokyo Ura-Hara',
      'Exposed Seam Construction',
      'Anti-Fast-Fashion',
    ],
    provenance: [
      { owner: '@paris_showroom', date: 'Oct 2001', note: 'Press archive sample' },
      { owner: '@antwerp.vault', date: 'Jan 2025', note: 'Transferred to CURIO Vault' },
    ],
    reviews: [
      { user: '@seam_observer', rating: 5, text: 'The internal canvas structure makes a 12oz chore coat feel like its direct ancestor.' },
    ],
  },
  {
    id: 'art-4',
    title: '1994 "Chungking Express" Crew Promo Tee',
    origin: 'Block 2 Pictures • Hong Kong',
    coordinates: '22.2988° N, 114.1722° E • Tsim Sha Tsui',
    subcultureNiche: 'Indie Cinema & Rave',
    edition: 'Single-Stitch 100% Combed Cotton • Plastisol Screenprint',
    accent: '#f59e0b',
    secondaryAccent: '#ef4444',
    rating: 4.93,
    reviewsCount: 410,
    ownedCount: 54,
    isoCount: 1320,
    marketMode: 'lion_drop',
    price: 310,
    bids: 0,
    timeLeftSec: 0,
    museumConditionReport: 'Charcoal sun-fade across collar; micro-crackle patina on plastisol ink; 2mm pinhole near lower hem (stabilized).',
    curator: '@curio.system',
    userShelfStatus: 'owned',
    gradient: 'from-amber-700 via-red-900 to-zinc-950',
    systemCode: 'TRACE // 004',
    semioticSignValue:
      'Captures 1990s Hong Kong nocturnal cinema and step-printed motion blur; its faded charcoal cotton embodies temporal melancholy.',
    secondOrderObservation:
      'Verified single-stitch sleeve hem and tubular knit torso (zero side seams)—eliminating 99% of modern reprint bootlegs in the Environment.',
    paratextFootnote:
      'Footnote 04: Knit on a circular loopwheel without side seams; single-needle blind-stitch hem confirms pre-1996 blank production.',
    affect: {
      weightOz: '6.8 oz Tubular Jersey',
      drape: 'Liquid, cling-free vintage collapse',
      handFeel: 'Paper-thin, gossamer combed cotton',
      silhouetteTension: 'High ribbed collar / relaxed boxy chest',
    },
    intertextualNodes: [
      'Paris, Texas (1984)',
      'Single-Stitch Tubular Knit',
      '1990s Hong Kong Cinema',
      'Anti-Fast-Fashion',
    ],
    provenance: [
      { owner: '@hk_grip_dept', date: 'Jul 1994', note: 'Crew wrap gift' },
      { owner: '@curio.system', date: '4 days ago', note: 'Verified single-stitch provenance' },
    ],
    reviews: [
      { user: '@celluloid_drift', rating: 5, text: 'Layered beneath the 18oz boiled wool coat, the contrast in weight is pure Spinozist assemblage.' },
    ],
  },
  {
    id: 'art-5',
    title: '1991 Tresor Berlin Opening Night Rave Flyer & Longsleeve',
    origin: 'Leipziger Strasse 126a • Berlin',
    coordinates: '52.5096° N, 13.3847° E • Tresor Vault',
    subcultureNiche: 'Indie Cinema & Rave',
    edition: 'Heavyweight European Cotton • Neon Xerographic Print + Offset Flyer',
    accent: '#10b981',
    secondaryAccent: '#06b6d4',
    rating: 4.96,
    reviewsCount: 340,
    ownedCount: 22,
    isoCount: 890,
    marketMode: 'trade',
    price: 480,
    bids: 0,
    timeLeftSec: 0,
    museumConditionReport: 'Faint concrete rust transfer on back shoulder from basement vault pipes; flyer archived in UV-filtering sleeve.',
    curator: '@berlin.signal',
    userShelfStatus: null,
    gradient: 'from-emerald-900 via-zinc-900 to-neutral-950',
    systemCode: 'TRACE // 005',
    semioticSignValue:
      'Physical residue of post-Wall Detroit-Berlin techno solidarity; concrete dust and xerox grain resist sterile luxury nostalgia.',
    secondOrderObservation:
      'Paired with the original 1991 offset-printed flyer—uniting textile ephemera and club architecture in a single trace.',
    paratextFootnote:
      'Footnote 05: Printed in small batch runs on European tubular blanks; rust oxidation matches the former Wertheim department store vault.',
    affect: {
      weightOz: '8.2 oz European Jersey',
      drape: 'Boxy drop-shoulder 90s cut',
      handFeel: 'Crisp, dry ring-spun cotton',
      silhouetteTension: 'Wide rib cuffs / cropped boxy torso',
    },
    intertextualNodes: [
      'Detroit–Berlin Techno Axis',
      '1990s Hong Kong Cinema',
      'Xerographic Ephemera',
      'Anti-Fast-Fashion',
    ],
    provenance: [
      { owner: '@kreuzberg_vault', date: 'Mar 1991', note: 'Acquired at Leipziger Strasse' },
      { owner: '@berlin.signal', date: 'Oct 2024', note: 'Open to swap for 1980s Union Workwear' },
    ],
    reviews: [
      { user: '@sub_bass_91', rating: 5, text: 'The rust stain from the vault ceiling is literally part of the garment’s provenance.' },
    ],
  },
];

function formatCountdown(seconds: number): string {
  if (seconds <= 0) return 'Drop Closed';
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  const s = seconds % 60;
  if (h > 0) return `${h}h ${String(m).padStart(2, '0')}m ${String(s).padStart(2, '0')}s`;
  return `${m}m ${String(s).padStart(2, '0')}s`;
}

// ============================================================================
// 3. MAIN APPLICATION COMPONENT
// ============================================================================
export default function CurioApp() {
  const [items, setItems] = useState<ArchiveArtifact[]>(INITIAL_ARCHIVE);
  const [activeRegister, setActiveRegister] = useState<BrandRegisterKey>('INDEX / TRACE');
  const [activeTab, setActiveTab] = useState<TabType>('archive');
  const [viewMode, setViewMode] = useState<ViewMode>('spatial');
  const [nicheFilter, setNicheFilter] = useState<string>('all');
  const [activeNodeFilter, setActiveNodeFilter] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Spinozist Assemblage Composer State
  const [assemblageIds, setAssemblageIds] = useState<string[]>(['art-1', 'art-4']);

  // Adaptive Ambient Aura
  const [ambientColors, setAmbientColors] = useState({
    primary: '#3b82f6',
    secondary: '#ec4899',
  });

  // Modals & Toasts
  const [inspectedItemId, setInspectedItemId] = useState<string | null>(null);
  const [isAiModalOpen, setIsAiModalOpen] = useState<boolean>(false);
  const [aiScanState, setAiScanState] = useState<'idle' | 'scanning' | 'ready'>('idle');
  const [aiCandidate, setAiCandidate] = useState<ArchiveArtifact | null>(null);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  // Timed Auction Ticker
  useEffect(() => {
    const interval = setInterval(() => {
      setItems((prev) =>
        prev.map((item) =>
          item.marketMode === 'timed_auction' && item.timeLeftSec > 0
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
    }, 4200);
  };

  const currentRegisterSpec = BRAND_REGISTERS[activeRegister];

  const handleSwitchRegister = (reg: BrandRegisterKey) => {
    setActiveRegister(reg);
    setAmbientColors((prev) => ({ ...prev, primary: BRAND_REGISTERS[reg].accentColor }));
    triggerToast(`Register: ${reg}`, BRAND_REGISTERS[reg].thesis, 'indigo');
  };

  // Intertextual + Chain of Equivalence Filtering
  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return items.filter((item) => {
      const matchesNiche = nicheFilter === 'all' || item.subcultureNiche === nicheFilter;
      const matchesNode =
        !activeNodeFilter || item.intertextualNodes.includes(activeNodeFilter);
      const matchesSearch =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.origin.toLowerCase().includes(q) ||
        item.semioticSignValue.toLowerCase().includes(q) ||
        item.museumConditionReport.toLowerCase().includes(q) ||
        item.intertextualNodes.some((n) => n.toLowerCase().includes(q));

      if (!matchesNiche || !matchesNode || !matchesSearch) return false;
      if (activeTab === 'drops')
        return item.marketMode === 'timed_auction' || item.marketMode === 'lion_drop';
      if (activeTab === 'shelf') return item.userShelfStatus === 'owned';
      return true;
    });
  }, [items, nicheFilter, activeNodeFilter, searchQuery, activeTab]);

  const inspectedItem = useMemo(
    () => items.find((i) => i.id === inspectedItemId) || null,
    [items, inspectedItemId]
  );

  const assemblageItems = useMemo(
    () => items.filter((i) => assemblageIds.includes(i.id)),
    [items, assemblageIds]
  );

  const toggleAssemblage = (id: string) => {
    setAssemblageIds((prev) => {
      if (prev.includes(id)) {
        triggerToast('Removed from Assemblage', 'Updated material composition.', 'indigo');
        return prev.filter((x) => x !== id);
      }
      if (prev.length >= 3) {
        triggerToast('Assemblage Full (Max 3)', 'Remove an artifact before adding another layer.', 'amber');
        return prev;
      }
      triggerToast('Added to Spinozist Assemblage', 'Inspect weight & silhouette tension in the Assemblage tab.', 'emerald');
      return [...prev, id];
    });
  };

  const handleCycleShelf = (id: string) => {
    setItems((prev) =>
      prev.map((item) => {
        if (item.id !== id) return item;
        if (item.userShelfStatus === null) {
          triggerToast('Added to ISO Radar', `System will signal when "${item.title}" variants appear.`, 'amber');
          return { ...item, userShelfStatus: 'iso', isoCount: item.isoCount + 1 };
        }
        if (item.userShelfStatus === 'iso') {
          triggerToast('Cataloged in Owned Archive', `"${item.title}" committed to your personal shelf.`, 'emerald');
          return { ...item, userShelfStatus: 'owned', ownedCount: item.ownedCount + 1 };
        }
        triggerToast('Removed from Shelf', `Unlinked "${item.title}" from personal archive.`, 'indigo');
        return { ...item, userShelfStatus: null };
      })
    );
  };

  const handleLionBid = (id: string) => {
    setItems((prev) =>
      prev.map((item) => {
        if (item.id !== id) return item;
        const nextPrice = item.price + 25;
        triggerToast('Decisive Lion Bid Locked', `Leading "${item.title}" at $${nextPrice}. Zero hidden fees.`, 'pink');
        return { ...item, price: nextPrice, bids: item.bids + 1 };
      })
    );
  };

  const handleFlipToLionDrop = (id: string) => {
    setItems((prev) =>
      prev.map((item) => {
        if (item.id !== id) return item;
        triggerToast('Moved to Live Timed Drop', `"${item.title}" crossed into the 24h Lion Drop room.`, 'indigo');
        return {
          ...item,
          marketMode: 'timed_auction',
          timeLeftSec: 86400,
          bids: 1,
          curator: '@curio.system',
        };
      })
    );
    setActiveTab('drops');
  };

  const handleSelectIntertextualNode = (node: string) => {
    setActiveNodeFilter((prev) => (prev === node ? null : node));
    setInspectedItemId(null);
    setActiveTab('archive');
    triggerToast('Intertextual Graph Traversed', `Filtering archive by cultural node: "${node}"`, 'indigo');
  };

  // AI Vision Curation Filter Demo
  const handleRunAiScan = (preset: 'french_work' | 'heliot') => {
    setAiScanState('scanning');
    setTimeout(() => {
      const generated: ArchiveArtifact =
        preset === 'french_work'
          ? {
              id: `ai-bleu-${Date.now()}`,
              title: '1960s Le Mont St Michel Bleu de Travail Jacket',
              origin: 'Brittany, France • Moleskin Cotton',
              coordinates: '48.2020° N, 2.9326° W • Brittany Mill',
              subcultureNiche: 'Union Workwear',
              edition: 'Sanforized Heavy Moleskin • Embroidered Jacquard Label',
              accent: '#2563eb',
              secondaryAccent: '#06b6d4',
              rating: 4.96,
              reviewsCount: 215,
              ownedCount: 64,
              isoCount: 410,
              marketMode: 'lion_drop',
              price: 275,
              bids: 0,
              timeLeftSec: 0,
              museumConditionReport: 'Sun-bleached hydrone blue collar; hand-darned reinforcement at left pocket corner.',
              curator: '@curio.system',
              userShelfStatus: 'owned',
              gradient: 'from-blue-700 via-indigo-900 to-zinc-950',
              systemCode: 'TRACE // 006',
              semioticSignValue:
                'Signifies post-war French agrarian and factory labor; hydrone blue dye oxidizes toward violet under decades of UV exposure.',
              secondOrderObservation:
                'Passed System boundary due to dense brushed moleskin weave and original rounded collar geometry.',
              paratextFootnote:
                'Footnote 06: Moleskin cotton sheared to a dense nap to deflect sparks and wind without synthetic coatings.',
              affect: {
                weightOz: '13.5 oz Brushed Moleskin',
                drape: 'Structured, wind-blocking shell',
                handFeel: 'Suede-like brushed cotton nap',
                silhouetteTension: 'Narrow French work shoulder / boxy waist',
              },
              intertextualNodes: [
                'Paris, Texas (1984)',
                '12oz Broken Twill',
                'Anti-Fast-Fashion',
              ],
              provenance: [{ owner: '@curio.system', date: 'Just now', note: 'Selected via CURIO Vision Filter' }],
              reviews: [{ user: '@moleskin_archivist', rating: 5, text: 'Moleskin age-fade rivals 1950s Japanese selvedge.' }],
            }
          : {
              id: `ai-heliot-${Date.now()}`,
              title: 'AW99 Industrial Strap Cargo Trousers',
              origin: 'Copenhagen / Milan • Technical Cotton',
              coordinates: '55.6761° N, 12.5683° E • Copenhagen Studio',
              subcultureNiche: 'Avant-Garde Tailoring',
              edition: 'Articulated Knee Darts • Matte Carabiner Hardware',
              accent: '#10b981',
              secondaryAccent: '#6366f1',
              rating: 4.94,
              reviewsCount: 178,
              ownedCount: 29,
              isoCount: 620,
              marketMode: 'lion_drop',
              price: 490,
              bids: 0,
              timeLeftSec: 0,
              museumConditionReport: 'Anodized hardware patina along D-rings; clean heel hems; original internal seam taping intact.',
              curator: '@curio.system',
              userShelfStatus: 'owned',
              gradient: 'from-emerald-800 via-zinc-900 to-black',
              systemCode: 'TRACE // 007',
              semioticSignValue:
                'Late-90s Scandinavian industrial utilitarianism subverting luxury tailoring codes.',
              secondOrderObservation:
                'Selected for articulated anatomical knee patterning and intact custom anodized hardware.',
              paratextFootnote:
                'Footnote 07: Ergonomic knee darts engineered around kinetic stride tension rather than static hanger appeal.',
              affect: {
                weightOz: '11.0 oz Sateen-Weave Cotton',
                drape: 'Sculpted stack over footwear',
                handFeel: 'Crisp, cool technical finish',
                silhouetteTension: 'Articulated knee volume / tapered cuff',
              },
              intertextualNodes: [
                'Antwerp Six Lineage',
                'Exposed Seam Construction',
                'Anti-Fast-Fashion',
              ],
              provenance: [{ owner: '@curio.system', date: 'Just now', note: 'Selected via CURIO Vision Filter' }],
              reviews: [{ user: '@pattern_cutter', rating: 5, text: 'Anatomical darting moves dynamically with the stride.' }],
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
    triggerToast('Crossed System Boundary!', `"${aiCandidate.title}" marked SELECTED and published.`, 'emerald');
  };

  return (
    <div className="min-h-screen bg-[#09090b] text-zinc-100 font-sans antialiased selection:bg-indigo-500/30 selection:text-indigo-200 relative overflow-x-hidden">
      {/* Adaptive Ambient Aura */}
      <div
        className="fixed inset-0 pointer-events-none z-0 transition-all duration-700"
        style={{
          background: `
            radial-gradient(circle at 18% 15%, ${ambientColors.primary}29 0%, transparent 48%),
            radial-gradient(circle at 82% 78%, ${ambientColors.secondary}22 0%, transparent 52%)
          `,
        }}
      />

      {/* Toast Notifications */}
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

      {/* Top Sticky Institutional Header */}
      <header className="sticky top-0 z-30 border-b border-white/10 bg-[#09090b]/85 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-indigo-500 via-purple-500 to-pink-500 flex items-center justify-center shadow-lg shadow-indigo-500/20">
              <span className="font-mono font-bold text-sm text-white">Ø</span>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-bold tracking-tight text-lg text-white">CURIO</span>
                <span className="text-[10px] font-mono uppercase tracking-widest px-2 py-0.5 rounded-md bg-white/10 text-zinc-200 border border-white/15">
                  {activeRegister}
                </span>
              </div>
              <p className="hidden lg:block text-[11px] font-mono text-zinc-400">
                “{currentRegisterSpec.thesis}”
              </p>
            </div>
          </div>

          {/* Search across Forensic Reports, Sign-Value & Intertextual Graph */}
          <div className="flex-1 max-w-md hidden md:block">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search forensic condition reports, sign-value, oz weight, or nodes..."
              className="w-full bg-white/5 border border-white/10 rounded-2xl px-4 py-2 text-sm text-zinc-100 placeholder-zinc-500 focus:outline-none focus:border-indigo-500/60 focus:bg-white/10 transition-all"
            />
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
              <span>Curate / Scan</span>
            </button>

            <button
              onClick={() => setActiveTab('shelf')}
              className="flex items-center gap-2 pl-2 pr-3 py-1.5 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 transition-all"
            >
              <div className="w-6 h-6 rounded-lg bg-gradient-to-br from-emerald-400 to-cyan-500 flex items-center justify-center text-[11px] font-bold text-zinc-950">
                YU
              </div>
              <span className="hidden sm:inline text-xs font-medium text-zinc-200">Archive Shelf</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
        {/* 3-LINE ALTHUSSERIAN MANIFESTO HERO + EMPTY SIGNIFIER REGISTER SWITCHER */}
        <section className="mb-6 rounded-3xl bg-white/[0.03] border border-white/15 p-5 sm:p-7">
          <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6">
            {/* Uncompromising 3-Line Thesis (Interpellation) */}
            <div className="max-w-2xl">
              <div className="flex items-center gap-2 mb-2.5">
                <span className="text-[10px] font-mono uppercase tracking-widest px-2.5 py-0.5 rounded-md bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
                  BINARY CODE: SELECTED // REJECTED
                </span>
                <span className="text-[10px] font-mono uppercase tracking-widest text-zinc-400">
                  CONSTITUTIVE OUTSIDE: FAST-FASHION &amp; STERILE SEO RESALE
                </span>
              </div>

              <h1 className="text-lg sm:text-2xl font-bold text-white leading-snug tracking-tight">
                1. For people who inspect the inside seams first.
                <br />
                2. We refuse mint-condition nostalgia and algorithmic micro-trends.
                <br />
                3. Every artifact is a physical survivor of pre-algorithmic production.
              </h1>

              <p className="text-xs text-zinc-400 mt-3 font-mono">
                <strong className="text-zinc-200">Active Register ({activeRegister}):</strong>{' '}
                {currentRegisterSpec.hook}
              </p>
            </div>

            {/* 4 Empty Signifier Brand Register Switcher */}
            <div className="shrink-0">
              <div className="text-[10px] font-mono uppercase tracking-wider text-zinc-400 mb-2">
                Select Empty Signifier Register:
              </div>
              <div className="grid grid-cols-2 gap-1.5">
                {(Object.keys(BRAND_REGISTERS) as BrandRegisterKey[]).map((reg) => (
                  <button
                    key={reg}
                    onClick={() => handleSwitchRegister(reg)}
                    className={`px-3 py-2 rounded-xl text-left border transition-all ${
                      activeRegister === reg
                        ? 'bg-white text-zinc-950 border-white font-bold shadow-sm'
                        : 'bg-black/40 text-zinc-300 border-white/10 hover:border-white/30'
                    }`}
                  >
                    <div className="text-[11px] font-mono">{reg}</div>
                    <div
                      className={`text-[10px] truncate ${
                        activeRegister === reg ? 'text-zinc-700' : 'text-zinc-500'
                      }`}
                    >
                      {BRAND_REGISTERS[reg].thesis}
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Chain of Equivalence Footer Strip */}
          <div className="mt-5 pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2 flex-wrap text-xs">
              <span className="font-mono text-[11px] uppercase px-2 py-0.5 rounded bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                Chain of Equivalence
              </span>
              <span className="text-zinc-300">
                Union Workwear ↔ Japanese Selvedge ↔ Avant-Garde Tailoring ↔ Indie Cinema &amp; Rave Ephemera
              </span>
            </div>

            {activeNodeFilter && (
              <button
                onClick={() => setActiveNodeFilter(null)}
                className="flex items-center gap-2 px-3 py-1 rounded-xl bg-pink-500/20 border border-pink-500/40 text-pink-200 text-xs font-semibold hover:bg-pink-500/30 transition-all"
              >
                <span>Node Filter: {activeNodeFilter}</span>
                <span>✕</span>
              </button>
            )}
          </div>
        </section>

        {/* Navigation Tabs & Filters */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-6">
          <div className="flex items-center gap-1.5 p-1.5 rounded-2xl bg-white/5 border border-white/10 overflow-x-auto">
            {(
              [
                { id: 'archive', label: 'Relational Archive' },
                { id: 'drops', label: 'Lion Drops & Auctions' },
                { id: 'assemblage', label: `Spinozist Assemblage (${assemblageItems.length}/3)` },
                { id: 'shelf', label: 'My Shelf & ISO' },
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
              value={nicheFilter}
              onChange={(e) => setNicheFilter(e.target.value)}
              className="bg-white/5 border border-white/10 rounded-2xl px-3.5 py-2 text-xs sm:text-sm text-zinc-200 focus:outline-none focus:border-indigo-500"
            >
              <option value="all" className="bg-zinc-900">All Equivalence Niches</option>
              <option value="Union Workwear" className="bg-zinc-900">Union Workwear</option>
              <option value="Japanese Selvedge" className="bg-zinc-900">Japanese Selvedge</option>
              <option value="Avant-Garde Tailoring" className="bg-zinc-900">Avant-Garde Tailoring</option>
              <option value="Indie Cinema & Rave" className="bg-zinc-900">Indie Cinema &amp; Rave</option>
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
                Index Matrix
              </button>
            </div>
          </div>
        </div>

        {/* SPINOZIST ASSEMBLAGE COMPOSER TAB */}
        {activeTab === 'assemblage' ? (
          <div className="rounded-3xl bg-zinc-900/70 border border-white/15 p-6 sm:p-8">
            <div className="mb-6">
              <span className="text-xs font-mono uppercase tracking-wider text-emerald-400">
                Spinozist Immanence &amp; Material Composition
              </span>
              <h2 className="text-xl sm:text-2xl font-bold text-white mt-1">
                Physical Affect &amp; Silhouette Tension Matrix
              </h2>
              <p className="text-xs sm:text-sm text-zinc-400 mt-1">
                Paired not by matching brand logos, but by how fabric weights (`oz`), hand-feel, and drape interact physically on a body. Click &ldquo;+ Assemblage&rdquo; on any card in the archive to swap layers.
              </p>
            </div>

            {assemblageItems.length === 0 ? (
              <div className="py-12 text-center text-sm text-zinc-400 border border-dashed border-white/15 rounded-2xl">
                No artifacts in your Assemblage yet. Return to Relational Archive and click &ldquo;+ Assemblage&rdquo; on up to 3 pieces.
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {assemblageItems.map((item) => (
                  <div
                    key={item.id}
                    className="rounded-2xl bg-black/40 border border-white/10 p-5 flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between text-xs text-zinc-400 mb-2">
                        <span>{item.subcultureNiche}</span>
                        <button
                          onClick={() => toggleAssemblage(item.id)}
                          className="text-pink-400 hover:text-pink-300"
                        >
                          Remove ✕
                        </button>
                      </div>
                      <h3 className="font-bold text-base text-white mb-3">{item.title}</h3>

                      <div className="space-y-2 text-xs bg-white/[0.03] p-3.5 rounded-xl border border-white/10">
                        <div>
                          <span className="text-zinc-500 block">Weight / Mass:</span>
                          <span className="text-zinc-200 font-medium">{item.affect.weightOz}</span>
                        </div>
                        <div>
                          <span className="text-zinc-500 block">Drape Geometry:</span>
                          <span className="text-zinc-200 font-medium">{item.affect.drape}</span>
                        </div>
                        <div>
                          <span className="text-zinc-500 block">Hand-Feel:</span>
                          <span className="text-zinc-200 font-medium">{item.affect.handFeel}</span>
                        </div>
                        <div>
                          <span className="text-zinc-500 block">Silhouette Tension:</span>
                          <span className="text-zinc-200 font-medium">{item.affect.silhouetteTension}</span>
                        </div>
                      </div>
                    </div>

                    <button
                      onClick={() => setInspectedItemId(item.id)}
                      className="mt-4 w-full py-2 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-semibold text-white transition-all"
                    >
                      Inspect Museum Condition Report
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        ) : filteredItems.length === 0 ? (
          <div className="text-center py-16 px-4 rounded-3xl bg-white/[0.02] border border-white/10">
            <h3 className="text-base font-semibold text-zinc-200">No artifacts in this boundary</h3>
            <p className="text-sm text-zinc-500 mt-1">Clear your intertextual node filter or switch niches.</p>
          </div>
        ) : viewMode === 'spatial' ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredItems.map((item) => (
              <SpatialArtifactCard
                key={item.id}
                item={item}
                activeRegister={activeRegister}
                isShelfTab={activeTab === 'shelf'}
                isInAssemblage={assemblageIds.includes(item.id)}
                onHover={() =>
                  setAmbientColors({ primary: item.accent, secondary: item.secondaryAccent })
                }
                onInspect={() => setInspectedItemId(item.id)}
                onCycleShelf={() => handleCycleShelf(item.id)}
                onToggleAssemblage={() => toggleAssemblage(item.id)}
                onSelectNode={handleSelectIntertextualNode}
                onLionBid={() => handleLionBid(item.id)}
                onFlipToDrop={() => handleFlipToLionDrop(item.id)}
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
                <div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-300">
                      {item.systemCode}
                    </span>
                    <h4 className="font-semibold text-sm text-white">{item.title}</h4>
                    <span className="text-[11px] font-mono text-zinc-400">[{item.coordinates}]</span>
                  </div>
                  <p className="text-xs text-zinc-400 mt-1 line-clamp-1">{item.paratextFootnote}</p>
                </div>

                <div className="flex items-center justify-between sm:justify-end gap-4 shrink-0">
                  {item.marketMode === 'timed_auction' && (
                    <span className="text-xs font-mono text-pink-400">
                      {formatCountdown(item.timeLeftSec)}
                    </span>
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

      {/* SECOND-ORDER OBSERVATION, MUSEUM CONDITION REPORT & SEMIOTIC INSPECTOR MODAL */}
      {inspectedItem && (
        <div
          onClick={() => setInspectedItemId(null)}
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/80 backdrop-blur-md"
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
              {/* Left Column: Artifact Card, Spinozist Affect & Provenance */}
              <div className="md:col-span-5 flex flex-col gap-4">
                <div
                  className={`h-52 rounded-2xl bg-gradient-to-br ${inspectedItem.gradient} p-5 flex flex-col justify-between border border-white/15 shadow-2xl`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[10px] font-mono font-bold tracking-widest uppercase px-2.5 py-1 rounded-lg bg-black/60 text-emerald-300 border border-emerald-500/30">
                      {inspectedItem.systemCode}
                    </span>
                    <span className="text-[10px] font-mono text-white/80 bg-black/50 px-2 py-1 rounded-lg">
                      {inspectedItem.subcultureNiche}
                    </span>
                  </div>
                  <div>
                    <div className="text-[11px] font-mono text-white/75">{inspectedItem.coordinates}</div>
                    <div className="text-base font-bold text-white mt-0.5">{inspectedItem.origin}</div>
                  </div>
                </div>

                {/* Spinozist Affective Materiality Box */}
                <div className="rounded-2xl bg-white/[0.03] border border-white/10 p-4">
                  <div className="text-[11px] font-mono uppercase tracking-wider text-emerald-400 mb-2.5">
                    Spinozist Affect &amp; Materiality
                  </div>
                  <div className="grid grid-cols-2 gap-2.5 text-xs">
                    <div className="p-2 rounded-xl bg-black/30">
                      <span className="text-zinc-500 block text-[10px]">Weight</span>
                      <span className="text-zinc-200 font-medium">{inspectedItem.affect.weightOz}</span>
                    </div>
                    <div className="p-2 rounded-xl bg-black/30">
                      <span className="text-zinc-500 block text-[10px]">Hand-Feel</span>
                      <span className="text-zinc-200 font-medium">{inspectedItem.affect.handFeel}</span>
                    </div>
                    <div className="p-2 rounded-xl bg-black/30 col-span-2">
                      <span className="text-zinc-500 block text-[10px]">Drape &amp; Silhouette Tension</span>
                      <span className="text-zinc-200 font-medium">
                        {inspectedItem.affect.drape} • {inspectedItem.affect.silhouetteTension}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Provenance Chain */}
                <div className="rounded-2xl bg-white/[0.03] border border-white/10 p-4">
                  <div className="text-[11px] font-mono uppercase tracking-wider text-zinc-400 mb-2.5">
                    Indexical Provenance Chain
                  </div>
                  <div className="space-y-2.5 border-l-2 border-indigo-500/40 pl-3 ml-1">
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

              {/* Right Column: Baudrillard Sign-Value, Museum Condition Report & Lion Drop */}
              <div className="md:col-span-7 flex flex-col justify-between">
                <div>
                  <h2 className="text-2xl font-bold text-white leading-tight">{inspectedItem.title}</h2>
                  <p className="text-xs text-zinc-400 mt-1.5 font-mono bg-white/5 px-3 py-1.5 rounded-xl border border-white/10 inline-block">
                    {inspectedItem.edition}
                  </p>

                  {/* Baudrillardian Museum Condition Report (Anti-"Mint" Worship) */}
                  <div className="mt-4 p-4 rounded-2xl bg-amber-500/10 border border-amber-500/25">
                    <div className="text-[11px] font-mono uppercase tracking-wider text-amber-300 mb-1">
                      Museum Condition Report (Anti-Simulation Evidence)
                    </div>
                    <p className="text-xs sm:text-sm text-zinc-200 leading-relaxed">
                      {inspectedItem.museumConditionReport}
                    </p>
                  </div>

                  {/* Transparent Sign-Value Essay */}
                  <div className="mt-3 p-4 rounded-2xl bg-indigo-500/10 border border-indigo-500/25">
                    <div className="text-[11px] font-mono uppercase tracking-wider text-indigo-300 mb-1">
                      Expose the Code // Transparent Sign-Value
                    </div>
                    <p className="text-xs sm:text-sm text-zinc-200 leading-relaxed">
                      {inspectedItem.semioticSignValue}
                    </p>
                  </div>

                  {/* Luhmannian Second-Order Observation & Paratext Footnote */}
                  <div className="mt-3 p-4 rounded-2xl bg-white/[0.03] border border-white/10">
                    <div className="text-[11px] font-mono uppercase tracking-wider text-emerald-300 mb-1">
                      Luhmann Second-Order Observation &amp; Paratext
                    </div>
                    <p className="text-xs text-zinc-300 leading-relaxed">
                      {inspectedItem.secondOrderObservation}
                    </p>
                    <p className="text-[11px] font-mono text-zinc-400 mt-2 pt-2 border-t border-white/10">
                      {inspectedItem.paratextFootnote}
                    </p>
                  </div>

                  {/* Structuralist Intertextual Nodes */}
                  <div className="mt-4">
                    <div className="text-[11px] font-mono uppercase tracking-wider text-zinc-400 mb-2">
                      Intertextual Graph (Click any node to traverse)
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {inspectedItem.intertextualNodes.map((node) => (
                        <button
                          key={node}
                          onClick={() => handleSelectIntertextualNode(node)}
                          className="px-3 py-1 rounded-xl bg-white/5 hover:bg-indigo-500/20 border border-white/10 hover:border-indigo-500/40 text-xs text-zinc-200 transition-all"
                        >
                          ↗ {node}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Machiavellian Lion Transaction Box */}
                  <div className="mt-5 p-4 rounded-2xl bg-gradient-to-r from-indigo-500/15 to-pink-500/15 border border-white/15">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div>
                        <div className="text-[11px] font-mono uppercase text-zinc-300">
                          Machiavellian Lion Execution • Firm Transparent Pricing
                        </div>
                        <div className="text-2xl font-bold text-white mt-1">
                          ${inspectedItem.price}
                          {inspectedItem.marketMode === 'timed_auction' && (
                            <span className="text-xs font-normal text-pink-300 ml-2">
                              ({inspectedItem.bids} bids • {formatCountdown(inspectedItem.timeLeftSec)})
                            </span>
                          )}
                        </div>
                      </div>

                      {inspectedItem.marketMode === 'timed_auction' ? (
                        <button
                          onClick={() => handleLionBid(inspectedItem.id)}
                          className="px-5 py-2.5 rounded-2xl bg-white text-zinc-950 hover:bg-indigo-100 font-bold text-sm shadow-lg transition-all active:scale-95"
                        >
                          Place Lion Bid ${inspectedItem.price + 25}
                        </button>
                      ) : (
                        <button
                          onClick={() => {
                            triggerToast(
                              'Lion Drop Checkout Locked',
                              `Acquired "${inspectedItem.title}" at firm transparent price $${inspectedItem.price}.`,
                              'emerald'
                            );
                            setInspectedItemId(null);
                          }}
                          className="px-5 py-2.5 rounded-2xl bg-emerald-400 text-zinc-950 hover:bg-emerald-300 font-bold text-sm shadow-lg transition-all active:scale-95"
                        >
                          Acquire Now ${inspectedItem.price}
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* AI SYSTEM BOUNDARY SCANNER MODAL */}
      {isAiModalOpen && (
        <div
          onClick={() => setIsAiModalOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md"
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

            <div className="text-indigo-400 text-xs font-mono uppercase tracking-wider mb-2">
              ✦ Luhmannian System Boundary Filter (Virtù Engine)
            </div>
            <h2 className="text-xl font-bold text-white mb-2">Channel Fortuna into the Archive</h2>
            <p className="text-sm text-zinc-400 mb-6">
              Test how the vision pipeline converts a raw rag-house or flea-market find into a forensic condition report &amp; semiotic record.
            </p>

            <div className="grid grid-cols-2 gap-3 mb-6">
              <button
                onClick={() => handleRunAiScan('french_work')}
                className="p-3.5 rounded-2xl bg-white/5 hover:bg-indigo-500/15 border border-white/10 hover:border-indigo-500/40 text-left transition-all"
              >
                <div className="text-xs font-semibold text-white mb-1">1960s Bleu de Travail</div>
                <div className="text-[11px] text-zinc-400">French Moleskin • Label Scan</div>
              </button>
              <button
                onClick={() => handleRunAiScan('heliot')}
                className="p-3.5 rounded-2xl bg-white/5 hover:bg-indigo-500/15 border border-white/10 hover:border-indigo-500/40 text-left transition-all"
              >
                <div className="text-xs font-semibold text-white mb-1">AW99 Strap Trousers</div>
                <div className="text-[11px] text-zinc-400">Avant-Garde • Seam Scan</div>
              </button>
            </div>

            {aiScanState === 'scanning' && (
              <div className="rounded-2xl bg-black/40 border border-white/10 p-4 text-xs text-indigo-300 font-mono">
                Generating Museum Condition Report, stitch density &amp; intertextual links...
              </div>
            )}

            {aiScanState === 'ready' && aiCandidate && (
              <div className="rounded-2xl bg-black/40 border border-white/10 p-4">
                <div className="text-xs text-emerald-400 font-mono font-semibold mb-1">
                  ✓ BINARY CODE: SELECTED (99.2% Signal)
                </div>
                <div className="font-bold text-sm text-white">{aiCandidate.title}</div>
                <div className="text-xs text-zinc-400 mt-1 mb-3">
                  {aiCandidate.affect.weightOz} • Firm Drop Price: <strong className="text-white">${aiCandidate.price}</strong>
                </div>
                <button
                  onClick={handleConfirmAiListing}
                  className="w-full py-2.5 rounded-xl bg-indigo-500 hover:bg-indigo-400 text-white text-xs font-bold transition-all"
                >
                  Commit to System &amp; Publish Drop
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

// ============================================================================
// 4. SPATIAL 3D TACTILE ARTIFACT CARD (Adapts to Active Brand Register)
// ============================================================================
interface SpatialCardProps {
  item: ArchiveArtifact;
  activeRegister: BrandRegisterKey;
  isShelfTab: boolean;
  isInAssemblage: boolean;
  onHover: () => void;
  onInspect: () => void;
  onCycleShelf: () => void;
  onToggleAssemblage: () => void;
  onSelectNode: (node: string) => void;
  onLionBid: () => void;
  onFlipToDrop: () => void;
}

function SpatialArtifactCard({
  item,
  activeRegister,
  isShelfTab,
  isInAssemblage,
  onHover,
  onInspect,
  onCycleShelf,
  onToggleAssemblage,
  onSelectNode,
  onLionBid,
  onFlipToDrop,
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

  // Dynamically foregrounds the theoretical field matching the chosen Empty Signifier Register
  const registerHighlight =
    activeRegister === 'NON-SITE'
      ? { label: 'Displaced Coordinates', text: item.coordinates }
      : activeRegister === 'PARATEXT'
      ? { label: 'Material Footnote', text: item.paratextFootnote }
      : activeRegister === 'DEADSTOCK / SIGNAL'
      ? { label: 'Condition Trace', text: item.museumConditionReport }
      : { label: 'Sign-Value', text: item.semioticSignValue };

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
        {/* System Selection Boundary & Shelf Controls */}
        <div className="flex items-center justify-between gap-2 mb-3.5">
          <span className="text-[10px] font-mono px-2 py-0.5 rounded-md bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
            {item.systemCode}
          </span>

          <div className="flex items-center gap-1.5">
            <button
              onClick={(e) => {
                e.stopPropagation();
                onToggleAssemblage();
              }}
              className={`px-2 py-1 rounded-xl text-[10px] font-semibold border transition-all ${
                isInAssemblage
                  ? 'bg-indigo-500/25 border-indigo-400/50 text-indigo-200'
                  : 'bg-white/5 border-white/10 text-zinc-400 hover:text-white'
              }`}
              title="Add to Spinozist Assemblage"
            >
              {isInAssemblage ? '◈ Layered' : '+ Assemblage'}
            </button>

            <button
              onClick={(e) => {
                e.stopPropagation();
                onCycleShelf();
              }}
              className={`px-2 py-1 rounded-xl text-[10px] font-semibold border transition-all ${
                isOwned
                  ? 'bg-emerald-500/20 border-emerald-500/40 text-emerald-300'
                  : isIso
                  ? 'bg-amber-500/20 border-amber-500/40 text-amber-300'
                  : 'bg-white/5 border-white/10 text-zinc-400 hover:text-white'
              }`}
            >
              {isOwned ? '✓ Owned' : isIso ? '★ ISO' : '+ Shelf'}
            </button>
          </div>
        </div>

        {/* Tactile Physical Cover */}
        <div
          className={`relative h-44 w-full rounded-2xl bg-gradient-to-br ${item.gradient} p-4 flex flex-col justify-between overflow-hidden mb-3.5 border border-white/10 shadow-xl`}
        >
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-semibold px-2.5 py-1 rounded-lg bg-black/50 backdrop-blur-md text-white border border-white/15">
              {item.subcultureNiche}
            </span>
            <span className="text-[10px] font-mono text-white/90 bg-black/50 backdrop-blur-md px-2 py-1 rounded-lg">
              {item.affect.weightOz}
            </span>
          </div>

          <div className="text-[11px] text-white/90 bg-black/50 backdrop-blur-md p-2.5 rounded-xl border border-white/10 line-clamp-2">
            <span className="text-indigo-300 font-mono text-[10px] uppercase mr-1.5">
              {registerHighlight.label}:
            </span>
            {registerHighlight.text}
          </div>
        </div>

        {/* Title & Origin */}
        <h3 className="font-bold text-base text-white line-clamp-1">{item.title}</h3>
        <p className="text-xs text-zinc-400 mt-0.5 mb-2.5">{item.origin}</p>

        {/* Intertextual Node Pills */}
        <div className="flex flex-wrap gap-1.5 mb-3">
          {item.intertextualNodes.slice(0, 2).map((node) => (
            <button
              key={node}
              onClick={(e) => {
                e.stopPropagation();
                onSelectNode(node);
              }}
              className="text-[10px] px-2 py-0.5 rounded-md bg-white/5 hover:bg-indigo-500/20 text-zinc-300 hover:text-indigo-200 border border-white/10 transition-all"
            >
              ↗ {node}
            </button>
          ))}
        </div>
      </div>

      {/* Machiavellian Lion Drop / Auction Footer */}
      <div className="pt-3 border-t border-white/10 flex items-center justify-between gap-2">
        {item.marketMode === 'timed_auction' ? (
          <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-xl bg-pink-500/20 border border-pink-500/30 text-pink-300 text-xs font-semibold">
            <span className="w-1.5 h-1.5 rounded-full bg-pink-400 animate-pulse" />
            <span>DROP BID • ${item.price}</span>
          </div>
        ) : item.marketMode === 'trade' ? (
          <div className="px-2.5 py-1 rounded-xl bg-purple-500/20 border border-purple-500/30 text-purple-300 text-xs font-semibold">
            ARCHIVE SWAP • ${item.price}
          </div>
        ) : (
          <div className="px-2.5 py-1 rounded-xl bg-emerald-500/20 border border-emerald-500/30 text-emerald-300 text-xs font-semibold">
            LION DROP • ${item.price}
          </div>
        )}

        {item.marketMode === 'timed_auction' ? (
          <button
            onClick={(e) => {
              e.stopPropagation();
              onLionBid();
            }}
            className="px-3 py-1.5 rounded-xl bg-white text-zinc-950 hover:bg-indigo-200 text-xs font-bold transition-all active:scale-95"
          >
            Bid ${item.price + 25}
          </button>
        ) : isShelfTab ? (
          <button
            onClick={(e) => {
              e.stopPropagation();
              onFlipToDrop();
            }}
            className="px-3 py-1.5 rounded-xl bg-indigo-500 hover:bg-indigo-400 text-white text-xs font-semibold transition-all"
          >
            Launch Drop
          </button>
        ) : (
          <button
            onClick={(e) => {
              e.stopPropagation();
              onInspect();
            }}
            className="px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-medium transition-all"
          >
            Observe
          </button>
        )}
      </div>
    </article>
  );
}
