import {useEffect, useState} from 'react';
import {AnimatePresence, motion, useReducedMotion} from 'motion/react';
import {ArrowUpRight, X} from 'lucide-react';
import type {PageRoute} from '../types.ts';

interface HeaderProps {
  currentRoute: PageRoute;
  onNavigate: (route: PageRoute) => void;
  isHeroLightText: boolean;
}

const NAV_ITEMS: {
  label: string;
  route: PageRoute;
  index: string;
}[] = [
  {label: 'Home', route: '/', index: '01'},
  {label: 'About Us', route: '/about', index: '02'},
  {label: 'Services', route: '/services', index: '03'},
  {label: 'Gallery', route: '/gallery', index: '04'},
  {label: 'Contact', route: '/contact', index: '05'},
];

export function Header({currentRoute, onNavigate, isHeroLightText}: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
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
                  ? 'bg-[#4A1525] text-[#FBF9F5] border border-[#C6A25E]/40 hover:bg-[#5E1C30]'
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

      {/* Compact Floating Atelier Navigation Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Site Navigation Menu"
            initial={prefersReduced ? {opacity: 1} : {opacity: 0}}
            animate={{opacity: 1}}
            exit={prefersReduced ? {opacity: 0} : {opacity: 0}}
            transition={{duration: 0.2}}
            className="fixed inset-0 z-50 bg-[#120F0E]/50 backdrop-blur-[2px] flex items-start justify-end p-4 sm:pt-5 sm:pr-8"
            onClick={() => setMenuOpen(false)}
          >
            <motion.div
              initial={prefersReduced ? {opacity: 1} : {opacity: 0, y: -10, scale: 0.97}}
              animate={{opacity: 1, y: 0, scale: 1}}
              exit={prefersReduced ? {opacity: 0} : {opacity: 0, y: -8, scale: 0.97}}
              transition={{duration: 0.24, ease: [0.16, 1, 0.3, 1]}}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-[330px] rounded-xl bg-[#FBF9F5] text-[#141110] border border-[#C6A25E]/40 shadow-[0_22px_56px_rgba(18,15,14,0.28)] overflow-hidden"
            >
              {/* Compact top bar */}
              <div className="flex items-center justify-between px-5 py-3.5 border-b border-[#C6A25E]/20">
                <span className="font-serif text-xl font-semibold tracking-tight text-[#141110]">
                  Elegant Event
                </span>
                <button
                  type="button"
                  onClick={() => setMenuOpen(false)}
                  aria-label="Close navigation menu"
                  className="inline-flex items-center justify-center w-10 h-10 rounded-md border border-[#C6A25E]/35 text-[#141110] hover:bg-[#4A1525] hover:text-[#FBF9F5] hover:border-[#4A1525] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4A1525] transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Compact navigation links & primary CTA */}
              <div className="p-3.5">
                <nav aria-label="Menu Navigation" className="flex flex-col gap-1">
                  {NAV_ITEMS.map((item) => {
                    const active = currentRoute === item.route;
                    return (
                      <button
                        key={item.route}
                        type="button"
                        aria-current={active ? 'page' : undefined}
                        onClick={() => handleLinkClick(item.route)}
                        className={`group flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-lg text-left transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4A1525] cursor-pointer ${
                          active
                            ? 'bg-[#EFE7D8]/90 text-[#4A1525]'
                            : 'text-[#141110] hover:bg-[#F3ECE0] hover:text-[#4A1525]'
                        }`}
                      >
                        <span className="flex items-baseline gap-3 min-w-0">
                          <span className="text-[11px] font-semibold tracking-[0.14em] text-[#7D5E24] tabular-nums shrink-0">
                            {item.index}
                          </span>
                          <span
                            className={`font-serif text-xl leading-snug tracking-tight ${
                              active ? 'italic font-semibold' : 'font-medium group-hover:italic'
                            }`}
                          >
                            {item.label}
                          </span>
                        </span>
                        <ArrowUpRight
                          className={`w-4 h-4 shrink-0 transition-transform duration-150 ${
                            active
                              ? 'text-[#4A1525]'
                              : 'text-[#7D5E24]/70 group-hover:text-[#4A1525] group-hover:translate-x-0.5 group-hover:-translate-y-0.5'
                          }`}
                        />
                      </button>
                    );
                  })}
                </nav>

                <div className="mt-3 pt-3 border-t border-[#C6A25E]/20">
                  <button
                    type="button"
                    onClick={() => handleLinkClick('/contact')}
                    className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-md bg-[#4A1525] text-[#FBF9F5] hover:bg-[#2E0B16] text-xs font-medium tracking-wide transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4A1525] cursor-pointer whitespace-nowrap"
                  >
                    <span>Plan Your Wedding</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
