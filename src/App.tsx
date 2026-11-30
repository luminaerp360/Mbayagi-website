import React, { useState, useEffect, useRef } from 'react';
import {
  Mic,
  Film,
  Sparkles,
  ArrowUpRight,
  FileText,
  Eye,
  Award,
  CheckCircle2,
  MapPin,
  GraduationCap,
  Maximize2,
  Calendar,
  Compass,
  Building2,
  Clapperboard,
  Camera,
  ChevronRight,
  ChevronLeft,
  Menu,
  X,
  Phone,
  MessageCircle,
  ArrowUp,
  Star,
  Quote,
  Play,
  Pause,
} from 'lucide-react';
import {
  PROFILE_INFO,
  WHY_CHOOSE_PILLARS,
  SERVICE_AREAS,
  TRUSTED_CLIENTS,
  SCREEN_CREDITS,
  ACTOR_SKILLS,
  FUTURE_PLANS,
  GALLERY_ITEMS,
  GalleryItem,
  ScreenCredit,
} from './data/portfolioData';
import { ResilientImage } from './components/ResilientImage';
import { LightboxModal } from './components/PortfolioModals';
import { BookingSection } from './components/BookingSection';

type PageId = 'home' | 'emcee' | 'acting' | 'portfolio' | 'clients' | 'booking';

const HERO_SPOTLIGHTS: {
  src: string;
  label: string;
  context: string;
  category: string;
  objectPosition?: string;
}[] = [
  {
    src: '/assets/aistudio/WhatsApp_Image_2026-11-25_at_12.46.53_c93c63aa.jpeg',
    label: 'VIP Luxury Garden Wedding Reception',
    context: 'Cream Double-Breasted Peak-Lapel Tailored Suit',
    category: 'Wedding Hosting',
    objectPosition: 'center 15%',
  },
  {
    src: '/assets/aistudio/WhatsApp_Image_2026-11-25_at_12.46.53__3__85da437c.jpeg',
    label: 'Eldoret City Innovation Week 2025',
    context: 'Executive Plenary & Keynote Moderation',
    category: 'Corporate Summit',
    objectPosition: 'center 15%',
  },
  {
    src: '/assets/aistudio/WhatsApp_Image_2026-11-25_at_12.46.54_aba96f86.jpeg',
    label: 'Floral Arch Luxury Ceremony Hosting',
    context: 'Classic Black Double-Breasted Suit & Wireless Headset',
    category: 'Garden Ceremony',
    objectPosition: 'center 32%',
  },
  {
    src: '/assets/aistudio/WhatsApp_Image_2026-11-25_at_12.46.55_f870a2a2.jpeg',
    label: 'Main Arena Concert & Gala Stage',
    context: 'Commanding Thousands Under Stage Spotlight Beams',
    category: 'Concert & Arena',
    objectPosition: 'center 35%',
  },
  {
    src: '/assets/aistudio/WhatsApp_Image_2026-11-25_at_12.46.52_0ff76826.jpeg',
    label: 'BodyFuel Championship Main Arena',
    context: 'Sage Green Ensemble Under Arena Visuals',
    category: 'Championship Gala',
    objectPosition: 'center 20%',
  },
  {
    src: '/assets/aistudio/WhatsApp_Image_2026-11-25_at_12.46.51__3__66811a99.jpeg',
    label: 'Red Carpet Arrival & Reception Pacing',
    context: 'Charcoal Mandarin-Collar Luxury Suit',
    category: 'Red Carpet Host',
    objectPosition: 'center 15%',
  },
  {
    src: '/assets/aistudio/WhatsApp_Image_2026-11-25_at_12.46.51__2__49809523.jpeg',
    label: 'Choreographed Grand Reception Entrance',
    context: 'Stone-Beige Double-Breasted Suit',
    category: 'Celebration Flow',
    objectPosition: 'center 20%',
  },
  {
    src: '/assets/aistudio/WhatsApp_Image_2026-11-25_at_12.46.51_b46679da.jpeg',
    label: 'Official Stage & Screen Portrait',
    context: 'Sharp Editorial Profile & Sartorial Poise',
    category: 'Stage & Screen',
    objectPosition: 'center 10%',
  },
];

const RUN_OF_SHOW_BLUEPRINTS: Record<
  string,
  { phase: string; timing: string; detail: string }[]
> = {
  '01': [
    {
      phase: 'Protocol & Executive Welcome',
      timing: 'Phase 01 · 08:30 – 09:30',
      detail: 'Setting an articulate, authoritative tone while recognizing VIP guests, dignitaries, and executive board members.',
    },
    {
      phase: 'Keynote & Panel Transitions',
      timing: 'Phase 02 · 09:30 – 14:00',
      detail: 'Bridging speaker sessions with crisp intellectual takeaways, lively audience Q&A moderation, and strict schedule adherence.',
    },
    {
      phase: 'Brand Reveal & Closing Synthesis',
      timing: 'Phase 03 · 14:00 – 17:00',
      detail: 'Anchoring product unboxings, gala presentations, media spotlights, and corporate networking with sustained energy.',
    },
  ],
  '02': [
    {
      phase: 'Red Carpet & Guest Warm-Up',
      timing: 'Phase 01 · 13:00 – 14:30',
      detail: 'Welcoming families, friends, and bridal parties with charm, light icebreakers, and joyful anticipation before the grand procession.',
    },
    {
      phase: 'Choreographed Grand Entrance',
      timing: 'Phase 02 · 14:30 – 16:30',
      detail: 'Synchronizing music cues with the DJ, bridal party choreography, and the newlywed couple’s unforgettable, high-energy arrival.',
    },
    {
      phase: 'Toasts, Cake & Dancefloor Kickoff',
      timing: 'Phase 03 · 16:30 – 20:00',
      detail: 'Guiding heartfelt speeches, cake cutting, cultural gifts, and seamlessly igniting an electric, celebration-filled dancefloor.',
    },
  ],
  '03': [
    {
      phase: 'High-Energy Opening & Icebreaker',
      timing: 'Phase 01 · 18:00 – 19:30',
      detail: 'Shifting corporate teams from boardroom mindset into celebratory gala atmosphere within the first five minutes.',
    },
    {
      phase: 'Awards & Milestone Spotlights',
      timing: 'Phase 02 · 19:30 – 21:30',
      detail: 'Elevating every award recipient, CEO keynote, and leadership tribute with stadium-grade applause and warmth.',
    },
    {
      phase: 'Live Entertainment & Finale',
      timing: 'Phase 03 · 21:30 – Midnight',
      detail: 'Collaborating dynamically with the live band, guest artists, and DJ to keep the celebratory momentum surging.',
    },
  ],
  '04': [
    {
      phase: 'Dynamic Icebreakers & Alignment',
      timing: 'Phase 01 · Morning Session',
      detail: 'Dissolving departmental barriers, energizing participants across seniorities, and establishing a fun, psychological safety zone.',
    },
    {
      phase: 'Synergy & Leadership Challenges',
      timing: 'Phase 02 · Midday Exercises',
      detail: 'Facilitating structured outdoor or indoor challenges targeting collaborative problem solving, active trust, and communication.',
    },
    {
      phase: 'Executive Debrief & Takeaways',
      timing: 'Phase 03 · Afternoon Wrap-up',
      detail: 'Translating retreat activities into practical workplace cohesion, shared purpose, and enduring team morale.',
    },
  ],
};

const TESTIMONIALS = [
  {
    quote:
      'Mbayagi commanded our 800+ delegate plenary with absolute poise, strict timekeeping, and captivating energy. He kept our executive board and regional delegates thoroughly engaged throughout the entire two-day summit.',
    author: 'Faith K. Mwangi',
    role: 'Lead Events Strategist',
    org: 'East Africa Financial Innovation Summit',
  },
  {
    quote:
      'We could not have dreamed of a better wedding emcee. Mbayagi brought sophistication during the formal protocols, kept our families laughing, and turned the reception into an unforgettable celebration.',
    author: 'Dr. Brian & Sharon Ochieng',
    role: 'Newlyweds',
    org: 'Safari Park Hotel Reception',
  },
  {
    quote:
      'On film sets and commercial campaigns, Kevin brings an emotionally grounded authenticity and immense vocal discipline that immediately elevates the entire production. A truly consummate actor and collaborator.',
    author: 'Martin Ndung’u',
    role: 'Commercial Producer & Casting Director',
    org: 'Nairobi Film Collective',
  },
];

