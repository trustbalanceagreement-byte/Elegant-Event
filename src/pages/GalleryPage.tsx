import {useMemo, useState} from 'react';
import {AnimatePresence, motion, useReducedMotion} from 'motion/react';
import {ArrowRight, Maximize2} from 'lucide-react';
import type {GalleryCategory, PageRoute} from '../types.ts';
import {GALLERY_CATEGORIES, GALLERY_ITEMS} from '../data/weddingData.ts';
import {LuxuryReveal, TextLineReveal} from '../components/MotionPrimitives.tsx';
import {ResilientImage} from '../components/ResilientImage.tsx';
import {GalleryLightbox} from '../components/GalleryLightbox.tsx';

interface GalleryPageProps {
  onNavigate: (route: PageRoute) => void;
}

export function GalleryPage({onNavigate}: GalleryPageProps) {
  const [selectedCategory, setSelectedCategory] = useState<GalleryCategory>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const prefersReduced = useReducedMotion();

  const filteredItems = useMemo(() => {
    if (selectedCategory === 'All') return GALLERY_ITEMS;
    return GALLERY_ITEMS.filter((item) => item.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <div className="bg-[#FBF9F5] min-h-screen">
      {/* Page Hero */}
      <section className="pt-32 pb-14 sm:pb-20 bg-[#120F0E] text-[#FBF9F5] border-b border-[#C6A25E]/25">
        <div className="max-w-7xl mx-auto px-6 sm:px-8">
          <LuxuryReveal>
            <p className="text-xs font-medium tracking-[0.24em] text-[#DFC48C] uppercase">
              Portfolio &amp; Visual Archive
            </p>
          </LuxuryReveal>
          <TextLineReveal>
            <h1 className="mt-4 font-serif text-4xl sm:text-6xl text-[#FBF9F5] leading-[1.08] max-w-4xl">
              Curated Wedding Decor, Stages &amp; Celebrations
            </h1>
          </TextLineReveal>
          <LuxuryReveal delay={0.12}>
            <p className="mt-5 text-base sm:text-lg text-[#FBF9F5]/80 max-w-2xl leading-relaxed">
              Explore our floral mandaps, crystal chandelier corridors, engagement arches, Haldi
              stages, and candlelit reception designs. Select any photograph to view full details.
            </p>
          </LuxuryReveal>
        </div>
      </section>

      {/* Interactive Category Filters */}
      <section className="py-8 bg-[#F4EFE6] border-b border-[#C6A25E]/25 sticky top-16 z-20 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-6 sm:px-8">
          <div
            role="tablist"
            aria-label="Gallery category filters"
            className="flex items-center gap-2 overflow-x-auto pb-1"
          >
            {GALLERY_CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    setLightboxIndex(null);
                    setSelectedCategory(category);
                  }}
                  className={`px-4 py-2 text-xs sm:text-sm font-medium rounded-md whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#4A1525] text-[#FBF9F5] shadow-sm'
                      : 'bg-[#FBF9F5] text-[#26211F] border border-[#C6A25E]/30 hover:border-[#4A1525] hover:text-[#4A1525]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Masonry Image Grid */}
      <section className="py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-6 sm:px-8">
          <motion.div
            layout={!prefersReduced}
            className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6"
          >
            <AnimatePresence mode="popLayout">
              {filteredItems.map((item, idx) => {
                const aspectClass =
                  item.aspect === 'tall'
                    ? 'aspect-[3/4]'
                    : item.aspect === 'wide'
                      ? 'aspect-[4/3]'
                      : 'aspect-square';

                return (
                  <motion.article
                    key={item.id}
                    layout={!prefersReduced}
                    initial={prefersReduced ? false : {opacity: 0, scale: 0.96}}
                    animate={{opacity: 1, scale: 1}}
                    exit={prefersReduced ? {opacity: 0} : {opacity: 0, scale: 0.96}}
                    transition={{duration: 0.35, ease: [0.16, 1, 0.3, 1]}}
                    className="break-inside-avoid"
                  >
                    <button
                      type="button"
                      onClick={() => setLightboxIndex(idx)}
                      className="group relative w-full rounded-xl overflow-hidden border border-[#C6A25E]/30 bg-[#120F0E] text-left cursor-pointer block shadow-[0_12px_30px_rgba(18,15,14,0.06)]"
                    >
                      <div className={`w-full ${aspectClass} overflow-hidden`}>
                        <ResilientImage
                          src={item.image}
                          alt={item.imageAlt}
                          title={item.title}
                          className={`w-full h-full object-cover ${
                            item.imagePosition || 'object-center'
                          } transition-transform duration-700 group-hover:scale-105`}
                        />
                      </div>

                      <div className="absolute inset-0 bg-gradient-to-t from-[#120F0E]/90 via-[#120F0E]/20 to-transparent opacity-85 group-hover:opacity-95 transition-opacity" />

                      <div className="absolute top-4 right-4 w-9 h-9 rounded-full bg-[#120F0E]/70 border border-[#DFC48C]/40 flex items-center justify-center text-[#DFC48C] opacity-0 group-hover:opacity-100 transition-opacity">
                        <Maximize2 className="w-4 h-4" />
                      </div>

                      <div className="absolute bottom-5 left-5 right-5 text-[#FBF9F5]">
                        <p className="text-xs text-[#DFC48C]">
                          {item.category} · {item.location}
                        </p>
                        <h2 className="mt-1 font-serif text-2xl leading-snug">
                          {item.title}
                        </h2>
                        <p className="mt-1 text-xs text-[#FBF9F5]/75 line-clamp-2">
                          {item.description}
                        </p>
                      </div>
                    </button>
                  </motion.article>
                );
              })}
            </AnimatePresence>
          </motion.div>

          {/* Gallery CTA */}
          <LuxuryReveal delay={0.1}>
            <div className="mt-16 pt-12 border-t border-[#C6A25E]/25 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
              <div>
                <h3 className="font-serif text-3xl text-[#141110]">
                  Inspired by a Stage or Floral Concept?
                </h3>
                <p className="mt-1 text-sm text-[#26211F]/80">
                  Share your celebration date and our designers will tailor a bespoke moodboard for
                  your venue.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('/contact')}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-md bg-[#4A1525] text-[#FBF9F5] text-sm font-medium hover:bg-[#2E0B16] transition-colors cursor-pointer shrink-0"
              >
                <span>Plan Your Decor</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </LuxuryReveal>
        </div>
      </section>

      <GalleryLightbox
        items={filteredItems}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={(nextIdx) => setLightboxIndex(nextIdx)}
      />
    </div>
  );
}
