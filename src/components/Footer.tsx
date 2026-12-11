import {Clock, MapPin, Phone, Star} from 'lucide-react';
import type {PageRoute} from '../types.ts';
import {BRAND_INFO, SERVICES_LIST} from '../data/weddingData.ts';

interface FooterProps {
  onNavigate: (route: PageRoute) => void;
}

export function Footer({onNavigate}: FooterProps) {
  const handleNav = (route: PageRoute) => {
    onNavigate(route);
    window.scrollTo({top: 0, behavior: 'smooth'});
  };

  return (
    <footer className="bg-[#120F0E] text-[#FBF9F5] border-t border-[#C6A25E]/25">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-12">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <div>
              <p className="font-serif text-3xl text-[#DFC48C] tracking-tight">
                {BRAND_INFO.name}
              </p>
              <p className="mt-1.5 text-sm text-[#FBF9F5]/70">
                {BRAND_INFO.category}
              </p>
            </div>
            <p className="text-sm leading-relaxed text-[#FBF9F5]/75 max-w-sm">
              Creating timeless weddings and bespoke celebrations across Kalyani,
              Kalyani Simanta, and West Bengal with architectural florals, refined
              hospitality, and round-the-clock dedication.
            </p>
            <div className="inline-flex items-center gap-2 pt-1 text-sm text-[#DFC48C]">
              <div className="flex items-center gap-0.5" aria-hidden="true">
                {[0, 1, 2, 3, 4].map((idx) => (
                  <Star key={idx} className="w-3.5 h-3.5 fill-[#DFC48C] text-[#DFC48C]" />
                ))}
              </div>
              <span className="font-medium tabular-nums">5.0 / 5.0 Google Rating</span>
            </div>
          </div>

          {/* Navigation Column */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="font-serif text-xl text-[#DFC48C]">Explore</h3>
            <ul className="space-y-2.5 text-sm text-[#FBF9F5]/75">
              {(
                [
                  ['Home', '/'],
                  ['About Us', '/about'],
                  ['Services', '/services'],
                  ['Gallery', '/gallery'],
                  ['Contact', '/contact'],
                ] as [string, PageRoute][]
              ).map(([label, route]) => (
                <li key={route}>
                  <a
                    href={route}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNav(route);
                    }}
                    className="hover:text-[#DFC48C] transition-colors"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Column */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-serif text-xl text-[#DFC48C]">Signature Services</h3>
            <ul className="space-y-2 text-sm text-[#FBF9F5]/75">
              {SERVICES_LIST.slice(0, 6).map((service) => (
                <li key={service.id}>
                  <a
                    href="/services"
                    onClick={(e) => {
                      e.preventDefault();
                      handleNav('/services');
                    }}
                    className="hover:text-[#DFC48C] transition-colors"
                  >
                    {service.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-serif text-xl text-[#DFC48C]">Visit &amp; Connect</h3>
            <div className="space-y-3.5 text-sm text-[#FBF9F5]/80">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#C6A25E] shrink-0 mt-1" />
                <span>{BRAND_INFO.address}</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-[#C6A25E] shrink-0" />
                <a
                  href={BRAND_INFO.phoneHref}
                  className="text-[#DFC48C] hover:underline font-medium tabular-nums"
                >
                  {BRAND_INFO.phoneDisplay}
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Clock className="w-4 h-4 text-[#C6A25E] shrink-0" />
                <span>{BRAND_INFO.hours}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Local SEO Strip */}
        <div className="mt-14 pt-8 border-t border-[#C6A25E]/20 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#FBF9F5]/60">
          <p>
            © {new Date().getFullYear()} {BRAND_INFO.name}. Wedding Planner &amp; Event Management in Kalyani, West Bengal.
          </p>
          <p>
            Kalyani Simanta · Farm More · Block B · Nadia · West Bengal
          </p>
        </div>
      </div>
    </footer>
  );
}
