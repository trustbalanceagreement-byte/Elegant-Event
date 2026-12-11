import {useEffect, useState} from 'react';
import {AnimatePresence, motion, useReducedMotion} from 'motion/react';
import {
  ArrowRight,
  Compass,
  Crown,
  Flower2,
  Gem,
  HeartHandshake,
  Phone,
  Sparkles,
} from 'lucide-react';
import type {PageRoute} from '../types.ts';
import {
  BRAND_INFO,
  GALLERY_ITEMS,
  HERO_SLIDES,
  SERVICES_LIST,
} from '../data/weddingData.ts';
import {
  LuxuryReveal,
  ParallaxFrame,
  TextLineReveal,
  TiltCard3D,
} from '../components/MotionPrimitives.tsx';
import {ResilientImage} from '../components/ResilientImage.tsx';
import {ReviewsCarousel} from '../components/ReviewsCarousel.tsx';
import {GalleryLightbox} from '../components/GalleryLightbox.tsx';

interface HomePageProps {
  onNavigate: (route: PageRoute, preselectedService?: string) => void;
}

const SERVICE_ICONS = [Crown, Flower2, Compass, Gem, Sparkles, HeartHandshake];

const WHY_CHOOSE_PILLARS = [
  {
    number: '01',
    title: 'Creativity',
    description:
      'Original mandap architecture, custom chandelier walkways, and layered floral compositions designed fresh for every couple.',
  },
  {
    number: '02',
    title: 'Personalization',
    description:
      'Every ceremony palette, seating motif, and guest touchpoint is tailored to reflect your family traditions and personal story.',
  },
  {
    number: '03',
    title: 'Attention to Detail',
    description:
      'From ambient lighting calibration at dusk to pristine linen draping and stage sightlines, nothing is left to chance.',
  },
  {
    number: '04',
    title: 'Professional Event Management',
    description:
      'Backed by 24-hour availability in Kalyani, our coordinators synchronize vendors, timelines, and hospitality with quiet poise.',
  },
];

