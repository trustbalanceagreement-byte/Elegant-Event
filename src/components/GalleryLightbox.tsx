import {useEffect} from 'react';
import {AnimatePresence, motion, useReducedMotion} from 'motion/react';
import {ChevronLeft, ChevronRight, MapPin, X} from 'lucide-react';
import type {GalleryItem} from '../types.ts';
import {ResilientImage} from './ResilientImage.tsx';

interface GalleryLightboxProps {
  items: GalleryItem[];
  activeIndex: number | null;
  onClose: () => void;
  onChangeIndex: (nextIndex: number) => void;
}

export function GalleryLightbox({
  items,
  activeIndex,
  onClose,
  onChangeIndex,
}: GalleryLightboxProps) {
  const prefersReduced = useReducedMotion();
  const isOpen = activeIndex !== null && items[activeIndex] !== undefined;
  const activeItem = isOpen ? items[activeIndex] : null;

  useEffect(() => {
    if (!isOpen || activeIndex === null) return;

    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowRight') {
        onChangeIndex((activeIndex + 1) % items.length);
      } else if (event.key === 'ArrowLeft') {
        onChangeIndex((activeIndex - 1 + items.length) % items.length);
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [isOpen, activeIndex, items.length, onClose, onChangeIndex]);

  return (
    <AnimatePresence>
      {isOpen && activeItem && activeIndex !== null && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          initial={prefersReduced ? {opacity: 1} : {opacity: 0}}
          animate={{opacity: 1}}
          exit={prefersReduced ? {opacity: 0} : {opacity: 0}}
          transition={{duration: 0.24}}
          onClick={onClose}
          className="fixed inset-0 z-50 bg-[#120F0E]/94 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
        >
          {/* Close button */}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close lightbox"
            className="absolute top-4 right-4 sm:top-6 sm:right-6 z-20 inline-flex items-center justify-center w-11 h-11 rounded-full bg-[#1C1715] border border-[#DFC48C]/40 text-[#FBF9F5] hover:bg-[#4A1525] hover:text-[#FBF9F5] hover:border-[#C6A25E] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Prev / Next arrows */}
          {items.length > 1 && (
            <>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onChangeIndex((activeIndex - 1 + items.length) % items.length);
                }}
                aria-label="Previous photograph"
                className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 z-20 inline-flex items-center justify-center w-11 h-11 rounded-full bg-[#1C1715]/85 border border-[#DFC48C]/35 text-[#FBF9F5] hover:bg-[#4A1525] hover:text-[#FBF9F5] hover:border-[#C6A25E] transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onChangeIndex((activeIndex + 1) % items.length);
                }}
                aria-label="Next photograph"
                className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 z-20 inline-flex items-center justify-center w-11 h-11 rounded-full bg-[#1C1715]/85 border border-[#DFC48C]/35 text-[#FBF9F5] hover:bg-[#4A1525] hover:text-[#FBF9F5] hover:border-[#C6A25E] transition-colors cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </>
          )}

          {/* Content frame */}
          <motion.div
            key={activeItem.id}
            initial={prefersReduced ? false : {opacity: 0, scale: 0.97}}
            animate={{opacity: 1, scale: 1}}
            exit={prefersReduced ? {opacity: 0} : {opacity: 0, scale: 0.97}}
            transition={{duration: 0.28, ease: [0.16, 1, 0.3, 1]}}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-5xl bg-[#1A1514] border border-[#C6A25E]/30 rounded-xl overflow-hidden shadow-2xl grid grid-cols-1 lg:grid-cols-12"
          >
            <div className="lg:col-span-8 bg-[#0D0B0A] max-h-[65vh] lg:max-h-[82vh] flex items-center justify-center overflow-hidden">
              <ResilientImage
                src={activeItem.image}
                alt={activeItem.imageAlt}
                title={activeItem.title}
                loading="eager"
                className={`w-full h-full max-h-[65vh] lg:max-h-[82vh] object-cover ${
                  activeItem.imagePosition || 'object-center'
                }`}
              />
            </div>

            <div className="lg:col-span-4 p-6 sm:p-8 flex flex-col justify-between text-[#FBF9F5]">
              <div className="space-y-4">
                <p className="text-xs tracking-widest text-[#DFC48C]">
                  {activeItem.category} ·{' '}
                  <span className="tabular-nums">
                    {activeIndex + 1} / {items.length}
                  </span>
                </p>
                <h3 className="font-serif text-3xl text-[#FBF9F5] leading-tight">
                  {activeItem.title}
                </h3>
                <p className="text-sm leading-relaxed text-[#FBF9F5]/80">
                  {activeItem.description}
                </p>
              </div>

              <div className="pt-6 mt-6 border-t border-[#C6A25E]/20 flex items-center gap-2 text-xs text-[#DFC48C]/85">
                <MapPin className="w-3.5 h-3.5 shrink-0" />
                <span>{activeItem.location}</span>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
