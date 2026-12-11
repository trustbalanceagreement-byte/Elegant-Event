import {useEffect, useState} from 'react';
import {AnimatePresence, motion, useReducedMotion} from 'motion/react';
import {ArrowUpRight, Clock, MapPin, Phone, X} from 'lucide-react';
import type {PageRoute} from '../types.ts';
import {BRAND_INFO} from '../data/weddingData.ts';
import {ResilientImage} from './ResilientImage.tsx';

interface HeaderProps {
  currentRoute: PageRoute;
  onNavigate: (route: PageRoute) => void;
  isHeroLightText: boolean;
}

const NAV_ITEMS: {label: string; route: PageRoute; index: string; previewImg: string}[] = [
  {
    label: 'Home',
    route: '/',
    index: '01',
    previewImg: '/assets/aistudio/1796987413592_0f25e1a7.jpg',
  },
  {
    label: 'About Us',
    route: '/about',
    index: '02',
    previewImg: '/assets/aistudio/1796987413555_3260a804.jpg',
  },
  {
    label: 'Services',
    route: '/services',
    index: '03',
    previewImg: '/assets/aistudio/1796987413562_7aec26c7.jpg',
  },
  {
    label: 'Gallery',
    route: '/gallery',
    index: '04',
    previewImg: '/assets/aistudio/1796987413598_fd008ae4.jpg',
  },
  {
    label: 'Contact',
    route: '/contact',
    index: '05',
    previewImg: '/assets/aistudio/1796987413580_18923fb6.jpg',
  },
];

