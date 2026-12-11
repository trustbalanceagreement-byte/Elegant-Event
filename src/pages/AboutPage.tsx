import {ArrowRight, Clock, MapPin, Phone, Star} from 'lucide-react';
import type {PageRoute} from '../types.ts';
import {BRAND_INFO} from '../data/weddingData.ts';
import {
  LuxuryReveal,
  ParallaxFrame,
  TextLineReveal,
} from '../components/MotionPrimitives.tsx';
import {ResilientImage} from '../components/ResilientImage.tsx';

interface AboutPageProps {
  onNavigate: (route: PageRoute) => void;
}

const PHILOSOPHY_PRINCIPLES = [
  {
    number: '01',
    title: 'Listening Before Designing',
    body: 'Every family carries distinct traditions, rituals, and aesthetic instincts. Before sketching a single mandap or lighting plan, we listen deeply to understand your priorities and guest experience.',
  },
  {
    number: '02',
    title: 'Architectural Floral Restraint',
    body: 'Luxury comes from proportion, texture, and light—not clutter. We compose fresh roses, orchids, ivory silk drapery, and crystal chandeliers with architectural balance.',
  },
  {
    number: '03',
    title: 'Calm 24-Hour Presence',
    body: 'Wedding timelines move across late-night lagna hours and early-morning rituals. Our round-the-clock availability ensures your family always has steady leadership onsite.',
  },
];

