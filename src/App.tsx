import {useEffect, useState} from 'react';
import {MotionConfig} from 'motion/react';
import type {PageRoute} from './types.ts';
import {Header} from './components/Header.tsx';
import {Footer} from './components/Footer.tsx';
import {
  LuxuryPreloader,
  PageTransitionShell,
  ScrollProgressBar,
} from './components/MotionPrimitives.tsx';
import {HomePage} from './pages/HomePage.tsx';
import {AboutPage} from './pages/AboutPage.tsx';
import {ServicesPage} from './pages/ServicesPage.tsx';
import {GalleryPage} from './pages/GalleryPage.tsx';
import {ContactPage} from './pages/ContactPage.tsx';

const VALID_ROUTES: PageRoute[] = ['/', '/about', '/services', '/gallery', '/contact'];

function normalizePath(pathname: string): PageRoute {
  const clean = pathname.replace(/\/+$/, '') || '/';
  return (VALID_ROUTES.includes(clean as PageRoute) ? clean : '/') as PageRoute;
}

const PAGE_META: Record<PageRoute, {title: string; description: string}> = {
  '/': {
    title: 'Elegant Event – Best Wedding Planner in Kalyani, West Bengal',
    description:
      'Elegant Event is a luxury wedding planner and event management studio in Kalyani, West Bengal, crafting bespoke weddings, mandap decor, and receptions.',
  },
  '/about': {
    title: 'About Us | Elegant Event – Wedding Planner in Kalyani',
    description:
      'Discover the story, mission, vision, and wedding planning philosophy of Elegant Event near Kalyani Simanta Station Rd, Kalyani, West Bengal.',
  },
  '/services': {
    title: 'Wedding Planning & Decor Services | Elegant Event Kalyani',
    description:
      'Explore complete wedding planning, wedding decoration, destination weddings, engagement, reception, Haldi & Mehendi, and special events in Kalyani.',
  },
  '/gallery': {
    title: 'Wedding Decor & Stage Gallery | Elegant Event Kalyani',
    description:
      'Browse luxury wedding decorations, crimson rose mandaps, crystal chandelier corridors, and stage designs crafted by Elegant Event in West Bengal.',
  },
  '/contact': {
    title: 'Contact Us | Elegant Event – Wedding Planner near Kalyani Simanta',
    description:
      'Contact Elegant Event at +91 89102 82491 or visit Kalyani Simanta Station Rd, Block B, Kalyani, West Bengal. Open 24 hours for wedding consultations.',
  },
};

export default function App() {
  const [route, setRoute] = useState<PageRoute>(() => normalizePath(window.location.pathname));
  const [preselectedService, setPreselectedService] = useState<string | undefined>(undefined);
  const [preloaderDone, setPreloaderDone] = useState(false);

  useEffect(() => {
    const onPopState = () => {
      setRoute(normalizePath(window.location.pathname));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    const meta = PAGE_META[route];
    document.title = meta.title;
    const descTag = document.querySelector('meta[name="description"]');
    if (descTag) {
      descTag.setAttribute('content', meta.description);
    }
  }, [route]);

  const handleNavigate = (nextRoute: PageRoute, serviceTitle?: string) => {
    setPreselectedService(serviceTitle);
    if (nextRoute !== route) {
      window.history.pushState({}, '', nextRoute);
      setRoute(nextRoute);
    }
    window.scrollTo({top: 0, behavior: 'smooth'});
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-[#FBF9F5] text-[#141110]">
        {!preloaderDone && <LuxuryPreloader onDone={() => setPreloaderDone(true)} />}
        <ScrollProgressBar />
        <Header currentRoute={route} onNavigate={handleNavigate} isHeroLightText={true} />

        <div className="flex-1">
          <PageTransitionShell routeKey={route}>
            {route === '/' && <HomePage onNavigate={handleNavigate} />}
            {route === '/about' && <AboutPage onNavigate={handleNavigate} />}
            {route === '/services' && <ServicesPage onNavigate={handleNavigate} />}
            {route === '/gallery' && <GalleryPage onNavigate={handleNavigate} />}
            {route === '/contact' && <ContactPage preselectedService={preselectedService} />}
          </PageTransitionShell>
        </div>

        <Footer onNavigate={handleNavigate} />
      </div>
    </MotionConfig>
  );
}
