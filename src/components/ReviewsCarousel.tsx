import {useState} from 'react';
import {AnimatePresence, motion, useReducedMotion} from 'motion/react';
import {ChevronLeft, ChevronRight, Quote, Star} from 'lucide-react';
import {BRAND_INFO, REVIEW_PLACEHOLDERS} from '../data/weddingData.ts';
import {LuxuryReveal} from './MotionPrimitives.tsx';

export function ReviewsCarousel() {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const prefersReduced = useReducedMotion();

  const handlePrev = () => {
    setDirection(-1);
    setIndex((prev) => (prev - 1 + REVIEW_PLACEHOLDERS.length) % REVIEW_PLACEHOLDERS.length);
  };

  const handleNext = () => {
    setDirection(1);
    setIndex((prev) => (prev + 1) % REVIEW_PLACEHOLDERS.length);
  };

  const current = REVIEW_PLACEHOLDERS[index];

  return (
    <section
      aria-labelledby="client-reviews-heading"
      className="py-20 sm:py-28 bg-[#F4EFE6] border-t border-[#C6A25E]/25 relative overflow-hidden"
    >
      <div className="max-w-6xl mx-auto px-6 sm:px-8">
        <LuxuryReveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-12 border-b border-[#C6A25E]/25">
            <div className="max-w-2xl">
              <p className="text-xs font-medium tracking-[0.22em] text-[#9D7A38] uppercase">
                Client Reflections &amp; Reputation
              </p>
              <h2
                id="client-reviews-heading"
                className="mt-3 font-serif text-4xl sm:text-5xl text-[#141110] leading-[1.1]"
              >
                Trusted by Families Across Kalyani
              </h2>
            </div>

            {/* Prominent Google 5.0 / 5.0 Star Display */}
            <div className="bg-[#FBF9F5] border border-[#C6A25E]/35 rounded-xl px-6 py-4 shadow-[0_10px_30px_rgba(18,15,14,0.05)] shrink-0">
              <p className="text-xs font-medium text-[#26211F]/70">
                Google Review Rating · {BRAND_INFO.name}
              </p>
              <div className="mt-1.5 flex items-center gap-3">
                <span className="font-serif text-3xl sm:text-4xl font-semibold text-[#141110] tabular-nums">
                  5.0 / 5.0
                </span>
                <div className="flex items-center gap-0.5 text-[#C6A25E]" aria-label="5.0 out of 5.0 stars">
                  {[0, 1, 2, 3, 4].map((starIdx) => (
                    <Star key={starIdx} className="w-5 h-5 fill-[#C6A25E] text-[#C6A25E]" />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </LuxuryReveal>

        {/* Carousel Area */}
        <div className="mt-12">
          <div className="relative bg-[#FBF9F5] border border-[#C6A25E]/30 rounded-2xl p-7 sm:p-12 shadow-[0_14px_40px_rgba(18,15,14,0.05)] min-h-[290px] flex flex-col justify-between">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={current.id}
                custom={direction}
                initial={
                  prefersReduced
                    ? {opacity: 1}
                    : {opacity: 0, x: direction > 0 ? 32 : -32}
                }
                animate={{opacity: 1, x: 0}}
                exit={
                  prefersReduced
                    ? {opacity: 0}
                    : {opacity: 0, x: direction > 0 ? -32 : 32}
                }
                transition={{duration: 0.36, ease: [0.16, 1, 0.3, 1]}}
                className="space-y-6"
              >
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center gap-2 text-[#9D7A38]">
                    <Quote className="w-6 h-6" strokeWidth={1.5} />
                    <span className="text-xs font-medium tracking-wide">
                      {current.label}
                    </span>
                  </div>
                  <div className="flex items-center gap-1 text-[#C6A25E]" aria-label="5 stars">
                    {[0, 1, 2, 3, 4].map((starIdx) => (
                      <Star key={starIdx} className="w-4 h-4 fill-[#C6A25E] text-[#C6A25E]" />
                    ))}
                  </div>
                </div>

                <blockquote className="font-serif text-2xl sm:text-3xl leading-snug text-[#141110]">
                  “{current.quotePlaceholder}”
                </blockquote>

                <div className="pt-4 border-t border-[#C6A25E]/20 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-sm">
                  <div>
                    <p className="font-semibold text-[#141110]">
                      {current.authorPlaceholder}
                    </p>
                    <p className="text-xs text-[#26211F]/70 mt-0.5">
                      {current.eventPlaceholder}
                    </p>
                  </div>
                  <p className="text-xs text-[#9D7A38]">
                    Editable Placeholder · Replace with verified Google review copy
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Controls */}
          <div className="mt-6 flex items-center justify-between">
            <div className="flex items-center gap-2" role="tablist" aria-label="Review slides">
              {REVIEW_PLACEHOLDERS.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={idx === index}
                  aria-label={`Show review placeholder ${idx + 1}`}
                  onClick={() => {
                    setDirection(idx > index ? 1 : -1);
                    setIndex(idx);
                  }}
                  className={`h-2 rounded-full transition-all cursor-pointer ${
                    idx === index
                      ? 'w-8 bg-[#4A1525]'
                      : 'w-2.5 bg-[#C6A25E]/40 hover:bg-[#C6A25E]'
                  }`}
                />
              ))}
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous review"
                className="inline-flex items-center justify-center w-11 h-11 rounded-full border border-[#C6A25E]/40 bg-[#FBF9F5] text-[#141110] hover:bg-[#4A1525] hover:text-[#FBF9F5] hover:border-[#4A1525] transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next review"
                className="inline-flex items-center justify-center w-11 h-11 rounded-full border border-[#C6A25E]/40 bg-[#FBF9F5] text-[#141110] hover:bg-[#4A1525] hover:text-[#FBF9F5] hover:border-[#4A1525] transition-colors cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