export function HomePage({onNavigate}: HomePageProps) {
  const [heroIndex, setHeroIndex] = useState(0);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    const timer = window.setInterval(() => {
      setHeroIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5500);
    return () => window.clearInterval(timer);
  }, []);

  const previewServices = SERVICES_LIST.slice(0, 6);
  const previewGallery = GALLERY_ITEMS.slice(0, 5);
  const currentHero = HERO_SLIDES[heroIndex];

  return (
    <div>
      {/* A. HERO SECTION */}
      <section className="relative min-h-[88vh] sm:min-h-screen flex items-end pb-10 sm:pb-24 pt-28 overflow-hidden bg-[#120F0E] text-[#FBF9F5]">
        {/* Cinematic background image transitions */}
        <AnimatePresence mode="sync">
          <motion.div
            key={currentHero.src}
            initial={prefersReduced ? {opacity: 1} : {opacity: 0, scale: 1.06}}
            animate={prefersReduced ? {opacity: 1} : {opacity: 1, scale: 1}}
            exit={prefersReduced ? {opacity: 0} : {opacity: 0}}
            transition={{duration: 1.35, ease: [0.16, 1, 0.3, 1]}}
            className="absolute inset-0"
          >
            <ResilientImage
              src={currentHero.src}
              alt={currentHero.alt}
              title="Elegant Event"
              loading="eager"
              className={`w-full h-full object-cover ${currentHero.imageClass || 'object-[50%_30%]'}`}
            />
          </motion.div>
        </AnimatePresence>

        {/* Measured cinematic contrast scrim */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#120F0E] via-[#120F0E]/55 to-[#120F0E]/60"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#120F0E]/80 via-[#120F0E]/30 to-transparent"
        />

        <div className="relative z-10 w-full max-w-7xl mx-auto px-6 sm:px-8">
          <div className="max-w-3xl">
            <h1 className="font-serif text-[2.2rem] sm:text-6xl lg:text-[4.25rem] font-medium leading-[1.08] sm:leading-[1.06] tracking-tight text-[#FBF9F5]">
              Creating Timeless Weddings, Crafting Unforgettable Memories.
            </h1>

            <motion.p
              initial={prefersReduced ? false : {opacity: 0, y: 14}}
              animate={{opacity: 1, y: 0}}
              transition={{duration: 0.6, delay: 0.2}}
              className="sm:hidden mt-3.5 text-sm leading-relaxed text-[#FBF9F5]/85 max-w-[30ch] line-clamp-3"
            >
              Bespoke wedding planning, floral mandaps &amp; receptions crafted in Kalyani, West Bengal.
            </motion.p>

            <motion.p
              initial={prefersReduced ? false : {opacity: 0, y: 16}}
              animate={{opacity: 1, y: 0}}
              transition={{duration: 0.65, delay: 0.25}}
              className="hidden sm:block mt-6 text-base sm:text-lg leading-relaxed text-[#FBF9F5]/85 max-w-2xl"
            >
              Bespoke mandaps, chandelier-lit receptions, and serene end-to-end orchestration near
              Kalyani Simanta—crafted with artistry for families across West Bengal.
            </motion.p>

            <motion.div
              initial={prefersReduced ? false : {opacity: 0, y: 18}}
              animate={{opacity: 1, y: 0}}
              transition={{duration: 0.65, delay: 0.38}}
              className="mt-6 sm:mt-8 flex flex-wrap items-center gap-4"
            >
              <button
                type="button"
                onClick={() => onNavigate('/contact')}
                className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-md bg-[#4A1525] text-[#FBF9F5] border border-[#C6A25E]/40 font-medium text-sm tracking-wide hover:bg-[#5E1C30] transition-colors cursor-pointer"
              >
                <span>Plan Your Wedding</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => onNavigate('/gallery')}
                className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-md border border-[#FBF9F5]/45 text-[#FBF9F5] font-medium text-sm tracking-wide hover:border-[#DFC48C] hover:text-[#DFC48C] transition-colors cursor-pointer"
              >
                <span>Explore Our Work</span>
              </button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Editorial Marquee Strip */}
      <div className="bg-[#4A1525] text-[#DFC48C] border-y border-[#C6A25E]/30 py-3 overflow-hidden">
        <div className="flex whitespace-nowrap animate-marquee text-xs tracking-[0.25em] uppercase">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex items-center gap-8 pr-8">
              <span>Complete Wedding Planning</span>
              <span aria-hidden="true">·</span>
              <span>Architectural Floral Mandaps</span>
              <span aria-hidden="true">·</span>
              <span>Reception Stage Couture</span>
              <span aria-hidden="true">·</span>
              <span>Haldi &amp; Mehendi Styling</span>
              <span aria-hidden="true">·</span>
              <span>Kalyani &amp; West Bengal</span>
              <span aria-hidden="true">·</span>
              <span>5.0 ★ Google Rated</span>
              <span aria-hidden="true">·</span>
            </div>
          ))}
        </div>
      </div>

      {/* B. ABOUT US PREVIEW */}
      <section className="py-20 sm:py-28 bg-[#FBF9F5]">
        <div className="max-w-7xl mx-auto px-6 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-between space-y-8">
              <div className="space-y-6">
                <LuxuryReveal>
                  <p className="text-xs font-medium tracking-[0.22em] text-[#9D7A38] uppercase">
                    About Elegant Event
                  </p>
                </LuxuryReveal>
                <TextLineReveal>
                  <h2 className="font-serif text-4xl sm:text-5xl text-[#141110] leading-[1.1]">
                    Where Heritage Rituals Meet International Luxury Design
                  </h2>
                </TextLineReveal>
                <LuxuryReveal delay={0.12}>
                  <p className="text-base leading-relaxed text-[#26211F]/85">
                    Based near Kalyani Simanta Station Road in Block B, Kalyani, Elegant Event is a
                    full-service wedding planning and event design studio dedicated to composed,
                    visually breathtaking celebrations.
                  </p>
                  <p className="mt-4 text-base leading-relaxed text-[#26211F]/85">
                    Whether curating an intimate rose-draped engagement or orchestrating a multi-day
                    Bengali or destination wedding, we unite floral architecture, crystal lighting,
                    and calm 24-hour coordination so your family simply lives every moment.
                  </p>
                </LuxuryReveal>
              </div>

              <LuxuryReveal delay={0.18}>
                <div className="pt-6 border-t border-[#C6A25E]/30 flex flex-wrap items-center justify-between gap-6">
                  <div>
                    <p className="font-serif text-2xl text-[#4A1525]">Open 24 Hours</p>
                    <p className="text-xs text-[#26211F]/70 mt-0.5">
                      Round-the-clock planning support in Kalyani
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onNavigate('/about')}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-md border border-[#4A1525] text-[#4A1525] text-sm font-medium hover:bg-[#4A1525] hover:text-[#FBF9F5] transition-colors cursor-pointer"
                  >
                    <span>Discover Our Story</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </LuxuryReveal>
            </div>

            <div className="lg:col-span-6">
              <ParallaxFrame
                distance={26}
                className="relative h-full min-h-[420px] sm:min-h-[520px] rounded-2xl border border-[#C6A25E]/30 shadow-[0_20px_50px_rgba(18,15,14,0.08)]"
              >
                <ResilientImage
                  src="/assets/aistudio/1796987413555_3260a804.jpg"
                  alt="Ivory silk drapery and white orchid wedding entrance archway styled by Elegant Event"
                  title="Elegant Event Signature Entrance"
                  className="w-full h-full object-cover object-[50%_24%] scale-[1.06]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#120F0E]/65 via-transparent to-transparent pointer-events-none" />
                <div className="absolute bottom-6 left-6 right-6 text-[#FBF9F5]">
                  <p className="text-xs tracking-[0.2em] text-[#DFC48C] uppercase">
                    Signature Floral Architecture
                  </p>
                  <p className="mt-1 font-serif text-2xl">
                    Ivory Drapery, Crystal Chandeliers &amp; Fresh Orchids
                  </p>
                </div>
              </ParallaxFrame>
            </div>
          </div>
        </div>
      </section>

      {/* C. OUR SERVICES PREVIEW */}
      <section className="py-20 sm:py-28 bg-[#F4EFE6] border-y border-[#C6A25E]/25">
        <div className="max-w-7xl mx-auto px-6 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div className="max-w-2xl">
              <LuxuryReveal>
                <p className="text-xs font-medium tracking-[0.22em] text-[#9D7A38] uppercase">
                  Curated Capabilities
                </p>
              </LuxuryReveal>
              <TextLineReveal>
                <h2 className="mt-3 font-serif text-4xl sm:text-5xl text-[#141110] leading-[1.1]">
                  Bespoke Planning &amp; Floral Design Services
                </h2>
              </TextLineReveal>
            </div>
            <LuxuryReveal delay={0.1}>
              <button
                type="button"
                onClick={() => onNavigate('/services')}
                className="inline-flex items-center gap-2 text-sm font-medium text-[#4A1525] hover:text-[#9D7A38] transition-colors cursor-pointer"
              >
                <span>View All 8 Services</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </LuxuryReveal>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {previewServices.map((service, idx) => {
              const Icon = SERVICE_ICONS[idx % SERVICE_ICONS.length];
              return (
                <LuxuryReveal key={service.id} delay={idx * 0.06}>
                  <TiltCard3D className="h-full">
                    <article className="group h-full bg-[#FBF9F5] border border-[#C6A25E]/25 rounded-xl overflow-hidden flex flex-col justify-between transition-shadow duration-300 hover:shadow-[0_18px_42px_rgba(18,15,14,0.08)]">
                      <div>
                        <div className="relative aspect-[4/3] overflow-hidden bg-[#1A1514]">
                          <ResilientImage
                            src={service.image}
                            alt={service.imageAlt}
                            title={service.title}
                            className={`w-full h-full object-cover ${
                              service.imagePosition || 'object-center'
                            } transition-transform duration-700 group-hover:scale-105`}
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-[#120F0E]/60 via-transparent to-transparent" />
                          <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-[#FBF9F5]">
                            <span className="text-xs tracking-[0.18em] text-[#DFC48C] tabular-nums">
                              {service.number}.
                            </span>
                            <Icon className="w-4 h-4 text-[#DFC48C]" strokeWidth={1.6} />
                          </div>
                        </div>

                        <div className="p-6 space-y-2.5">
                          <p className="text-xs font-medium text-[#9D7A38]">
                            {service.subtitle}
                          </p>
                          <h3 className="font-serif text-2xl text-[#141110]">
                            {service.title}
                          </h3>
                          <p className="text-sm leading-relaxed text-[#26211F]/80 line-clamp-3">
                            {service.description}
                          </p>
                        </div>
                      </div>

                      <div className="px-6 pb-6 pt-3 border-t border-[#C6A25E]/15 flex items-center justify-between">
                        <button
                          type="button"
                          onClick={() => onNavigate('/contact', service.title)}
                          className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wide text-[#4A1525] hover:text-[#9D7A38] transition-colors cursor-pointer"
                        >
                          <span>Enquire for {service.title}</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </article>
                  </TiltCard3D>
                </LuxuryReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* D. WEDDING GALLERY PREVIEW */}
      <section className="py-20 sm:py-28 bg-[#FBF9F5]">
        <div className="max-w-7xl mx-auto px-6 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <LuxuryReveal>
                <p className="text-xs font-medium tracking-[0.22em] text-[#9D7A38] uppercase">
                  Curated Portfolio
                </p>
              </LuxuryReveal>
              <TextLineReveal>
                <h2 className="mt-3 font-serif text-4xl sm:text-5xl text-[#141110] leading-[1.1]">
                  Stages, Mandaps &amp; Candlelit Entrances
                </h2>
              </TextLineReveal>
            </div>
            <LuxuryReveal delay={0.1}>
              <button
                type="button"
                onClick={() => onNavigate('/gallery')}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md border border-[#C6A25E]/50 text-[#141110] text-sm font-medium hover:bg-[#141110] hover:text-[#FBF9F5] transition-colors cursor-pointer"
              >
                <span>Open Full Gallery</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </LuxuryReveal>
          </div>

          {/* Asymmetric Bento Gallery Grid */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
            {previewGallery.map((item, idx) => {
              const spanClass =
                idx === 0
                  ? 'md:col-span-7 md:row-span-2 min-h-[380px] md:min-h-[540px]'
                  : idx === 1
                    ? 'md:col-span-5 min-h-[260px]'
                    : idx === 2
                      ? 'md:col-span-5 min-h-[260px]'
                      : idx === 3
                        ? 'md:col-span-6 min-h-[280px]'
                        : 'md:col-span-6 min-h-[280px]';

              return (
                <LuxuryReveal key={item.id} delay={idx * 0.06} className={spanClass}>
                  <button
                    type="button"
                    onClick={() => setLightboxIndex(idx)}
                    className="group relative w-full h-full rounded-xl overflow-hidden border border-[#C6A25E]/25 bg-[#120F0E] text-left cursor-pointer block"
                  >
                    <ResilientImage
                      src={item.image}
                      alt={item.imageAlt}
                      title={item.title}
                      className={`w-full h-full object-cover ${
                        item.imagePosition || 'object-center'
                      } transition-transform duration-700 group-hover:scale-105`}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#120F0E]/85 via-[#120F0E]/20 to-transparent opacity-85 group-hover:opacity-95 transition-opacity" />
                    <div className="absolute bottom-5 left-5 right-5 text-[#FBF9F5]">
                      <p className="text-xs text-[#DFC48C]">
                        {item.category} · {item.location}
                      </p>
                      <h3 className="mt-1 font-serif text-2xl">{item.title}</h3>
                    </div>
                  </button>
                </LuxuryReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* E. WHY CHOOSE ELEGANT EVENT */}
      <section className="py-20 sm:py-28 bg-gradient-to-br from-[#120F0E] via-[#230E15] to-[#4A1525] text-[#FBF9F5]">
        <div className="max-w-7xl mx-auto px-6 sm:px-8">
          <div className="max-w-2xl mb-14">
            <LuxuryReveal>
              <p className="text-xs font-medium tracking-[0.22em] text-[#DFC48C] uppercase">
                The Elegant Event Standard
              </p>
            </LuxuryReveal>
            <TextLineReveal>
              <h2 className="mt-3 font-serif text-4xl sm:text-5xl text-[#FBF9F5] leading-[1.1]">
                Why Discerning Families Choose Us
              </h2>
            </TextLineReveal>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {WHY_CHOOSE_PILLARS.map((pillar, idx) => (
              <LuxuryReveal key={pillar.number} delay={idx * 0.08}>
                <div className="h-full p-7 rounded-xl bg-[#FBF9F5]/[0.04] border border-[#DFC48C]/20 flex flex-col justify-between">
                  <div>
                    <span className="text-xs font-medium tracking-[0.2em] text-[#DFC48C] tabular-nums">
                      {pillar.number}.
                    </span>
                    <h3 className="mt-4 font-serif text-2xl text-[#FBF9F5]">
                      {pillar.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#FBF9F5]/80">
                      {pillar.description}
                    </p>
                  </div>
                  <div className="mt-6 w-10 h-[1px] bg-[#DFC48C]/45" />
                </div>
              </LuxuryReveal>
            ))}
          </div>
        </div>
      </section>

      {/* F. CLIENT REVIEWS (Immediately before Final CTA & Footer) */}
      <ReviewsCarousel />

      {/* G. FINAL CTA */}
      <section className="relative py-24 sm:py-32 bg-[#120F0E] text-[#FBF9F5] overflow-hidden">
        <div className="absolute inset-0 opacity-30">
          <ResilientImage
            src="/assets/aistudio/1796987413586_4e4709b5.jpg"
            alt="Starlit wedding floral tunnel illuminated by warm fairy lights"
            title="Elegant Event Consultation"
            className="w-full h-full object-cover"
          />
        </div>
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#120F0E] via-[#120F0E]/80 to-[#2E0B16]/75"
        />

        <div className="relative z-10 max-w-4xl mx-auto px-6 sm:px-8 text-center">
          <LuxuryReveal>
            <p className="text-xs font-medium tracking-[0.24em] text-[#DFC48C] uppercase">
              Begin Your Celebration
            </p>
          </LuxuryReveal>
          <TextLineReveal>
            <h2 className="mt-4 font-serif text-4xl sm:text-6xl text-[#FBF9F5] leading-[1.08]">
              Let&apos;s Make Your Dream Wedding Come True.
            </h2>
          </TextLineReveal>
          <LuxuryReveal delay={0.12}>
            <p className="mt-5 text-base sm:text-lg text-[#FBF9F5]/80 max-w-2xl mx-auto">
              Visit our studio near Kalyani Simanta Station Rd or speak with our planning team
              anytime—we are open 24 hours to craft your celebration.
            </p>
          </LuxuryReveal>
          <LuxuryReveal delay={0.2}>
            <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
              <button
                type="button"
                onClick={() => onNavigate('/contact')}
                className="inline-flex items-center gap-2.5 px-8 py-4 rounded-md bg-[#4A1525] text-[#FBF9F5] border border-[#C6A25E]/40 font-semibold text-sm tracking-wide hover:bg-[#5E1C30] transition-colors cursor-pointer"
              >
                <span>Contact Us</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <a
                href={BRAND_INFO.phoneHref}
                className="inline-flex items-center gap-2.5 px-7 py-4 rounded-md border border-[#DFC48C]/45 text-[#FBF9F5] text-sm font-medium hover:border-[#DFC48C] hover:text-[#DFC48C] transition-colors tabular-nums"
              >
                <Phone className="w-4 h-4 text-[#DFC48C]" />
                <span>{BRAND_INFO.phoneDisplay}</span>
              </a>
            </div>
          </LuxuryReveal>
        </div>
      </section>

      <GalleryLightbox
        items={previewGallery}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={(nextIdx) => setLightboxIndex(nextIdx)}
      />
    </div>
  );
}
