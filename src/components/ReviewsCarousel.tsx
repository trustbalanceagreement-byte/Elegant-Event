import {useEffect, useState} from 'react';
import {AnimatePresence, motion, useReducedMotion} from 'motion/react';
import {ChevronLeft, ChevronRight, Quote, Star} from 'lucide-react';
import {BRAND_INFO, REVIEW_PLACEHOLDERS} from '../data/weddingData.ts';
import {LuxuryReveal} from './MotionPrimitives.tsx';

export function ReviewsCarousel() {
  const [startIndex, setStartIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const prefersReduced = useReducedMotion();

  const total = REVIEW_PLACEHOLDERS.length;

  useEffect(() => {
    if (paused || prefersReduced) return;
    const timer = window.setInterval(() => {
      setStartIndex((prev) => (prev + 1) % total);
    }, 2600);
    return () => window.clearInterval(timer);
  }, [paused, prefersReduced, total]);

  const handlePrev = () => {
    setStartIndex((prev) => (prev - 1 + total) % total);
  };

  const handleNext = () => {
    setStartIndex((prev) => (prev + 1) % total);
  };

  const visibleCards = [0, 1, 2].map(
    (offset) => REVIEW_PLACEHOLDERS[(startIndex + offset) % total],
  );

  return (
    <section
      aria-labelledby="client-reviews-heading"
      className="py-16 sm:py-24 bg-[#F4EFE6] border-t border-[#C6A25E]/25 relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        <LuxuryReveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-[#C6A25E]/25">
            <div className="max-w-2xl">
              <p className="text-xs font-medium tracking-[0.22em] text-[#9D7A38] uppercase">
                Client Reflections &amp; Reputation
              </p>
              <h2
                id="client-reviews-heading"
                className="mt-2.5 font-serif text-4xl sm:text-5xl text-[#141110] leading-[1.1]"
              >
                Trusted by Families Across Kalyani
              </h2>
            </div>

            {/* Prominent Google 5.0 / 5.0 Star Display */}
            <div className="bg-[#FBF9F5] border border-[#C6A25E]/35 rounded-xl px-5 py-3.5 shadow-[0_8px_24px_rgba(18,15,14,0.05)] shrink-0">
              <p className="text-xs font-medium text-[#26211F]/70">
                Google Review Rating · {BRAND_INFO.name}
              </p>
              <div className="mt-1 flex items-center gap-3">
                <span className="font-serif text-3xl font-semibold text-[#141110] tabular-nums">
                  5.0 / 5.0
                </span>
                <div
                  className="flex items-center gap-0.5 text-[#C6A25E]"
                  aria-label="5.0 out of 5.0 stars"
                >
                  {[0, 1, 2, 3, 4].map((starIdx) => (
                    <Star key={starIdx} className="w-4 h-4 fill-[#C6A25E] text-[#C6A25E]" />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </LuxuryReveal>

        {/* Compact Box-Type Shuffling Cards */}
        <div
          className="mt-10"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocusCapture={() => setPaused(true)}
          onBlurCapture={() => setPaused(false)}
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <AnimatePresence mode="popLayout" initial={false}>
              {visibleCards.map((item, slotIdx) => (
                <motion.article
                  key={item.id}
                  layout={!prefersReduced}
                  initial={prefersReduced ? {opacity: 1} : {opacity: 0, y: 14, scale: 0.97}}
                  animate={{opacity: 1, y: 0, scale: 1}}
                  exit={prefersReduced ? {opacity: 0} : {opacity: 0, y: -12, scale: 0.97}}
                  transition={{duration: 0.34, ease: [0.16, 1, 0.3, 1]}}
                  className={`bg-[#FBF9F5] border border-[#C6A25E]/30 rounded-xl p-5 sm:p-6 shadow-[0_10px_28px_rgba(18,15,14,0.04)] flex flex-col justify-between min-h-[210px] ${
                    slotIdx > 0 ? 'hidden md:flex' : 'flex'
                  }`}
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-1.5 text-[#9D7A38]">
                        <Quote className="w-4 h-4" strokeWidth={1.6} />
                        <span className="text-[11px] font-medium tracking-wide">
                          {item.label}
                        </span>
                      </div>
                      <div className="flex items-center gap-0.5 text-[#C6A25E]" aria-label="5 stars">
                        {[0, 1, 2, 3, 4].map((starIdx) => (
                          <Star
                            key={starIdx}
                            className="w-3.5 h-3.5 fill-[#C6A25E] text-[#C6A25E]"
                          />
                        ))}
                      </div>
                    </div>

                    <blockquote className="font-serif text-lg sm:text-xl leading-snug text-[#141110]">
                      “{item.quotePlaceholder}”
                    </blockquote>
                  </div>

                  <div className="pt-3.5 mt-4 border-t border-[#C6A25E]/20">
                    <p className="text-xs font-semibold text-[#141110]">
                      {item.authorPlaceholder}
                    </p>
                    <p className="text-[11px] text-[#26211F]/70 mt-0.5">
                      {item.eventPlaceholder}
                    </p>
                  </div>
                </motion.article>
              ))}
            </AnimatePresence>
          </div>

          {/* Fast Shuffle Controls */}
          <div className="mt-6 flex items-center justify-between gap-4">
            <div className="flex items-center gap-2" role="tablist" aria-label="Review cards">
              {REVIEW_PLACEHOLDERS.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={idx === startIndex}
                  aria-label={`Jump to review placeholder ${idx + 1}`}
                  onClick={() => setStartIndex(idx)}
                  className={`h-1.5 rounded-full transition-all cursor-pointer ${
                    idx === startIndex
                      ? 'w-7 bg-[#4A1525]'
                      : 'w-2 bg-[#C6A25E]/40 hover:bg-[#C6A25E]'
                  }`}
                />
              ))}
            </div>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous review"
                className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-[#C6A25E]/40 bg-[#FBF9F5] text-[#141110] hover:bg-[#4A1525] hover:text-[#FBF9F5] hover:border-[#4A1525] transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next review"
                className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-[#C6A25E]/40 bg-[#FBF9F5] text-[#141110] hover:bg-[#4A1525] hover:text-[#FBF9F5] hover:border-[#4A1525] transition-colors cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