export default function App() {
  const [activePage, setActivePage] = useState<PageId>('home');
  const [heroIndex, setHeroIndex] = useState(0);
  const [prevHeroIndex, setPrevHeroIndex] = useState<number | null>(null);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [isHeroImageLoading, setIsHeroImageLoading] = useState(false);
  const loadedImagesRef = useRef<Record<string, boolean>>({});
  const targetIndexRef = useRef<number | null>(null);

  const [activeServiceIdx, setActiveServiceIdx] = useState(0);
  const [creditFilter, setCreditFilter] = useState<'all' | 'TV & Film' | 'Commercial'>('all');
  const [selectedCredit, setSelectedCredit] = useState<ScreenCredit>(SCREEN_CREDITS[0]);
  const [galleryCategory, setGalleryCategory] = useState<'all' | 'corporate' | 'weddings' | 'stage'>('all');
  const [galleryLayout, setGalleryLayout] = useState<'bento' | 'uniform'>('bento');
  const [lightboxItem, setLightboxItem] = useState<GalleryItem | null>(null);
  const [bookingCategory, setBookingCategory] = useState<string | undefined>(undefined);
  const [bookingNote, setBookingNote] = useState<string | undefined>(undefined);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);

  // Preload and decode helper ensuring zero flicker and verified loading
  const preloadAndDecodeImage = (src: string): Promise<boolean> => {
    if (loadedImagesRef.current[src]) {
      return Promise.resolve(true);
    }
    return new Promise((resolve) => {
      const img = new Image();
      img.src = src;
      const onReady = () => {
        if ('decode' in img) {
          img
            .decode()
            .then(() => {
              loadedImagesRef.current[src] = true;
              resolve(true);
            })
            .catch(() => {
              loadedImagesRef.current[src] = true;
              resolve(true);
            });
        } else {
          loadedImagesRef.current[src] = true;
          resolve(true);
        }
      };

      if (img.complete) {
        onReady();
      } else {
        img.onload = onReady;
        img.onerror = () => {
          loadedImagesRef.current[src] = true; // prevent hanging
          resolve(false);
        };
      }
    });
  };

  // Eagerly preload all hero spotlights on mount so they are cached in memory
  useEffect(() => {
    HERO_SPOTLIGHTS.forEach((spotlight) => {
      preloadAndDecodeImage(spotlight.src);
    });
  }, []);

  // Safe hero transition: NEVER changes the displayed photo until the next photo has loaded well
  const transitionToHeroIndex = (targetIdx: number) => {
    if (targetIdx === heroIndex) return;
    const targetItem = HERO_SPOTLIGHTS[targetIdx];
    if (!targetItem) return;

    targetIndexRef.current = targetIdx;

    if (loadedImagesRef.current[targetItem.src]) {
      setPrevHeroIndex(heroIndex);
      setHeroIndex(targetIdx);
      setIsHeroImageLoading(false);
    } else {
      setIsHeroImageLoading(true);
      preloadAndDecodeImage(targetItem.src).then(() => {
        if (targetIndexRef.current === targetIdx) {
          setPrevHeroIndex(heroIndex);
          setHeroIndex(targetIdx);
          setIsHeroImageLoading(false);
        }
      });
    }
  };

  // Auto-play for hero section photos: only advances when next photo is fully loaded
  useEffect(() => {
    if (!isAutoPlaying || activePage !== 'home') return;

    const nextIdx = (heroIndex + 1) % HERO_SPOTLIGHTS.length;
    const nextItem = HERO_SPOTLIGHTS[nextIdx];

    // Proactively start preloading the next image in line
    preloadAndDecodeImage(nextItem.src);

    const timer = setTimeout(() => {
      if (loadedImagesRef.current[nextItem.src]) {
        setPrevHeroIndex(heroIndex);
        setHeroIndex(nextIdx);
      } else {
        setIsHeroImageLoading(true);
        preloadAndDecodeImage(nextItem.src).then(() => {
          setPrevHeroIndex(heroIndex);
          setHeroIndex(nextIdx);
          setIsHeroImageLoading(false);
        });
      }
    }, 4000);

    return () => clearTimeout(timer);
  }, [heroIndex, isAutoPlaying, activePage]);

  // Scroll listener for back-to-top button
  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 400);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Scroll reveal observer: triggers slide-in from left/right and fade-in
  // Both on scroll down and re-arming when scrolling up
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
          } else {
            // When scrolling out of viewport (either top or bottom), remove in-view
            // so scrolling back up or down re-triggers the transition smoothly
            const rect = entry.boundingClientRect;
            if (rect.top > window.innerHeight * 0.95 || rect.bottom < -50) {
              entry.target.classList.remove('in-view');
            }
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: '0px 0px -30px 0px',
      }
    );

    // Give DOM a microtask to settle after page switch or filter change
    const timer = setTimeout(() => {
      const elements = document.querySelectorAll(
        '.reveal-left, .reveal-right, .reveal-up, .reveal-fade'
      );
      elements.forEach((el) => observer.observe(el));
    }, 60);

    return () => {
      clearTimeout(timer);
      observer.disconnect();
    };
  }, [activePage, activeServiceIdx, creditFilter, galleryCategory, galleryLayout]);

  const navigateToPage = (page: PageId) => {
    setActivePage(page);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNextHero = () => {
    transitionToHeroIndex((heroIndex + 1) % HERO_SPOTLIGHTS.length);
  };

  const handlePrevHero = () => {
    transitionToHeroIndex((heroIndex - 1 + HERO_SPOTLIGHTS.length) % HERO_SPOTLIGHTS.length);
  };

  const handleSelectDot = (idx: number) => {
    transitionToHeroIndex(idx);
  };

  const filteredCredits =
    creditFilter === 'all'
      ? SCREEN_CREDITS
      : SCREEN_CREDITS.filter((c) => c.type === creditFilter);

  const filteredGallery =
    galleryCategory === 'all'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === galleryCategory);

  const handleBookWithContext = (category: string, note: string) => {
    setBookingCategory(category);
    setBookingNote(note);
    setLightboxItem(null);
    navigateToPage('booking');
  };

  const handleBookSimilarFromGallery = (item: GalleryItem) => {
    const categoryMap: Record<GalleryItem['category'], string> = {
      corporate: 'Corporate Event / Conference',
      weddings: 'Wedding & Reception Hosting',
      stage: 'End Year Party / Gala Dinner',
    };
    handleBookWithContext(
      categoryMap[item.category],
      `Inspired by portfolio moment: "${item.title}" (${item.event}).`
    );
  };

  const activeService = SERVICE_AREAS[activeServiceIdx];
  const activeBlueprint = RUN_OF_SHOW_BLUEPRINTS[activeService.index] || RUN_OF_SHOW_BLUEPRINTS['01'];

  // Clean, straight-to-the-point navigation links
  const NAV_LINKS: { id: PageId; label: string }[] = [
    { id: 'home', label: 'Home' },
    { id: 'emcee', label: 'Emcee' },
    { id: 'acting', label: 'Acting' },
    { id: 'portfolio', label: 'Portfolio' },
    { id: 'clients', label: 'Clients' },
  ];

  return (
    <div className="min-h-screen bg-[#FAF7F2] text-[#141413] flex flex-col selection:bg-[#7A1C24] selection:text-[#FAF7F2] relative">
      {/* ===================================================================
          CLEAN & SIMPLE TOP NAVIGATION BAR
      =================================================================== */}
      <header className="sticky top-0 z-50 bg-[#FAF7F2]/95 backdrop-blur-md border-b border-[#E8DEC8]">
        <div className="max-w-7xl mx-auto h-18 px-4 sm:px-6 flex items-center justify-between">
          {/* Straightforward Brand Wordmark */}
          <button
            type="button"
            onClick={() => navigateToPage('home')}
            className="text-left cursor-pointer group"
          >
            <span className="font-serif text-xl sm:text-2xl font-bold tracking-tight text-[#141413] group-hover:text-[#7A1C24] transition-colors">
              MBAYAGI KEVIN
            </span>
          </button>

          {/* Simple Desktop Nav Links */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-7 text-sm font-semibold"
          >
            {NAV_LINKS.map((link) => {
              const isActive = activePage === link.id;
              return (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => navigateToPage(link.id)}
                  className={`py-1 transition-colors cursor-pointer relative ${
                    isActive
                      ? 'text-[#7A1C24] font-bold'
                      : 'text-[#615C53] hover:text-[#141413]'
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <span className="absolute -bottom-1 left-0 right-0 h-0.5 bg-[#7A1C24] rounded-full" />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Simple Direct Actions */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => navigateToPage('booking')}
              className={`px-4 sm:px-5 py-2.5 rounded-lg text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                activePage === 'booking'
                  ? 'bg-[#1B4D3E] text-white'
                  : 'bg-[#7A1C24] hover:bg-[#5E141B] text-white shadow-xs'
              }`}
            >
              Book Now
            </button>

            {/* Mobile Menu Button */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle navigation"
              className="md:hidden p-2 rounded-lg text-[#141413] hover:bg-[#EFE8DC] transition-colors cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Straightforward Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-[#E8DEC8] bg-[#FAF7F2] px-6 py-5 space-y-3 shadow-lg">
            <div className="space-y-1">
              {NAV_LINKS.map((link) => {
                const isActive = activePage === link.id;
                return (
                  <button
                    key={link.id}
                    type="button"
                    onClick={() => navigateToPage(link.id)}
                    className={`w-full text-left py-2.5 px-3 rounded-lg text-base font-semibold transition-colors cursor-pointer ${
                      isActive
                        ? 'bg-[#7A1C24] text-white font-bold'
                        : 'text-[#4A453E] hover:bg-[#EFE8DC]'
                    }`}
                  >
                    {link.label}
                  </button>
                );
              })}
            </div>
            <div className="pt-2 border-t border-[#E8DEC8]">
              <button
                type="button"
                onClick={() => navigateToPage('booking')}
                className="w-full py-3 rounded-lg bg-[#7A1C24] text-white font-bold text-sm text-center"
              >
                Book Now
              </button>
            </div>
          </div>
        )}
      </header>

      {/* ===================================================================
          MAIN CONTENT ROUTER
      =================================================================== */}
      <main className="flex-1">
        {/* ===================================================================
            PAGE 1: HOME PAGE
        =================================================================== */}
        {activePage === 'home' && (
          <div>
            {/* HERO SECTION WITH FAST-PACED ROTATING PHOTOS */}
            <section className="relative pt-0 pb-12 sm:pt-0 sm:pb-16 lg:pt-14 lg:pb-20 overflow-hidden bg-gradient-to-b from-[#F5EFE4] via-[#FAF7F2] to-[#FAF7F2]">
              <div className="max-w-7xl mx-auto px-0 lg:px-6">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-12 items-center">
                  
                  {/* PHOTO SHOWCASE: ORDER 1 ON MOBILE (COVERS THE PAGE), ORDER 2 ON DESKTOP */}
                  <div className="order-1 lg:order-2 lg:col-span-6 w-full reveal-right">
                    <div
                      className="relative w-full rounded-none lg:rounded-3xl overflow-hidden bg-[#141211] border-b lg:border-2 border-[#D4AF37]/40 lg:border-[#D4AF37]/50 shadow-md lg:shadow-2xl h-[70vh] sm:h-[75vh] min-h-[480px] max-h-[720px] lg:h-auto lg:min-h-0 lg:max-h-none lg:aspect-[4/5] group"
                      onMouseEnter={() => setIsAutoPlaying(false)}
                      onMouseLeave={() => setIsAutoPlaying(true)}
                    >
                      {/* Stable Underlay (previous image): guarantees rock-solid continuity with zero flicker or blank gaps */}
                      {prevHeroIndex !== null && prevHeroIndex !== heroIndex && (
                        <div className="absolute inset-0 z-0 pointer-events-none">
                          <ResilientImage
                            src={HERO_SPOTLIGHTS[prevHeroIndex].src}
                            alt={HERO_SPOTLIGHTS[prevHeroIndex].label}
                            className="w-full h-full object-cover"
                            style={{ objectPosition: HERO_SPOTLIGHTS[prevHeroIndex].objectPosition || 'center 20%' }}
                          />
                        </div>
                      )}

                      {/* Active Hero Image: mounts and fades in smoothly on top only after fully loaded */}
                      <div
                        key={HERO_SPOTLIGHTS[heroIndex].src}
                        className="absolute inset-0 z-[1] animate-hero-fade"
                      >
                        <ResilientImage
                          src={HERO_SPOTLIGHTS[heroIndex].src}
                          alt={HERO_SPOTLIGHTS[heroIndex].label}
                          className="w-full h-full object-cover"
                          style={{ objectPosition: HERO_SPOTLIGHTS[heroIndex].objectPosition || 'center 20%' }}
                        />
                      </div>

                      {/* Subtle Vignette Gradient */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/25 to-transparent pointer-events-none z-[2]" />

                      {/* Top Bar on Photo: Category, Preload Pulse & Play/Pause */}
                      <div className="absolute top-4 inset-x-4 flex items-center justify-between z-10">
                        <div className="flex items-center gap-2">
                          <span className="px-3 py-1 rounded-full bg-black/70 backdrop-blur-md border border-white/20 text-xs font-mono font-bold text-[#F2C478] uppercase tracking-wider">
                            {HERO_SPOTLIGHTS[heroIndex].category}
                          </span>
                          {isHeroImageLoading && (
                            <span className="px-2.5 py-1 rounded-full bg-black/75 backdrop-blur-md border border-[#F2C478]/40 text-[10px] font-mono text-[#F2C478] animate-pulse">
                              Loading next look...
                            </span>
                          )}
                        </div>

                        {/* Play/Pause Toggle Indicator */}
                        <button
                          type="button"
                          onClick={() => setIsAutoPlaying(!isAutoPlaying)}
                          aria-label={isAutoPlaying ? 'Pause rotation' : 'Play rotation'}
                          className="p-1.5 rounded-full bg-black/60 backdrop-blur-md border border-white/20 text-white/90 hover:text-white transition-colors cursor-pointer"
                        >
                          {isAutoPlaying ? (
                            <Pause className="w-3.5 h-3.5" />
                          ) : (
                            <Play className="w-3.5 h-3.5 fill-current" />
                          )}
                        </button>
                      </div>

                      {/* Progress Ticker Line at top */}
                      <div className="absolute top-0 inset-x-0 h-1 bg-white/20 z-20">
                        <div
                          key={`${heroIndex}-${isHeroImageLoading}`}
                          className="h-full bg-[#F2C478] transition-all"
                          style={{
                            animation: isAutoPlaying && !isHeroImageLoading ? 'progress 4s linear forwards' : 'none',
                            width: isHeroImageLoading ? '100%' : '100%',
                          }}
                        />
                      </div>

                      {/* Navigation Arrows on Hover */}
                      <button
                        type="button"
                        onClick={handlePrevHero}
                        aria-label="Previous photo"
                        className="absolute left-3 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-black/50 hover:bg-[#7A1C24] text-white flex items-center justify-center backdrop-blur-sm border border-white/20 transition-all opacity-80 hover:opacity-100 cursor-pointer"
                      >
                        <ChevronLeft className="w-5 h-5" />
                      </button>

                      <button
                        type="button"
                        onClick={handleNextHero}
                        aria-label="Next photo"
                        className="absolute right-3 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-black/50 hover:bg-[#7A1C24] text-white flex items-center justify-center backdrop-blur-sm border border-white/20 transition-all opacity-80 hover:opacity-100 cursor-pointer"
                      >
                        <ChevronRight className="w-5 h-5" />
                      </button>

                      {/* Bottom Caption & Fast Thumbnails */}
                      <div className="absolute bottom-0 inset-x-0 p-4 sm:p-6 text-white z-10">
                        <div className="space-y-1 mb-2.5 sm:mb-3">
                          <p className="font-serif text-base sm:text-xl font-bold text-white leading-snug line-clamp-1">
                            {HERO_SPOTLIGHTS[heroIndex].label}
                          </p>
                          <p className="text-[11px] sm:text-xs text-[#E5DEC9] line-clamp-1">
                            {HERO_SPOTLIGHTS[heroIndex].context}
                          </p>
                        </div>

                        {/* Fast Clickable Dots Indicator */}
                        <div className="flex items-center gap-1.5 pt-2 border-t border-white/15">
                          {HERO_SPOTLIGHTS.map((item, idx) => (
                            <button
                              key={item.src}
                              type="button"
                              onClick={() => handleSelectDot(idx)}
                              aria-label="Select stage look"
                              className={`h-2 rounded-full transition-all cursor-pointer ${
                                heroIndex === idx
                                  ? 'w-7 bg-[#F2C478]'
                                  : 'w-2 bg-white/40 hover:bg-white/80'
                              }`}
                            />
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* EDITORIAL CONTENT: ORDER 2 ON MOBILE (BELOW IMAGE), ORDER 1 ON DESKTOP */}
                  <div className="order-2 lg:order-1 lg:col-span-6 px-4 sm:px-6 lg:px-0 space-y-5 reveal-left flex flex-col items-center text-center lg:items-start lg:text-left">
                    {/* Category Pill */}
                    <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#E8DEC8] text-xs font-semibold text-[#7A1C24] shadow-2xs">
                      <span className="w-2 h-2 rounded-full bg-[#10B981] animate-pulse" />
                      <span>Professional Emcee & Showmax Actor · Kenya</span>
                    </div>

                    <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-[#141413] tracking-tight leading-[1.12] sm:leading-[1.08]">
                      The MC with{' '}
                      <span className="italic font-normal text-[#7A1C24]">Class, Energy</span>{' '}
                      and{' '}
                      <span className="underline decoration-[#D4AF37] decoration-2 underline-offset-8">
                        Style.
                      </span>
                    </h1>

                    <p className="text-sm sm:text-base lg:text-lg text-[#524D44] leading-relaxed max-w-[56ch]">
                      {PROFILE_INFO.emceeBio}
                    </p>

                    {/* Action Buttons */}
                    <div className="pt-1 sm:pt-2 flex flex-wrap items-center justify-center lg:justify-start gap-2.5 sm:gap-3 w-full sm:w-auto">
                      <button
                        type="button"
                        onClick={() => navigateToPage('booking')}
                        className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-[#7A1C24] hover:bg-[#5E141B] text-white text-sm font-bold transition-all inline-flex items-center justify-center gap-2 shadow-sm cursor-pointer"
                      >
                        <span>Book Mbayagi</span>
                        <ArrowUpRight className="w-4 h-4 text-[#F2C478]" />
                      </button>

                      <button
                        type="button"
                        onClick={() => navigateToPage('portfolio')}
                        className="w-full sm:w-auto px-5 py-3.5 rounded-xl bg-white hover:bg-[#F2ECE1] text-[#141413] border border-[#E5DEC9] text-sm font-semibold transition-all inline-flex items-center justify-center gap-2 shadow-2xs cursor-pointer"
                      >
                        <Camera className="w-4 h-4 text-[#7A1C24]" />
                        <span>View Portfolio</span>
                      </button>

                      <a
                        href={`https://wa.me/${PROFILE_INFO.whatsappNumber}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full sm:w-auto px-4 py-3.5 rounded-xl bg-[#25D366]/10 hover:bg-[#25D366]/20 text-[#128C7E] border border-[#25D366]/30 text-xs font-bold transition-all inline-flex items-center justify-center gap-2"
                      >
                        <MessageCircle className="w-4 h-4 fill-current" />
                        <span>WhatsApp</span>
                      </a>
                    </div>

                    {/* Quick Craft Navigation */}
                    <div className="pt-4 border-t border-[#E8DEC8] flex flex-wrap items-center justify-center lg:justify-start gap-4 sm:gap-5 text-xs w-full">
                      <button
                        type="button"
                        onClick={() => navigateToPage('emcee')}
                        className="inline-flex items-center gap-1.5 font-bold text-[#7A1C24] hover:underline cursor-pointer"
                      >
                        <Mic className="w-3.5 h-3.5" />
                        <span>Explore Emcee Craft</span>
                      </button>
                      <span className="text-[#C7B99B]" aria-hidden="true">·</span>
                      <button
                        type="button"
                        onClick={() => navigateToPage('acting')}
                        className="inline-flex items-center gap-1.5 font-bold text-[#1B4D3E] hover:underline cursor-pointer"
                      >
                        <Film className="w-3.5 h-3.5" />
                        <span>Explore Screen Acting</span>
                      </button>
                    </div>
                  </div>

                </div>

                {/* Stat Badges Row */}
                <div className="mt-10 sm:mt-12 lg:mt-14 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
                  <div className="p-5 rounded-2xl bg-[#7A1C24] text-white shadow-xs border border-[#91242E] reveal-left delay-75">
                    <span className="font-mono text-2xl sm:text-3xl font-extrabold text-[#F2C478] tabular-nums block">
                      9+ Years
                    </span>
                    <span className="text-xs sm:text-sm font-bold text-white mt-1 block">Live Stages</span>
                    <span className="text-[11px] text-[#F3E9E2]/80 mt-0.5 block truncate">
                      Conferences · Weddings · Galas
                    </span>
                  </div>

                  <div className="p-5 rounded-2xl bg-[#1B4D3E] text-white shadow-xs border border-[#276B57] reveal-left delay-150">
                    <span className="font-mono text-2xl sm:text-3xl font-extrabold text-[#F2C478] tabular-nums block">
                      10+ Credits
                    </span>
                    <span className="text-xs sm:text-sm font-bold text-white mt-1 block">TV & Film</span>
                    <span className="text-[11px] text-[#E2F2EC]/80 mt-0.5 block truncate">
                      Showmax Series & National Ads
                    </span>
                  </div>

                  <div className="p-5 rounded-2xl bg-[#9C6514] text-white shadow-xs border border-[#BD7C1C] reveal-right delay-200">
                    <span className="font-mono text-2xl sm:text-3xl font-extrabold text-[#FFF3D6] tabular-nums block">
                      4 Domains
                    </span>
                    <span className="text-xs sm:text-sm font-bold text-white mt-1 block">Specialized Hosting</span>
                    <span className="text-[11px] text-[#FFF3D6]/85 mt-0.5 block truncate">
                      Corporate · Weddings · Team Building
                    </span>
                  </div>

                  <div className="p-5 rounded-2xl bg-[#0F172A] text-white shadow-xs border border-slate-700 reveal-right delay-300">
                    <span className="font-mono text-2xl sm:text-3xl font-extrabold text-[#F2C478] tabular-nums block">
                      Top Brands
                    </span>
                    <span className="text-xs sm:text-sm font-bold text-white mt-1 block">Client Trust</span>
                    <span className="text-[11px] text-[#CBD5E1] mt-0.5 block truncate">
                      CBK · EcoBank · Airtel · Carrefour
                    </span>
                  </div>
                </div>
              </div>
            </section>

            {/* SEAMLESS INFINITE CLIENT MARQUEE */}
            <div className="bg-[#7A1C24] text-[#FAF7F2] py-3.5 border-y border-[#91242E] overflow-hidden">
              <div className="animate-marquee-continuous flex items-center gap-12 whitespace-nowrap text-xs font-mono tracking-wider uppercase">
                {[...TRUSTED_CLIENTS, ...TRUSTED_CLIENTS, ...TRUSTED_CLIENTS].map((client, idx) => (
                  <span key={`${client.name}-${idx}`} className="inline-flex items-center gap-3">
                    <span className="text-[#F2C478] font-bold">{client.name}</span>
                    <span className="text-white/40" aria-hidden="true">★</span>
                    <span className="text-white/80 text-[11px]">{client.sector}</span>
                  </span>
                ))}
              </div>
            </div>

            {/* DUAL CRAFT SHOWCASE */}
            <section className="py-16 md:py-24 bg-[#FAF7F2]">
              <div className="max-w-7xl mx-auto px-4 sm:px-6">
                <div className="text-center max-w-2xl mx-auto mb-14 reveal-fade">
                  <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#141413]">
                    Two Disciplines. One Standard of Excellence.
                  </h2>
                  <p className="text-sm text-[#615C53] mt-2">
                    Professional event hosting and commanding screen acting across Kenya and Africa.
                  </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  {/* Card 1: Master of Ceremonies */}
                  <div className="group rounded-3xl overflow-hidden border border-[#E8DEC8] bg-white shadow-sm flex flex-col justify-between card-hover-lift reveal-left">
                    {/* Visual Banner of Live Stage Emcee with Proper Photographic Framing */}
                    <div className="relative aspect-[16/10] sm:aspect-[4/3] md:aspect-[16/11] overflow-hidden bg-[#141211]">
                      <ResilientImage
                        src="/assets/aistudio/WhatsApp_Image_2026-11-25_at_12.46.54_aba96f86.jpeg"
                        alt="Mbayagi Kevin commanding a luxury wedding reception"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                        style={{ objectPosition: 'center 32%' }}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/25 pointer-events-none" />
                      
                      {/* Top Badges placed safely away from subject's face */}
                      <div className="absolute top-4 left-4 right-4 flex items-center justify-between text-xs text-white z-10">
                        <span className="font-mono text-[#F2C478] font-bold text-[11px] bg-black/75 px-3 py-1 rounded-full backdrop-blur-md border border-white/10 shadow-xs">
                          Discipline 01
                        </span>
                        <span className="font-mono text-white text-[11px] bg-black/75 px-3 py-1 rounded-full backdrop-blur-md border border-white/10 shadow-xs">
                          9+ Years Live Command
                        </span>
                      </div>

                      {/* Subtle Bottom Caption Pill */}
                      <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-xs text-white/90 z-10 pointer-events-none">
                        <span className="text-[11px] font-mono text-[#F2C478] bg-black/60 px-2.5 py-0.5 rounded-md backdrop-blur-xs">
                          Live Stage & Event Protocol
                        </span>
                        <span className="text-[11px] text-white/80 bg-black/60 px-2 py-0.5 rounded-md backdrop-blur-xs hidden sm:inline">
                          Weddings · Galas · Summits
                        </span>
                      </div>
                    </div>

                    <div className="p-7 sm:p-9 flex-1 flex flex-col justify-between">
                      <div>
                        <div className="flex items-center justify-between gap-4 mb-4">
                          <span className="text-xs font-bold text-[#7A1C24] uppercase tracking-wider">
                            Stage Command
                          </span>
                          <span className="px-3 py-1 rounded-full bg-[#7A1C24]/10 text-[#7A1C24] font-mono text-xs font-bold">
                            Corporate & Weddings
                          </span>
                        </div>

                        <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#141413] mb-3">
                          Master of Ceremonies
                        </h3>
                        <p className="text-sm text-[#524D44] leading-relaxed mb-6">
                          Structured event architecture, articulate executive protocol, spontaneous crowd energy,
                          and an unwavering commitment to strict timekeeping.
                        </p>

                        <div className="grid grid-cols-2 gap-2.5 mb-6 text-xs font-semibold">
                          {SERVICE_AREAS.map((item) => (
                            <div
                              key={item.index}
                              className="p-3 rounded-xl bg-[#F7F3EA] border border-[#E5DEC9] text-[#141413] flex items-center gap-2"
                            >
                              <span className="font-mono text-[#7A1C24] font-bold">{item.index}.</span>
                              <span>{item.title}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="px-8 py-4 bg-[#7A1C24] text-white flex items-center justify-between">
                      <span className="text-xs text-[#F2C478] font-medium">Event Protocols & Run-of-Show</span>
                      <button
                        type="button"
                        onClick={() => navigateToPage('emcee')}
                        className="px-4 py-2 rounded-lg bg-[#F2C478] hover:bg-[#E5B363] text-[#141413] text-xs font-bold transition-colors inline-flex items-center gap-1 cursor-pointer"
                      >
                        <span>Explore Emcee</span>
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  {/* Card 2: Screen & Commercial Actor */}
                  <div className="group rounded-3xl overflow-hidden border border-slate-800 bg-[#0F172A] text-white shadow-sm flex flex-col justify-between card-hover-lift reveal-right">
                    {/* Visual Banner of Screen Character with Proper Center Framing */}
                    <div className="relative aspect-[16/10] sm:aspect-[4/3] md:aspect-[16/11] overflow-hidden bg-[#0A0E17]">
                      <ResilientImage
                        src="/assets/aistudio/WhatsApp_Image_2026-11-25_at_12.46.51_b46679da.jpeg"
                        alt="Mbayagi Kevin screen and television actor scene"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                        style={{ objectPosition: 'center 10%' }}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A]/80 via-transparent to-black/25 pointer-events-none" />
                      
                      {/* Top Badges placed safely away from subject's face */}
                      <div className="absolute top-4 left-4 right-4 flex items-center justify-between text-xs text-white z-10">
                        <span className="font-mono text-[#F2C478] font-bold text-[11px] bg-black/75 px-3 py-1 rounded-full backdrop-blur-md border border-white/10 shadow-xs">
                          Discipline 02
                        </span>
                        <span className="font-mono text-[#6EE7B7] text-[11px] bg-black/75 px-3 py-1 rounded-full backdrop-blur-md border border-white/10 shadow-xs">
                          Showmax & National Ads
                        </span>
                      </div>

                      {/* Subtle Bottom Caption Pill */}
                      <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-xs text-white/90 z-10 pointer-events-none">
                        <span className="text-[11px] font-mono text-[#6EE7B7] bg-black/60 px-2.5 py-0.5 rounded-md backdrop-blur-xs">
                          Screen & Commercial Acting
                        </span>
                        <span className="text-[11px] text-white/80 bg-black/60 px-2 py-0.5 rounded-md backdrop-blur-xs hidden sm:inline">
                          Showmax Series · National Ads
                        </span>
                      </div>
                    </div>

                    <div className="p-7 sm:p-9 flex-1 flex flex-col justify-between">
                      <div>
                        <div className="flex items-center justify-between gap-4 mb-4">
                          <span className="text-xs font-bold text-[#F2C478] uppercase tracking-wider">
                            Screen Craft
                          </span>
                          <span className="px-3 py-1 rounded-full bg-emerald-500/20 text-[#6EE7B7] font-mono text-xs font-bold border border-emerald-500/30">
                            Dramatic Range & Lead
                          </span>
                        </div>

                        <h3 className="font-serif text-2xl sm:text-3xl font-bold text-white mb-3">
                          Television & Film Actor
                        </h3>
                        <p className="text-sm text-[#CBD5E1] leading-relaxed mb-6">
                          Emotionally grounded screen presence, psychological depth, and dynamic character range
                          across Kenya’s premier streaming series and commercial campaigns.
                        </p>

                        <div className="grid grid-cols-2 gap-2.5 mb-6 text-xs font-semibold">
                          {SCREEN_CREDITS.slice(0, 4).map((credit) => (
                            <div
                              key={credit.title}
                              className="p-3 rounded-xl bg-white/10 border border-white/15 text-white"
                            >
                              <span className="text-[#F2C478] font-bold block">{credit.title}</span>
                              <span className="text-[11px] text-[#CBD5E1] mt-0.5 block">{credit.platformOrBrand}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="px-8 py-4 bg-[#1B4D3E] text-white flex items-center justify-between">
                      <span className="text-xs text-[#F2C478] font-medium">Showmax Series & Commercial Credits</span>
                      <button
                        type="button"
                        onClick={() => navigateToPage('acting')}
                        className="px-4 py-2 rounded-lg bg-[#F2C478] hover:bg-[#E5B363] text-[#141413] text-xs font-bold transition-colors inline-flex items-center gap-1 cursor-pointer"
                      >
                        <span>Explore Acting</span>
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* SIGNATURE MOMENTS VISUAL GALLERY ON HOME PAGE */}
            <section className="py-16 md:py-24 bg-white border-t border-[#E8DEC8]">
              <div className="max-w-7xl mx-auto px-4 sm:px-6">
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
                  <div className="max-w-2xl reveal-left">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#7A1C24]/10 text-[#7A1C24] font-mono text-xs font-bold uppercase tracking-wider mb-3">
                      <Camera className="w-3.5 h-3.5" />
                      <span>Signature Moments</span>
                    </div>
                    <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#141413]">
                      Commanding Every Stage & Screen
                    </h2>
                    <p className="text-sm sm:text-base text-[#615C53] mt-2">
                      Real, unscripted charisma across corporate summits, luxury garden weddings, and premier television productions.
                    </p>
                  </div>

                  <div className="reveal-right">
                    <button
                      type="button"
                      onClick={() => navigateToPage('portfolio')}
                      className="px-5 py-2.5 rounded-xl bg-[#FAF7F2] hover:bg-[#EFE8DC] border border-[#E8DEC8] text-[#141413] text-xs sm:text-sm font-bold transition-all inline-flex items-center gap-2 cursor-pointer shadow-2xs hover:shadow-xs"
                    >
                      <span>Explore Full Portfolio</span>
                      <ChevronRight className="w-4 h-4 text-[#7A1C24]" />
                    </button>
                  </div>
                </div>

                {/* 4-Item Curated Visual Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                  {GALLERY_ITEMS.slice(0, 4).map((item, idx) => (
                    <div
                      key={item.id}
                      onClick={() => setLightboxItem(item)}
                      className={`group relative rounded-2xl overflow-hidden bg-[#141211] border border-[#E8DEC8] shadow-xs cursor-pointer card-hover-lift ${
                        idx % 2 === 0 ? 'reveal-up' : 'reveal-up delay-150'
                      }`}
                    >
                      <div className="aspect-[3/4] w-full overflow-hidden relative">
                        <ResilientImage
                          src={item.src}
                          alt={item.title}
                          className="w-full h-full object-cover object-top group-hover:scale-108 transition-transform duration-700 ease-out"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent opacity-80 group-hover:opacity-95 transition-opacity" />

                        {/* Hover Zoom Pill */}
                        <div className="absolute top-3 right-3 p-2 rounded-full bg-black/60 text-white/90 backdrop-blur-md opacity-0 group-hover:opacity-100 transition-opacity">
                          <Maximize2 className="w-4 h-4 text-[#F2C478]" />
                        </div>

                        {/* Category Tag */}
                        <div className="absolute top-3 left-3">
                          <span className="px-2.5 py-0.5 rounded-md bg-black/60 backdrop-blur-md text-[#F2C478] font-mono text-[10px] font-bold uppercase tracking-wider border border-white/10">
                            {item.categoryLabel}
                          </span>
                        </div>

                        {/* Bottom Info */}
                        <div className="absolute bottom-0 inset-x-0 p-4 text-white">
                          <p className="text-[11px] font-mono text-[#F2C478]">{item.event}</p>
                          <h3 className="font-serif text-base font-bold text-white leading-snug group-hover:text-[#F2C478] transition-colors">
                            {item.title}
                          </h3>
                          <p className="text-[11px] text-[#D1D5DB] mt-1 line-clamp-2">
                            {item.caption}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* TESTIMONIALS */}
            <section className="py-16 bg-gradient-to-b from-[#FAF7F2] to-[#F3EDE2] border-t border-[#E8DEC8]">
              <div className="max-w-7xl mx-auto px-4 sm:px-6">
                <div className="text-center max-w-2xl mx-auto mb-12 reveal-fade">
                  <div className="inline-flex items-center gap-1 text-[#D4AF37] mb-2">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-current" />
                    ))}
                  </div>
                  <h2 className="font-serif text-3xl font-bold text-[#141413]">
                    What Clients & Couples Say
                  </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {TESTIMONIALS.map((t, idx) => {
                    const animationClass =
                      idx === 0
                        ? 'reveal-left'
                        : idx === 1
                        ? 'reveal-up delay-150'
                        : 'reveal-right delay-300';
                    return (
                      <div
                        key={idx}
                        className={`p-7 rounded-2xl bg-white border border-[#E8DEC8] shadow-xs flex flex-col justify-between card-hover-lift ${animationClass}`}
                      >
                        <div>
                          <Quote className="w-7 h-7 text-[#7A1C24]/30 mb-3" />
                          <p className="font-serif text-sm text-[#2E2A25] italic leading-relaxed mb-6">
                            “{t.quote}”
                          </p>
                        </div>
                        <div className="pt-3 border-t border-[#F0EAE0]">
                          <p className="font-sans font-bold text-sm text-[#141413]">{t.author}</p>
                          <p className="text-xs text-[#7A1C24] font-medium">{t.role}</p>
                          <p className="text-[11px] text-[#8C8476] mt-0.5">{t.org}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </section>

            {/* QUICK CTA WITH EDITORIAL VISUAL PRESENCE */}
            <section className="relative py-16 md:py-20 bg-[#5E141B] overflow-hidden text-white border-t border-[#8A2432]">
              {/* Subtle Ambient Background Glows */}
              <div className="absolute -top-32 -right-32 w-96 h-96 rounded-full bg-[#D4AF37]/10 blur-3xl pointer-events-none" />
              <div className="absolute -bottom-32 -left-32 w-96 h-96 rounded-full bg-[#D4AF37]/10 blur-3xl pointer-events-none" />

              <div className="relative max-w-5xl mx-auto px-4 sm:px-6">
                <div className="bg-[#7A1C24]/90 rounded-3xl p-8 sm:p-12 border border-[#91242E] shadow-xl flex flex-col md:flex-row items-center gap-8 md:gap-12 reveal-fade">
                  {/* Circular Editorial Portrait of Mbayagi */}
                  <div className="shrink-0 relative">
                    <div className="w-28 h-28 sm:w-36 sm:h-36 rounded-full overflow-hidden border-4 border-[#F2C478]/80 shadow-2xl relative">
                      <ResilientImage
                        src="/assets/aistudio/WhatsApp_Image_2026-11-25_at_12.46.51__3__66811a99.jpeg"
                        alt="Mbayagi Kevin"
                        className="w-full h-full object-cover object-top"
                      />
                    </div>
                    <div className="absolute -bottom-2 inset-x-0 flex justify-center">
                      <span className="px-2.5 py-0.5 rounded-full bg-[#1B4D3E] text-white text-[10px] font-mono font-bold tracking-wider uppercase border border-white/20 shadow-xs">
                        Available 2026
                      </span>
                    </div>
                  </div>

                  {/* Editorial Copy & CTAs */}
                  <div className="flex-1 text-center md:text-left space-y-4">
                    <span className="text-xs font-mono font-bold text-[#F2C478] uppercase tracking-wider">
                      Direct Booking & Casting Collaboration
                    </span>
                    <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl font-bold text-white leading-tight">
                      Elevate Your Upcoming Stage, Wedding, or Screen Production
                    </h2>
                    <p className="text-sm sm:text-base text-[#F3E9E2]/90 leading-relaxed max-w-xl">
                      Available for wedding receptions, corporate conferences, and film casting across Kenya and continentally.
                    </p>

                    <div className="pt-2 flex flex-wrap items-center justify-center md:justify-start gap-3">
                      <button
                        type="button"
                        onClick={() => navigateToPage('booking')}
                        className="px-6 py-3.5 rounded-xl bg-[#F2C478] hover:bg-[#E5B363] text-[#141413] text-sm font-bold transition-all inline-flex items-center gap-2 cursor-pointer shadow-md"
                      >
                        <span>Configure Booking Brief</span>
                        <ArrowUpRight className="w-4 h-4" />
                      </button>
                      <a
                        href={`https://wa.me/${PROFILE_INFO.whatsappNumber}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-6 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-white text-sm font-semibold transition-all inline-flex items-center gap-2"
                      >
                        <MessageCircle className="w-4 h-4 fill-current text-[#25D366]" />
                        <span>WhatsApp Directly</span>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          </div>
        )}

        {/* ===================================================================
            PAGE 2: DEDICATED EMCEE DOSSIER PAGE
        =================================================================== */}
        {activePage === 'emcee' && (
          <div>
            <section className="py-14 md:py-18 bg-gradient-to-br from-[#6B1520] via-[#4D1018] to-[#1E090C] text-white border-b border-[#8A2432]/40">
              <div className="max-w-7xl mx-auto px-4 sm:px-6">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                  <div className="lg:col-span-8 space-y-4 reveal-left">
                    <span className="text-xs font-bold text-[#F2C478] uppercase tracking-wider block">
                      Official Emcee Dossier · 9+ Years Experience
                    </span>
                    <h1 className="font-serif text-3xl sm:text-5xl font-bold text-white tracking-tight">
                      The MC with Class, Energy and Style
                    </h1>
                    <p className="text-base text-[#F3E9E2]/90 leading-relaxed max-w-2xl">
                      {PROFILE_INFO.emceeBio}
                    </p>
                  </div>

                  <div className="lg:col-span-4 flex flex-col gap-3 reveal-right">
                    <button
                      type="button"
                      onClick={() => navigateToPage('booking')}
                      className="w-full py-3.5 px-5 rounded-xl bg-[#F2C478] hover:bg-[#E5B363] text-[#141413] text-sm font-bold transition-all flex items-center justify-center gap-2 cursor-pointer shadow-sm"
                    >
                      <span>Book Mbayagi</span>
                      <ArrowUpRight className="w-4 h-4 text-[#7A1C24]" />
                    </button>
                    <a
                      href={`https://wa.me/${PROFILE_INFO.whatsappNumber}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full py-3 px-5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-semibold transition-all flex items-center justify-center gap-2 border border-white/20"
                    >
                      <MessageCircle className="w-4 h-4 fill-current text-[#25D366]" />
                      <span>Direct WhatsApp Inquiries</span>
                    </a>
                  </div>
                </div>

                {/* Vision & Mission */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-10 pt-8 border-t border-white/15">
                  <div className="p-6 rounded-2xl bg-white/10 backdrop-blur-md border border-white/15 reveal-left">
                    <span className="font-mono text-xs font-bold text-[#F2C478] block mb-2">01 · VISION</span>
                    <p className="font-serif text-lg text-white">“{PROFILE_INFO.vision}”</p>
                  </div>
                  <div className="p-6 rounded-2xl bg-white/10 backdrop-blur-md border border-white/15 reveal-right">
                    <span className="font-mono text-xs font-bold text-[#F2C478] block mb-2">02 · MISSION</span>
                    <p className="font-serif text-lg text-white">“{PROFILE_INFO.mission}”</p>
                  </div>
                </div>
              </div>
            </section>

            {/* 4 CORE DOMAINS */}
            <section className="py-16 md:py-20 bg-[#FAF7F2]">
              <div className="max-w-7xl mx-auto px-4 sm:px-6">
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 reveal-fade">
                  <div>
                    <span className="text-xs font-bold text-[#7A1C24] uppercase tracking-wider block mb-1">
                      Event Specializations
                    </span>
                    <h2 className="font-serif text-3xl font-bold text-[#141413]">
                      Tailored Stage Command Across Four Domains
                    </h2>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    {SERVICE_AREAS.map((item, idx) => (
                      <button
                        key={item.index}
                        type="button"
                        onClick={() => setActiveServiceIdx(idx)}
                        className={`px-3.5 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                          activeServiceIdx === idx
                            ? 'bg-[#7A1C24] text-white shadow-xs'
                            : 'bg-[#EDE6D8] text-[#4A453D] hover:bg-[#E0D7C5]'
                        }`}
                      >
                        {item.index}. {item.title}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Domain Card */}
                <div className="rounded-3xl bg-white border border-[#E8DEC8] overflow-hidden shadow-sm grid grid-cols-1 lg:grid-cols-12">
                  <div className="lg:col-span-5 relative min-h-[340px] bg-[#141211] reveal-left">
                    <ResilientImage
                      src={activeService.featuredPhoto}
                      alt={activeService.title}
                      className="w-full h-full object-cover object-top"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />
                    <div className="absolute bottom-5 left-5 right-5 text-white">
                      <span className="font-mono text-xs font-bold text-[#F2C478] block mb-1">
                        DOMAIN {activeService.index}
                      </span>
                      <h3 className="font-serif text-xl font-bold text-white">{activeService.title}</h3>
                      <p className="text-xs text-[#E5DEC9] mt-0.5">{activeService.subtitle}</p>
                    </div>
                  </div>

                  <div className="lg:col-span-7 p-7 sm:p-9 flex flex-col justify-between reveal-right">
                    <div>
                      <p className="text-sm text-[#403B33] leading-relaxed mb-5">
                        {activeService.description}
                      </p>

                      <div className="mb-6">
                        <span className="text-xs font-mono uppercase tracking-wider text-[#7A1C24] font-bold block mb-2.5">
                          Formats Covered
                        </span>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                          {activeService.subItems.map((sub) => (
                            <div
                              key={sub}
                              className="flex items-center gap-2 p-2.5 rounded-lg bg-[#F7F3EA] border border-[#E5DEC9] text-xs font-semibold text-[#141413]"
                            >
                              <CheckCircle2 className="w-3.5 h-3.5 text-[#1B4D3E] shrink-0" />
                              <span>{sub}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Blueprint */}
                      <div className="pt-5 border-t border-[#ECE7D9]">
                        <span className="text-xs font-mono uppercase tracking-wider text-[#9C6514] font-bold block mb-3">
                          Run-of-Show Blueprint
                        </span>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                          {activeBlueprint.map((step) => (
                            <div
                              key={step.phase}
                              className="p-3.5 rounded-xl bg-[#FAF7F2] border border-[#E8DEC8]"
                            >
                              <span className="font-mono text-[10px] font-bold text-[#7A1C24] block mb-1">
                                {step.timing}
                              </span>
                              <p className="font-serif text-xs font-bold text-[#141413] mb-1">
                                {step.phase}
                              </p>
                              <p className="text-[11px] text-[#5C564C] leading-relaxed">{step.detail}</p>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="mt-6 pt-5 border-t border-[#ECE7D9] flex items-center justify-between">
                      <span className="text-xs text-[#6E6A63]">Run-of-show consultation included</span>
                      <button
                        type="button"
                        onClick={() =>
                          handleBookWithContext(
                            activeService.title,
                            `Inquiring about ${activeService.title}.`
                          )
                        }
                        className="px-4 py-2.5 rounded-lg bg-[#7A1C24] hover:bg-[#5E141B] text-white text-xs font-bold transition-colors inline-flex items-center gap-1.5 cursor-pointer"
                      >
                        <span>Book Format</span>
                        <ArrowUpRight className="w-3.5 h-3.5 text-[#F2C478]" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* 7-PILLAR GUARANTEE */}
            <section className="py-16 bg-gradient-to-b from-[#F2ECE1] to-[#E9E1D2] border-t border-[#DFD5C2]">
              <div className="max-w-7xl mx-auto px-4 sm:px-6">
                <div className="max-w-2xl mb-10 reveal-fade">
                  <h2 className="font-serif text-3xl font-bold text-[#141413]">
                    The 7-Pillar Stage Guarantee
                  </h2>
                  <p className="text-xs text-[#6B655B] mt-1">Why leading planners and couples choose Mbayagi.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                  {WHY_CHOOSE_PILLARS.map((pillar, idx) => {
                    const isDark = idx % 2 === 0 || idx === 6;
                    const animClass =
                      idx % 3 === 0
                        ? 'reveal-left'
                        : idx % 3 === 1
                        ? 'reveal-up delay-150'
                        : 'reveal-right delay-300';
                    return (
                      <div
                        key={pillar.index}
                        className={`p-6 rounded-2xl shadow-2xs card-hover-lift ${animClass} ${
                          isDark
                            ? 'bg-[#7A1C24] text-white'
                            : 'bg-white text-[#141413] border border-[#DFD5C0]'
                        } ${idx === 6 ? 'md:col-span-2 lg:col-span-3 bg-[#8F5B10] text-white' : ''}`}
                      >
                        <span
                          className={`font-mono text-xs font-bold block mb-2 ${
                            isDark ? 'text-[#F2C478]' : 'text-[#7A1C24]'
                          }`}
                        >
                          PILLAR {pillar.index}
                        </span>
                        <h3 className="font-serif text-lg font-bold mb-1.5">{pillar.title}</h3>
                        <p className={`text-xs leading-relaxed ${isDark ? 'text-white/85' : 'text-[#4A453E]'}`}>
                          {pillar.description}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>
            </section>
          </div>
        )}

        {/* ===================================================================
            PAGE 3: DEDICATED ACTING PROFILE & FILMOGRAPHY
        =================================================================== */}
        {activePage === 'acting' && (
          <div>
            <section className="py-14 md:py-20 bg-gradient-to-br from-[#0B1120] via-[#0F172A] to-[#1E293B] text-white border-b border-white/10">
              <div className="max-w-7xl mx-auto px-4 sm:px-6">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
                  
                  {/* Left Column: Bio, Credentials & Actions */}
                  <div className="lg:col-span-7 space-y-5 reveal-left">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F2C478]/15 border border-[#F2C478]/30 text-xs font-mono font-bold text-[#F2C478] uppercase tracking-wider">
                      <Clapperboard className="w-3.5 h-3.5" />
                      <span>Actor’s Profile & CV · 9+ Years Screen Experience</span>
                    </div>
                    
                    <h1 className="font-serif text-3xl sm:text-5xl font-bold text-white tracking-tight leading-tight">
                      Emotionally Grounded. Commanding on Screen.
                    </h1>
                    
                    <p className="text-base text-[#CBD5E1] leading-relaxed max-w-2xl">
                      {PROFILE_INFO.actorBio}
                    </p>

                    <div className="pt-2 flex flex-wrap items-center gap-3">
                      <button
                        type="button"
                        onClick={() =>
                          handleBookWithContext(
                            'TV / Film Casting Inquiry',
                            'Inquiring about casting availability for an upcoming screen production.'
                          )
                        }
                        className="px-5 py-3 rounded-xl bg-[#F2C478] hover:bg-[#E5B363] text-[#141413] text-xs sm:text-sm font-bold transition-all inline-flex items-center gap-2 cursor-pointer shadow-md"
                      >
                        <span>Casting & Production Inquiry</span>
                        <ArrowUpRight className="w-4 h-4 text-[#7A1C24]" />
                      </button>
                      <a
                        href={`https://wa.me/${PROFILE_INFO.whatsappNumber}?text=${encodeURIComponent(
                          'Hello Mbayagi Kevin, inquiring regarding TV/Film casting and screen collaboration.'
                        )}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-4 py-3 rounded-xl bg-white/10 hover:bg-white/20 text-white border border-white/20 text-xs sm:text-sm font-semibold transition-all inline-flex items-center gap-2"
                      >
                        <MessageCircle className="w-4 h-4 fill-current text-[#25D366]" />
                        <span>Direct Casting Rep</span>
                      </a>
                    </div>

                    {/* Academic & Screen Competencies Summary */}
                    <div className="pt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                        <span className="text-[10px] font-mono text-[#F2C478] font-bold uppercase tracking-wider block mb-1">
                          Academic Foundation
                        </span>
                        <p className="font-serif text-sm font-bold text-white">{PROFILE_INFO.education.institution}</p>
                        <p className="text-xs text-[#94A3B8] mt-0.5">{PROFILE_INFO.education.period} · {PROFILE_INFO.education.focus}</p>
                      </div>
                      <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                        <span className="text-[10px] font-mono text-[#6EE7B7] font-bold uppercase tracking-wider block mb-1">
                          Key Screen Niches
                        </span>
                        <p className="text-xs text-[#E2E8F0] font-medium leading-relaxed">
                          Drama Series Lead · Commercial Narrative · Character Transformations · High-Stakes Presence
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Right Column: High-Impact Cinematic Actor Portrait Frame */}
                  <div className="lg:col-span-5 reveal-right">
                    <div className="relative max-w-md mx-auto aspect-[4/5] rounded-3xl overflow-hidden border-2 border-white/20 bg-[#0A0E17] shadow-2xl group">
                      <ResilientImage
                        src="/assets/aistudio/WhatsApp_Image_2026-11-25_at_12.46.51_b46679da.jpeg"
                        alt="Mbayagi Kevin Screen & Television Actor"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                        style={{ objectPosition: 'center 10%' }}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-black/30 pointer-events-none" />

                      {/* Top Pill on Image */}
                      <div className="absolute top-4 left-4 right-4 flex items-center justify-between text-xs z-10">
                        <span className="px-3 py-1 rounded-full bg-black/75 backdrop-blur-md border border-white/15 text-[11px] font-mono font-bold text-[#F2C478] uppercase tracking-wider">
                          Showmax Series
                        </span>
                        <span className="px-2.5 py-1 rounded-full bg-emerald-500/20 backdrop-blur-md border border-emerald-500/30 text-[10px] font-mono font-bold text-[#6EE7B7]">
                          Screen Lead
                        </span>
                      </div>

                      {/* Bottom Glassmorphic Caption Card */}
                      <div className="absolute bottom-4 inset-x-4 p-4 rounded-2xl bg-black/70 backdrop-blur-md border border-white/15 text-white z-10">
                        <div className="flex items-center justify-between mb-1">
                          <h2 className="font-serif text-lg font-bold text-white">Mbayagi Kevin</h2>
                          <span className="text-[11px] font-mono text-[#F2C478]">Actor · Showmax</span>
                        </div>
                        <p className="text-xs text-[#CBD5E1] line-clamp-1">
                          Reckless · Single Kiasi · Salem · Kina · Anda Kava
                        </p>
                      </div>
                    </div>
                  </div>

                </div>
              </div>
            </section>

            {/* Filmography */}
            <section className="py-16 bg-[#FAF7F2]">
              <div className="max-w-7xl mx-auto px-4 sm:px-6">
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8 reveal-fade">
                  <div>
                    <h2 className="font-serif text-3xl font-bold text-[#141413]">
                      Filmography & Commercials
                    </h2>
                    <p className="text-xs text-[#6B655B] mt-1">Verified screen credits and national advertising campaigns.</p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    {[
                      { id: 'all' as const, label: `All (${SCREEN_CREDITS.length})` },
                      {
                        id: 'TV & Film' as const,
                        label: `TV & Film (${SCREEN_CREDITS.filter((c) => c.type === 'TV & Film').length})`,
                      },
                      {
                        id: 'Commercial' as const,
                        label: `Commercials (${SCREEN_CREDITS.filter((c) => c.type === 'Commercial').length})`,
                      },
                    ].map((btn) => (
                      <button
                        key={btn.id}
                        type="button"
                        onClick={() => setCreditFilter(btn.id)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                          creditFilter === btn.id
                            ? 'bg-[#0F172A] text-[#F2C478]'
                            : 'bg-[#EDE6D8] text-[#4A453D] hover:bg-[#E0D7C5]'
                        }`}
                      >
                        {btn.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Spotlight Card with Visual Screen Thumbnail */}
                <div className="mb-10 p-6 sm:p-8 rounded-2xl bg-[#0F172A] text-white flex flex-col md:flex-row items-center justify-between gap-6 border border-slate-700 reveal-fade shadow-sm">
                  <div className="flex flex-col sm:flex-row items-center gap-5 w-full">
                    <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-xl overflow-hidden shrink-0 border border-white/15 bg-black/40 relative">
                      <ResilientImage
                        src="/assets/aistudio/WhatsApp_Image_2026-11-25_at_12.46.51__3__66811a99.jpeg"
                        alt="Screen Performance Spotlight"
                        className="w-full h-full object-cover"
                        style={{ objectPosition: 'center 15%' }}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent pointer-events-none" />
                    </div>
                    <div>
                      <span className="text-[11px] font-mono text-[#F2C478] uppercase tracking-wider block mb-1">
                        SPOTLIGHT · {selectedCredit.type} · {selectedCredit.platformOrBrand}
                      </span>
                      <h3 className="font-serif text-2xl font-bold text-white mb-1.5">
                        {selectedCredit.title} — {selectedCredit.genreOrCampaign}
                      </h3>
                      <p className="text-xs sm:text-sm text-[#E2E8F0] max-w-2xl leading-relaxed">
                        {selectedCredit.highlight}
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      handleBookWithContext(
                        selectedCredit.type === 'Commercial'
                          ? 'Commercial & Brand Campaign'
                          : 'TV / Film Casting Inquiry',
                        `Casting inquiry referencing Kevin Mbayagi's role in "${selectedCredit.title}".`
                      )
                    }
                    className="self-stretch sm:self-center px-4 py-2.5 rounded-lg bg-[#F2C478] hover:bg-[#E5B363] text-[#141413] text-xs font-bold transition-all inline-flex items-center justify-center gap-1.5 whitespace-nowrap cursor-pointer shadow-xs"
                  >
                    <span>Casting Inquiry</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>

                {/* Credits Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                  {filteredCredits.map((credit, idx) => {
                    const isSelected = selectedCredit.title === credit.title;
                    const animClass =
                      idx % 3 === 0
                        ? 'reveal-left'
                        : idx % 3 === 1
                        ? 'reveal-up delay-150'
                        : 'reveal-right delay-300';
                    return (
                      <div
                        key={credit.title}
                        onClick={() => setSelectedCredit(credit)}
                        className={`p-5 rounded-2xl transition-all cursor-pointer flex flex-col justify-between border card-hover-lift ${animClass} ${
                          isSelected
                            ? 'bg-[#FFFDF9] border-2 border-[#7A1C24] shadow-sm'
                            : 'bg-white border-[#E8DEC8] hover:border-[#C4B9A5]'
                        }`}
                      >
                        <div>
                          <div className="flex items-center justify-between gap-2 text-xs mb-2">
                            <span className="font-mono font-bold text-[#7A1C24]">
                              {String(idx + 1).padStart(2, '0')} · {credit.type.toUpperCase()}
                            </span>
                            <span className="font-semibold text-[#9C6514]">{credit.platformOrBrand}</span>
                          </div>
                          <h3 className="font-serif text-xl font-bold text-[#141413] mb-1">
                            {credit.title}
                          </h3>
                          <p className="text-xs text-[#6B655B] mb-3">{credit.genreOrCampaign}</p>
                          <p className="text-xs text-[#45423D] leading-relaxed line-clamp-2">
                            {credit.highlight}
                          </p>
                        </div>
                        <div className="mt-4 pt-3 border-t border-[#ECE7D9] flex items-center justify-between text-xs font-bold text-[#7A1C24]">
                          <span>Spotlight</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* ACTOR SCREEN & EDITORIAL STILLS ROW */}
                <div className="mt-14 pt-12 border-t border-[#E8DEC8]">
                  <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
                    <div>
                      <span className="text-xs font-mono font-bold text-[#7A1C24] uppercase tracking-wider block mb-1">
                        Visual Stills & Screen Presence
                      </span>
                      <h3 className="font-serif text-2xl font-bold text-[#141413]">
                        Character Transformations & Red Carpet Moments
                      </h3>
                    </div>
                    <button
                      type="button"
                      onClick={() => navigateToPage('portfolio')}
                      className="text-xs font-bold text-[#7A1C24] hover:underline inline-flex items-center gap-1 self-start sm:self-auto cursor-pointer"
                    >
                      <span>View Full Visual Lookbook</span>
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                    <div
                      onClick={() => setLightboxItem(GALLERY_ITEMS[0])}
                      className="group relative rounded-2xl overflow-hidden aspect-[4/3] bg-black border border-[#E8DEC8] shadow-xs cursor-pointer card-hover-lift"
                    >
                      <ResilientImage
                        src="/assets/aistudio/WhatsApp_Image_2026-11-25_at_12.46.51_b46679da.jpeg"
                        alt="Mbayagi dramatic character screen still"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                        style={{ objectPosition: 'center 10%' }}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20" />
                      <div className="absolute top-3 right-3 p-1.5 rounded-full bg-black/60 text-white/90 backdrop-blur-md opacity-0 group-hover:opacity-100 transition-opacity">
                        <Maximize2 className="w-3.5 h-3.5 text-[#F2C478]" />
                      </div>
                      <div className="absolute bottom-3 inset-x-3 text-white">
                        <span className="text-[10px] font-mono text-[#F2C478] uppercase font-bold">Screen Character</span>
                        <p className="font-serif text-sm font-bold">Dramatic Dialogue Scene</p>
                      </div>
                    </div>

                    <div
                      onClick={() => setLightboxItem(GALLERY_ITEMS[7] || GALLERY_ITEMS[1])}
                      className="group relative rounded-2xl overflow-hidden aspect-[4/3] bg-black border border-[#E8DEC8] shadow-xs cursor-pointer card-hover-lift"
                    >
                      <ResilientImage
                        src="/assets/aistudio/WhatsApp_Image_2026-11-25_at_12.46.51__3__66811a99.jpeg"
                        alt="Mbayagi red carpet and premiere look"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                        style={{ objectPosition: 'center 15%' }}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20" />
                      <div className="absolute top-3 right-3 p-1.5 rounded-full bg-black/60 text-white/90 backdrop-blur-md opacity-0 group-hover:opacity-100 transition-opacity">
                        <Maximize2 className="w-3.5 h-3.5 text-[#F2C478]" />
                      </div>
                      <div className="absolute bottom-3 inset-x-3 text-white">
                        <span className="text-[10px] font-mono text-[#F2C478] uppercase font-bold">Editorial & Premiere</span>
                        <p className="font-serif text-sm font-bold">Charcoal Mandarin Collar</p>
                      </div>
                    </div>

                    <div
                      onClick={() => setLightboxItem(GALLERY_ITEMS[3] || GALLERY_ITEMS[0])}
                      className="group relative rounded-2xl overflow-hidden aspect-[4/3] bg-black border border-[#E8DEC8] shadow-xs cursor-pointer card-hover-lift"
                    >
                      <ResilientImage
                        src="/assets/aistudio/WhatsApp_Image_2026-11-25_at_12.46.52_0ff76826.jpeg"
                        alt="Mbayagi dynamic commercial lead"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                        style={{ objectPosition: 'center 20%' }}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20" />
                      <div className="absolute top-3 right-3 p-1.5 rounded-full bg-black/60 text-white/90 backdrop-blur-md opacity-0 group-hover:opacity-100 transition-opacity">
                        <Maximize2 className="w-3.5 h-3.5 text-[#F2C478]" />
                      </div>
                      <div className="absolute bottom-3 inset-x-3 text-white">
                        <span className="text-[10px] font-mono text-[#F2C478] uppercase font-bold">Brand Campaign Lead</span>
                        <p className="font-serif text-sm font-bold">National Commercial Energy</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          </div>
        )}

        {/* ===================================================================
            PAGE 4: PORTFOLIO & SARTORIAL LOOKBOOK
        =================================================================== */}
        {activePage === 'portfolio' && (
          <div>
            <section className="py-14 bg-[#1B4D3E] text-white border-b border-white/10">
              <div className="max-w-7xl mx-auto px-4 sm:px-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <h1 className="font-serif text-3xl sm:text-4xl font-bold text-white">
                      Live Stage Gallery
                    </h1>
                    <p className="text-xs sm:text-sm text-[#E2F2EC]/90 mt-1">
                      Bespoke stage presence across weddings, corporate summits, and concert arenas.
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setGalleryLayout('bento')}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                        galleryLayout === 'bento'
                          ? 'bg-[#141413] text-white'
                          : 'bg-white/20 text-white hover:bg-white/30'
                      }`}
                    >
                      Bento
                    </button>
                    <button
                      type="button"
                      onClick={() => setGalleryLayout('uniform')}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                        galleryLayout === 'uniform'
                          ? 'bg-[#141413] text-white'
                          : 'bg-white/20 text-white hover:bg-white/30'
                      }`}
                    >
                      Grid
                    </button>
                  </div>
                </div>
              </div>
            </section>

            {/* Gallery Grid */}
            <section className="py-14 bg-[#FAF7F2]">
              <div className="max-w-7xl mx-auto px-4 sm:px-6">
                {/* Category Filters */}
                <div className="flex flex-wrap items-center gap-2 mb-8 pb-6 border-b border-[#E8DEC8]">
                  {[
                    { id: 'all' as const, label: 'All Moments' },
                    { id: 'corporate' as const, label: 'Corporate & Summits' },
                    { id: 'weddings' as const, label: 'Weddings & Ceremonies' },
                    { id: 'stage' as const, label: 'Stage & Arena' },
                  ].map((btn) => (
                    <button
                      key={btn.id}
                      type="button"
                      onClick={() => setGalleryCategory(btn.id)}
                      className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                        galleryCategory === btn.id
                          ? 'bg-[#7A1C24] text-white shadow-2xs'
                          : 'bg-[#EDE6D8] text-[#4A453D] hover:bg-[#E0D7C5]'
                      }`}
                    >
                      {btn.label}
                    </button>
                  ))}
                </div>

                <div
                  className={
                    galleryLayout === 'bento'
                      ? 'grid grid-cols-1 md:grid-cols-3 gap-5 auto-rows-[320px]'
                      : 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5'
                  }
                >
                  {filteredGallery.map((item, idx) => {
                    const delayClass =
                      idx % 3 === 0 ? 'delay-75' : idx % 3 === 1 ? 'delay-150' : 'delay-200';
                    return (
                      <div
                        key={item.id}
                        onClick={() => setLightboxItem(item)}
                        className={`group relative rounded-2xl overflow-hidden bg-[#141211] border border-[#E8DEC8] shadow-xs cursor-pointer card-hover-lift reveal-fade ${delayClass} ${
                          galleryLayout === 'bento' ? item.bentoSpan : 'aspect-[4/5]'
                        }`}
                      >
                      <ResilientImage
                        src={item.src}
                        alt={item.title}
                        className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
                      <div className="absolute top-3 right-3 w-8 h-8 rounded-lg bg-black/60 text-white flex items-center justify-center opacity-80 group-hover:opacity-100 group-hover:bg-[#7A1C24] transition-all">
                        <Maximize2 className="w-4 h-4" />
                      </div>
                      <div className="absolute bottom-0 inset-x-0 p-4 text-white">
                        <span className="text-[10px] font-mono text-[#F2C478] block mb-1">
                          {item.categoryLabel}
                        </span>
                        <h3 className="font-serif text-base font-bold text-white leading-snug">
                          {item.title}
                        </h3>
                        <p className="text-[11px] text-white/80 mt-0.5 truncate">
                          {item.event} · {item.wardrobeNote}
                        </p>
                      </div>
                    </div>
                  );
                })}
                </div>
              </div>
            </section>
          </div>
        )}

        {/* ===================================================================
            PAGE 5: CLIENTS & CONTINENTAL VISION PAGE
        =================================================================== */}
        {activePage === 'clients' && (
          <div>
            <section className="py-14 bg-[#7A1C24] text-white">
              <div className="max-w-7xl mx-auto px-4 sm:px-6">
                <div className="max-w-2xl space-y-2 reveal-fade">
                  <h1 className="font-serif text-3xl sm:text-4xl font-bold text-white">
                    Trusted by Leading Institutions
                  </h1>
                  <p className="text-xs sm:text-sm text-[#F3E9E2]/90 leading-relaxed">
                    Representing premier corporate brands, banks, hospitals, and national organizations with integrity.
                  </p>
                </div>
              </div>
            </section>

            <section className="py-16 bg-[#FAF7F2]">
              <div className="max-w-7xl mx-auto px-4 sm:px-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
                  {TRUSTED_CLIENTS.map((client, idx) => {
                    const delayClass =
                      idx % 5 === 0
                        ? 'delay-75'
                        : idx % 5 === 1
                        ? 'delay-150'
                        : idx % 5 === 2
                        ? 'delay-200'
                        : idx % 5 === 3
                        ? 'delay-300'
                        : 'delay-400';
                    return (
                      <div
                        key={client.name}
                        className={`p-5 rounded-xl bg-white border border-[#E8DEC8] hover:border-[#7A1C24] transition-colors shadow-2xs flex flex-col justify-between card-hover-lift reveal-fade ${delayClass}`}
                      >
                        <span className="font-mono text-[10px] font-bold text-[#7A1C24] block mb-3">
                          PARTNER {String(idx + 1).padStart(2, '0')}
                        </span>
                        <div>
                          <h3 className="font-serif text-base font-bold text-[#141413] mb-0.5">
                            {client.name}
                          </h3>
                          <p className="text-xs text-[#6B655B]">{client.sector}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </section>

            {/* Strategic Roadmap */}
            <section className="py-16 bg-gradient-to-b from-[#F2ECE1] to-[#E5DCBE] border-t border-[#DED2BA]">
              <div className="max-w-7xl mx-auto px-4 sm:px-6">
                <div className="mb-10 reveal-fade">
                  <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#141413]">
                    Future Plans & Next-Stage Milestones
                  </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                  {FUTURE_PLANS.map((plan, idx) => {
                    const animClass =
                      idx % 3 === 0
                        ? 'reveal-left'
                        : idx % 3 === 1
                        ? 'reveal-up delay-150'
                        : 'reveal-right delay-300';
                    return (
                      <div
                        key={plan.index}
                        className={`p-6 rounded-2xl border shadow-2xs card-hover-lift ${animClass} ${
                          idx === 1
                            ? 'bg-[#1B4D3E] text-white border-[#1B4D3E]'
                            : idx === 6
                            ? 'bg-[#7A1C24] text-white border-[#7A1C24] md:col-span-2 lg:col-span-3'
                            : 'bg-white text-[#141413] border-[#E8DEC8]'
                        }`}
                      >
                        <span
                          className={`font-mono text-xs font-bold block mb-1.5 ${
                            idx === 1 || idx === 6 ? 'text-[#F2C478]' : 'text-[#7A1C24]'
                          }`}
                        >
                          ROADMAP {plan.index}
                        </span>
                        <h3 className="font-serif text-lg font-bold mb-1.5">{plan.title}</h3>
                        <p className={`text-xs leading-relaxed ${idx === 1 || idx === 6 ? 'text-white/85' : 'text-[#4A453E]'}`}>
                          {plan.detail}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>
            </section>
          </div>
        )}

        {/* ===================================================================
            PAGE 6: BOOKING & DIRECT INQUIRY PAGE
        =================================================================== */}
        {activePage === 'booking' && (
          <BookingSection
            prefilledCategory={bookingCategory}
            prefilledNote={bookingNote}
          />
        )}
      </main>

      {/* ===================================================================
          SIMPLE & CLEAN FOOTER
      =================================================================== */}
      <footer className="bg-[#0D1117] text-[#FAF7F2] border-t border-white/10 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-8 border-b border-white/10">
            <div>
              <p className="font-serif text-xl font-bold text-white text-center md:text-left">
                MBAYAGI KEVIN
              </p>
              <p className="text-xs text-[#F2C478] font-mono text-center md:text-left mt-0.5">
                {PROFILE_INFO.tagline}
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-6 text-xs font-semibold">
              {NAV_LINKS.map((link) => (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => navigateToPage(link.id)}
                  className={`transition-colors cursor-pointer ${
                    activePage === link.id ? 'text-[#F2C478]' : 'text-[#CBD5E1] hover:text-white'
                  }`}
                >
                  {link.label}
                </button>
              ))}
              <button
                type="button"
                onClick={() => navigateToPage('booking')}
                className="text-[#F2C478] font-bold hover:underline cursor-pointer"
              >
                Book Now
              </button>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#94A3B8]">
            <div className="flex items-center gap-3">
              <a href={`tel:${PROFILE_INFO.phoneRaw}`} className="hover:text-white transition-colors">
                {PROFILE_INFO.phoneDisplay}
              </a>
              <span>·</span>
              <a href={`mailto:${PROFILE_INFO.email}`} className="hover:text-white transition-colors">
                {PROFILE_INFO.email}
              </a>
            </div>
            <p>© {new Date().getFullYear()} Mbayagi Kevin. All rights reserved.</p>
          </div>
        </div>
      </footer>

      {/* ===================================================================
          FLOATING QUICK CONTACT
      =================================================================== */}
      <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end gap-2.5">
        {showScrollTop && (
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            aria-label="Scroll back to top"
            className="w-10 h-10 rounded-full bg-white border border-[#E8DEC8] text-[#141413] hover:bg-[#7A1C24] hover:text-white shadow-md flex items-center justify-center transition-all cursor-pointer"
          >
            <ArrowUp className="w-4 h-4" />
          </button>
        )}

        <a
          href={`https://wa.me/${PROFILE_INFO.whatsappNumber}?text=${encodeURIComponent(
            'Hello Mbayagi Kevin, I would like to inquire about booking your services.'
          )}`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp"
          className="flex items-center gap-2 px-3.5 py-2.5 rounded-full bg-[#25D366] hover:bg-[#1EBE5D] text-white font-bold text-xs shadow-lg hover:shadow-xl transition-all cursor-pointer hover:scale-105"
        >
          <MessageCircle className="w-4 h-4 fill-current" />
          <span>WhatsApp</span>
        </a>
      </div>

      {/* ===================================================================
          LIGHTBOX MODAL
      =================================================================== */}
      <LightboxModal
        item={lightboxItem}
        items={GALLERY_ITEMS}
        onClose={() => setLightboxItem(null)}
        onSelect={(item) => setLightboxItem(item)}
        onBookSimilar={handleBookSimilarFromGallery}
      />
    </div>
  );
}