export function Header({currentRoute, onNavigate, isHeroLightText}: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [hoveredRoute, setHoveredRoute] = useState<PageRoute>(currentRoute);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, {passive: true});
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setHoveredRoute(currentRoute);
  }, [currentRoute]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    };
    if (menuOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', onKeyDown);
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [menuOpen]);

  const handleLinkClick = (route: PageRoute) => {
    setMenuOpen(false);
    onNavigate(route);
  };

  const overDark = isHeroLightText && !scrolled;

  const activePreview =
    NAV_ITEMS.find((item) => item.route === hoveredRoute)?.previewImg || NAV_ITEMS[0].previewImg;

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-colors duration-300 ${
          scrolled
            ? 'bg-[#FBF9F5]/92 backdrop-blur-md border-b border-[#C6A25E]/25 shadow-[0_6px_28px_rgba(18,15,14,0.06)]'
            : overDark
              ? 'bg-gradient-to-b from-[#120F0E]/65 to-transparent'
              : 'bg-[#FBF9F5]/80 backdrop-blur-sm border-b border-[#C6A25E]/15'
        }`}
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single clean wordmark */}
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('/');
            }}
            className={`font-serif text-2xl sm:text-[1.7rem] font-semibold tracking-tight whitespace-nowrap shrink-0 transition-colors ${
              overDark ? 'text-[#FBF9F5] hover:text-[#DFC48C]' : 'text-[#141110] hover:text-[#4A1525]'
            }`}
          >
            Elegant Event
          </a>

          {/* Zone 2: Clean single-line nav links */}
          <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-7">
            {NAV_ITEMS.map((item) => {
              const active = currentRoute === item.route;
              return (
                <a
                  key={item.route}
                  href={item.route}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(item.route);
                  }}
                  className={`relative py-1 text-sm font-medium tracking-wide whitespace-nowrap shrink-0 transition-colors ${
                    overDark
                      ? active
                        ? 'text-[#DFC48C]'
                        : 'text-[#FBF9F5]/90 hover:text-[#DFC48C]'
                      : active
                        ? 'text-[#4A1525]'
                        : 'text-[#26211F] hover:text-[#9D7A38]'
                  }`}
                >
                  {item.label}
                  {active && (
                    <motion.span
                      layoutId="nav-underline"
                      className={`absolute left-0 right-0 -bottom-0.5 h-[1.5px] ${
                        overDark ? 'bg-[#DFC48C]' : 'bg-[#C6A25E]'
                      }`}
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Zone 3: Top-right action + Three-line Hamburger Menu Icon */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => handleLinkClick('/contact')}
              className={`hidden sm:inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium tracking-wide rounded-md whitespace-nowrap shrink-0 transition-all duration-200 cursor-pointer ${
                overDark
                  ? 'bg-[#DFC48C] text-[#120F0E] hover:bg-[#FBF9F5]'
                  : 'bg-[#4A1525] text-[#FBF9F5] hover:bg-[#2E0B16]'
              }`}
            >
              Plan Your Wedding
            </button>

            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={menuOpen}
              className={`inline-flex items-center justify-center w-11 h-11 rounded-md border transition-colors cursor-pointer shrink-0 ${
                overDark
                  ? 'border-[#DFC48C]/40 text-[#FBF9F5] hover:bg-[#FBF9F5]/10 hover:border-[#DFC48C]'
                  : 'border-[#C6A25E]/35 text-[#141110] hover:bg-[#4A1525] hover:text-[#FBF9F5] hover:border-[#4A1525]'
              }`}
            >
              {/* Three-line hamburger icon */}
              <span className="flex flex-col justify-between w-5 h-3.5" aria-hidden="true">
                <span className="block w-full h-[1.5px] bg-current rounded-full" />
                <span className="block w-full h-[1.5px] bg-current rounded-full" />
                <span className="block w-full h-[1.5px] bg-current rounded-full" />
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Animated Full-Screen / Panel Navigation */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Site Navigation Menu"
            initial={prefersReduced ? {opacity: 1} : {opacity: 0}}
            animate={{opacity: 1}}
            exit={prefersReduced ? {opacity: 0} : {opacity: 0}}
            transition={{duration: 0.3}}
            className="fixed inset-0 z-50 bg-[#120F0E]/85 backdrop-blur-md flex justify-end"
            onClick={() => setMenuOpen(false)}
          >
            <motion.div
              initial={prefersReduced ? {x: 0} : {x: '100%'}}
              animate={{x: 0}}
              exit={prefersReduced ? {x: 0} : {x: '100%'}}
              transition={{duration: 0.42, ease: [0.16, 1, 0.3, 1]}}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl h-full bg-gradient-to-br from-[#161110] via-[#1E1315] to-[#2E0B16] text-[#FBF9F5] border-l border-[#C6A25E]/25 flex flex-col justify-between overflow-y-auto"
            >
              {/* Top drawer bar */}
              <div className="flex items-center justify-between px-6 sm:px-10 h-20 border-b border-[#C6A25E]/20 shrink-0">
                <span className="font-serif text-2xl tracking-tight text-[#DFC48C]">
                  Elegant Event
                </span>
                <button
                  type="button"
                  onClick={() => setMenuOpen(false)}
                  aria-label="Close navigation menu"
                  className="inline-flex items-center justify-center w-11 h-11 rounded-md border border-[#DFC48C]/35 text-[#FBF9F5] hover:bg-[#DFC48C] hover:text-[#120F0E] transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Navigation links & preview */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-8 px-6 sm:px-10 py-8 sm:py-10 flex-1 items-center">
                <nav className="md:col-span-7 flex flex-col gap-3">
                  {NAV_ITEMS.map((item, idx) => {
                    const active = currentRoute === item.route;
                    return (
                      <motion.button
                        key={item.route}
                        type="button"
                        initial={prefersReduced ? false : {opacity: 0, x: 24}}
                        animate={{opacity: 1, x: 0}}
                        transition={{delay: 0.08 + idx * 0.055, duration: 0.45, ease: [0.16, 1, 0.3, 1]}}
                        onMouseEnter={() => setHoveredRoute(item.route)}
                        onFocus={() => setHoveredRoute(item.route)}
                        onClick={() => handleLinkClick(item.route)}
                        className={`group flex items-baseline justify-between py-3 px-2 border-b border-[#C6A25E]/15 text-left transition-colors cursor-pointer ${
                          active ? 'text-[#DFC48C]' : 'text-[#FBF9F5] hover:text-[#DFC48C]'
                        }`}
                      >
                        <span className="flex items-baseline gap-4">
                          <span className="text-xs font-medium tracking-widest text-[#C6A25E] tabular-nums">
                            {item.index}.
                          </span>
                          <span className="font-serif text-3xl sm:text-4xl tracking-tight">
                            {item.label}
                          </span>
                        </span>
                        <ArrowUpRight className="w-5 h-5 opacity-50 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                      </motion.button>
                    );
                  })}
                </nav>

                <div className="hidden md:block md:col-span-5">
                  <div className="relative aspect-[3/4] rounded-xl overflow-hidden border border-[#C6A25E]/30 shadow-2xl">
                    <ResilientImage
                      src={activePreview}
                      alt="Elegant Event luxury wedding styling preview"
                      title="Elegant Event"
                      className="w-full h-full object-cover object-[50%_25%] transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#120F0E]/85 via-transparent to-transparent" />
                    <div className="absolute bottom-5 left-5 right-5">
                      <p className="text-xs tracking-[0.2em] text-[#DFC48C]">
                        5.0 / 5.0 GOOGLE RATING
                      </p>
                      <p className="mt-1 font-serif text-xl text-[#FBF9F5]">
                        Kalyani’s Luxury Wedding Atelier
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Drawer footer info */}
              <div className="px-6 sm:px-10 py-6 border-t border-[#C6A25E]/20 bg-[#120F0E]/60 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-[#FBF9F5]/80">
                <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
                  <a
                    href={BRAND_INFO.phoneHref}
                    className="inline-flex items-center gap-2 text-[#DFC48C] hover:underline"
                  >
                    <Phone className="w-3.5 h-3.5" />
                    <span>{BRAND_INFO.phoneDisplay}</span>
                  </a>
                  <span className="inline-flex items-center gap-2">
                    <Clock className="w-3.5 h-3.5 text-[#C6A25E]" />
                    <span>{BRAND_INFO.hours}</span>
                  </span>
                </div>
                <div className="inline-flex items-start gap-2 text-[#FBF9F5]/70">
                  <MapPin className="w-3.5 h-3.5 text-[#C6A25E] shrink-0 mt-0.5" />
                  <span>{BRAND_INFO.shortAddress}</span>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
