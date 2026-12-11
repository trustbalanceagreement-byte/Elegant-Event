import {ArrowRight, Check, Phone} from 'lucide-react';
import type {PageRoute} from '../types.ts';
import {BRAND_INFO, SERVICES_LIST} from '../data/weddingData.ts';
import {
  LuxuryReveal,
  TextLineReveal,
  TiltCard3D,
} from '../components/MotionPrimitives.tsx';
import {ResilientImage} from '../components/ResilientImage.tsx';

interface ServicesPageProps {
  onNavigate: (route: PageRoute, preselectedService?: string) => void;
}

export function ServicesPage({onNavigate}: ServicesPageProps) {
  return (
    <div className="bg-[#FBF9F5]">
      {/* Page Hero */}
      <section className="pt-32 pb-16 sm:pb-24 bg-[#120F0E] text-[#FBF9F5] border-b border-[#C6A25E]/25">
        <div className="max-w-7xl mx-auto px-6 sm:px-8">
          <LuxuryReveal>
            <p className="text-xs font-medium tracking-[0.24em] text-[#DFC48C] uppercase">
              Our Services · Kalyani &amp; West Bengal
            </p>
          </LuxuryReveal>
          <TextLineReveal>
            <h1 className="mt-4 font-serif text-4xl sm:text-6xl text-[#FBF9F5] leading-[1.08] max-w-4xl">
              Full-Spectrum Wedding Planning &amp; Event Styling
            </h1>
          </TextLineReveal>
          <LuxuryReveal delay={0.12}>
            <p className="mt-6 text-base sm:text-lg text-[#FBF9F5]/80 max-w-2xl leading-relaxed">
              From intimate engagements and vibrant Haldi mornings to grand chandelier receptions
              and destination retreats, every service is customized around your vision.
            </p>
          </LuxuryReveal>
        </div>
      </section>

      {/* 8 Services Grid */}
      <section className="py-20 sm:py-28">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 space-y-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
            {SERVICES_LIST.map((service, idx) => (
              <LuxuryReveal key={service.id} delay={(idx % 2) * 0.08}>
                <TiltCard3D className="h-full">
                  <article className="group h-full bg-[#F4EFE6]/65 border border-[#C6A25E]/30 rounded-2xl overflow-hidden flex flex-col justify-between transition-shadow duration-300 hover:shadow-[0_20px_48px_rgba(18,15,14,0.08)]">
                    <div>
                      <div className="relative aspect-[16/10] overflow-hidden bg-[#1A1514]">
                        <ResilientImage
                          src={service.image}
                          alt={service.imageAlt}
                          title={service.title}
                          className={`w-full h-full object-cover ${
                            service.imagePosition || 'object-center'
                          } transition-transform duration-700 group-hover:scale-105`}
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#120F0E]/65 via-transparent to-transparent" />
                        <div className="absolute bottom-4 left-6 right-6 flex items-baseline justify-between text-[#FBF9F5]">
                          <span className="text-xs font-medium tracking-[0.2em] text-[#DFC48C] tabular-nums">
                            {service.number} · {service.subtitle}
                          </span>
                        </div>
                      </div>

                      <div className="p-7 sm:p-8 space-y-4">
                        <h2 className="font-serif text-3xl text-[#141110]">
                          {service.title}
                        </h2>
                        <p className="text-sm sm:text-base leading-relaxed text-[#26211F]/85">
                          {service.description}
                        </p>

                        <ul className="pt-2 space-y-2 border-t border-[#C6A25E]/20">
                          {service.highlights.map((highlight) => (
                            <li
                              key={highlight}
                              className="flex items-center gap-2.5 text-sm text-[#26211F]/85"
                            >
                              <Check className="w-4 h-4 text-[#9D7A38] shrink-0" />
                              <span>{highlight}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="px-7 sm:px-8 pb-7 pt-2 flex items-center justify-between">
                      <button
                        type="button"
                        onClick={() => onNavigate('/contact', service.title)}
                        className="inline-flex items-center gap-2 px-5 py-3 rounded-md bg-[#4A1525] text-[#FBF9F5] text-xs sm:text-sm font-medium tracking-wide hover:bg-[#2E0B16] transition-colors cursor-pointer"
                      >
                        <span>Enquire Now</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                      <span className="text-xs text-[#9D7A38]">Custom Bespoke Quote</span>
                    </div>
                  </article>
                </TiltCard3D>
              </LuxuryReveal>
            ))}
          </div>

          {/* Custom Consultation Callout */}
          <LuxuryReveal>
            <div className="p-8 sm:p-12 rounded-2xl bg-gradient-to-r from-[#2E0B16] to-[#120F0E] text-[#FBF9F5] border border-[#DFC48C]/25 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div className="max-w-2xl">
                <p className="text-xs tracking-[0.22em] text-[#DFC48C] uppercase">
                  Bespoke Multi-Day Packages
                </p>
                <h3 className="mt-2 font-serif text-3xl sm:text-4xl text-[#FBF9F5]">
                  Planning Multiple Ceremonies?
                </h3>
                <p className="mt-2 text-sm sm:text-base text-[#FBF9F5]/80">
                  Combine Engagement, Haldi, Mehendi, Wedding Mandap, and Reception design into one
                  cohesive aesthetic story tailored for your dates in Kalyani or across West Bengal.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <button
                  type="button"
                  onClick={() => onNavigate('/contact', 'Complete Wedding Planning')}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-md bg-[#4A1525] text-[#FBF9F5] border border-[#C6A25E]/40 text-sm font-semibold hover:bg-[#5E1C30] transition-colors cursor-pointer"
                >
                  <span>Request Custom Proposal</span>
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