export function AboutPage({onNavigate}: AboutPageProps) {
  return (
    <div className="bg-[#FBF9F5]">
      {/* Page Hero */}
      <section className="pt-32 pb-16 sm:pb-24 bg-[#120F0E] text-[#FBF9F5] border-b border-[#C6A25E]/25">
        <div className="max-w-7xl mx-auto px-6 sm:px-8">
          <LuxuryReveal>
            <p className="text-xs font-medium tracking-[0.24em] text-[#DFC48C] uppercase">
              About Us · {BRAND_INFO.name}
            </p>
          </LuxuryReveal>
          <TextLineReveal>
            <h1 className="mt-4 font-serif text-4xl sm:text-6xl text-[#FBF9F5] leading-[1.08] max-w-4xl">
              Crafting Celebrations Rooted in Grace, Warmth &amp; Precision
            </h1>
          </TextLineReveal>
          <LuxuryReveal delay={0.12}>
            <p className="mt-6 text-base sm:text-lg text-[#FBF9F5]/80 max-w-2xl leading-relaxed">
              Located near Kalyani Simanta Station Road in Block B, Kalyani, Elegant Event is a
              dedicated wedding planner and event management studio serving families across Kalyani
              and West Bengal.
            </p>
          </LuxuryReveal>
        </div>
      </section>

      {/* Brand Introduction & Our Story */}
      <section className="py-20 sm:py-28">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
          <div className="lg:col-span-6">
            <ParallaxFrame
              distance={24}
              className="h-full min-h-[420px] sm:min-h-[540px] rounded-2xl border border-[#C6A25E]/30 shadow-[0_20px_50px_rgba(18,15,14,0.08)]"
            >
              <ResilientImage
                src="/assets/aistudio/1796987413562_7aec26c7.jpg"
                alt="Grand ivory draped wedding entrance with crystal chandeliers crafted by Elegant Event"
                title="Elegant Event Story"
                className="w-full h-full object-cover object-[50%_26%] scale-[1.06]"
              />
            </ParallaxFrame>
          </div>

          <div className="lg:col-span-6 flex flex-col justify-center space-y-6">
            <LuxuryReveal>
              <p className="text-xs font-medium tracking-[0.22em] text-[#9D7A38] uppercase">
                Our Story
              </p>
              <h2 className="mt-3 font-serif text-4xl sm:text-5xl text-[#141110] leading-[1.1]">
                A Studio Built Around Family Trust
              </h2>
            </LuxuryReveal>
            <LuxuryReveal delay={0.1}>
              <p className="text-base leading-relaxed text-[#26211F]/85">
                Elegant Event was founded with a straightforward conviction: couples and their
                families in Kalyani deserve the same calibre of bespoke floral craftsmanship,
                stage architecture, and attentive event management seen at the finest international
                celebrations—without losing the intimacy of Bengali and Indian hospitality.
              </p>
              <p className="mt-4 text-base leading-relaxed text-[#26211F]/85">
                From open-air sunset mandaps framed in crimson roses to chandelier-draped reception
                aisles and intimate pre-wedding gatherings, our team approaches every commission as a
                singular composition tailored to the venue, season, and spirit of the occasion.
              </p>
            </LuxuryReveal>

            <LuxuryReveal delay={0.16}>
              <div className="pt-6 border-t border-[#C6A25E]/25 grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#9D7A38] shrink-0 mt-1" />
                  <span className="text-[#26211F]/85">{BRAND_INFO.shortAddress}</span>
                </div>
                <div className="space-y-2">
                  <div className="flex items-center gap-2.5 text-[#26211F]/85">
                    <Clock className="w-4 h-4 text-[#9D7A38] shrink-0" />
                    <span>{BRAND_INFO.hours}</span>
                  </div>
                  <div className="flex items-center gap-2.5 text-[#141110] font-medium">
                    <Star className="w-4 h-4 fill-[#C6A25E] text-[#C6A25E] shrink-0" />
                    <span>5.0 Stars Google Rating</span>
                  </div>
                </div>
              </div>
            </LuxuryReveal>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 sm:py-24 bg-[#F4EFE6] border-y border-[#C6A25E]/25">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 grid grid-cols-1 md:grid-cols-2 gap-8">
          <LuxuryReveal>
            <article className="h-full bg-[#FBF9F5] border border-[#C6A25E]/30 rounded-2xl p-8 sm:p-10 space-y-4">
              <p className="text-xs font-medium tracking-[0.22em] text-[#9D7A38] uppercase">
                Our Mission
              </p>
              <h3 className="font-serif text-3xl sm:text-4xl text-[#141110]">
                Seamless Craft &amp; Serene Execution
              </h3>
              <p className="text-base leading-relaxed text-[#26211F]/85">
                To lift every logistical weight off the shoulders of brides, grooms, and parents by
                delivering thoughtful creative direction, transparent coordination, and 24-hour
                dedication from concept sketches through the final farewell.
              </p>
            </article>
          </LuxuryReveal>

          <LuxuryReveal delay={0.1}>
            <article className="h-full bg-[#2E0B16] text-[#FBF9F5] border border-[#DFC48C]/25 rounded-2xl p-8 sm:p-10 space-y-4">
              <p className="text-xs font-medium tracking-[0.22em] text-[#DFC48C] uppercase">
                Our Vision
              </p>
              <h3 className="font-serif text-3xl sm:text-4xl text-[#FBF9F5]">
                Setting the Benchmark in West Bengal
              </h3>
              <p className="text-base leading-relaxed text-[#FBF9F5]/85">
                To stand as the most trusted luxury wedding planner in Kalyani and across West
                Bengal—celebrated for original floral environments, enduring client relationships, and
                timeless aesthetic integrity.
              </p>
            </article>
          </LuxuryReveal>
        </div>
      </section>

      {/* Our Wedding Planning Philosophy */}
      <section className="py-20 sm:py-28">
        <div className="max-w-7xl mx-auto px-6 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-8">
              <div>
                <LuxuryReveal>
                  <p className="text-xs font-medium tracking-[0.22em] text-[#9D7A38] uppercase">
                    Our Wedding Planning Philosophy
                  </p>
                </LuxuryReveal>
                <TextLineReveal>
                  <h2 className="mt-3 font-serif text-4xl sm:text-5xl text-[#141110] leading-[1.1]">
                    Three Principles Behind Every Celebration
                  </h2>
                </TextLineReveal>
              </div>

              <div className="space-y-6">
                {PHILOSOPHY_PRINCIPLES.map((item, idx) => (
                  <LuxuryReveal key={item.number} delay={idx * 0.08}>
                    <div className="p-6 sm:p-7 rounded-xl bg-[#F4EFE6]/75 border border-[#C6A25E]/25">
                      <div className="flex items-baseline gap-3">
                        <span className="text-xs font-semibold tracking-widest text-[#9D7A38] tabular-nums">
                          {item.number}.
                        </span>
                        <h3 className="font-serif text-2xl text-[#141110]">
                          {item.title}
                        </h3>
                      </div>
                      <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-[#26211F]/85">
                        {item.body}
                      </p>
                    </div>
                  </LuxuryReveal>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 space-y-6">
              <LuxuryReveal delay={0.12}>
                <div className="aspect-[3/4] rounded-2xl overflow-hidden border border-[#C6A25E]/30 shadow-xl">
                  <ResilientImage
                    src="/assets/aistudio/1796987413598_fd008ae4.jpg"
                    alt="Lush botanical ceiling walkway and chandeliers curated by Elegant Event"
                    title="Wedding Planning Philosophy"
                    className="w-full h-full object-cover"
                  />
                </div>
              </LuxuryReveal>
            </div>
          </div>

          {/* Bottom CTA Banner */}
          <LuxuryReveal delay={0.14}>
            <div className="mt-16 p-8 sm:p-12 rounded-2xl bg-[#120F0E] text-[#FBF9F5] border border-[#C6A25E]/30 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div>
                <h3 className="font-serif text-3xl sm:text-4xl text-[#DFC48C]">
                  Meet With Our Planning Team in Kalyani
                </h3>
                <p className="mt-2 text-sm sm:text-base text-[#FBF9F5]/80 max-w-2xl">
                  Book a private consultation at our studio near Kalyani Simanta Station Rd or reach
                  us directly by phone.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <button
                  type="button"
                  onClick={() => onNavigate('/contact')}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-md bg-[#4A1525] text-[#FBF9F5] border border-[#C6A25E]/40 text-sm font-semibold hover:bg-[#5E1C30] transition-colors cursor-pointer"
                >
                  <span>Book Consultation</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <a
                  href={BRAND_INFO.phoneHref}
                  className="inline-flex items-center gap-2 px-5 py-3.5 rounded-md border border-[#DFC48C]/40 text-[#FBF9F5] text-sm font-medium hover:border-[#DFC48C] hover:text-[#DFC48C] transition-colors tabular-nums"
                >
                  <Phone className="w-4 h-4 text-[#DFC48C]" />
                  <span>{BRAND_INFO.phoneDisplay}</span>
                </a>
              </div>
            </div>
          </LuxuryReveal>
        </div>
      </section>
    </div>
  );
}
