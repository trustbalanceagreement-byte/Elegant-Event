import type {GalleryCategory, GalleryItem, ReviewPlaceholder, ServiceItem} from '../types.ts';

export const BRAND_INFO = {
  name: 'Elegant Event',
  category: 'Wedding Planner & Event Management',
  rating: '5.0',
  address: 'Kalyani Simanta Station Rd, Near Farm More, Block B, Kalyani, West Bengal 741235, India',
  shortAddress: 'Kalyani Simanta Station Rd, Near Farm More, Block B, Kalyani, West Bengal 741235',
  hours: 'Open 24 Hours',
  phoneDisplay: '+91 89102 82491',
  phoneHref: 'tel:+918910282491',
  mapsQueryUrl:
    'https://www.google.com/maps/search/?api=1&query=Kalyani+Simanta+Station+Rd+Near+Farm+More+Block+B+Kalyani+West+Bengal+741235+India',
  mapsEmbedUrl:
    'https://maps.google.com/maps?q=Kalyani%20Simanta%20Station%20Rd%2C%20Near%20Farm%20More%2C%20Block%20B%2C%20Kalyani%2C%20West%20Bengal%20741235%2C%20India&t=&z=15&ie=UTF8&iwloc=&output=embed',
} as const;

export const HERO_SLIDES = [
  {
    src: '/assets/aistudio/1796987413592_0f25e1a7.jpg',
    alt: 'Outdoor crimson rose mandap with sculptural golden pillars at sunset designed by Elegant Event in Kalyani',
    caption: 'Bespoke Open-Air Mandap Architecture',
  },
  {
    src: '/assets/aistudio/1796987413562_7aec26c7.jpg',
    alt: 'Grand draped ivory wedding corridor with crystal chandeliers and white floral arrangements',
    caption: 'Ivory Chandelier & Floral Processionals',
  },
  {
    src: '/assets/aistudio/1796987413598_fd008ae4.jpg',
    alt: 'Botanical canopy aisle with warm crystal chandeliers and flowing champagne silk drapes',
    caption: 'Botanical & Candlelit Reception Halls',
  },
];

export const SERVICES_LIST: ServiceItem[] = [
  {
    id: 'complete-wedding-planning',
    number: '01',
    title: 'Complete Wedding Planning',
    subtitle: 'End-to-End Orchestration',
    description:
      'From the earliest venue scouting in Kalyani and across West Bengal to the final bidai farewell, our senior planners orchestrate timelines, vendor curation, guest hospitality, and ritual coordination with calm precision.',
    highlights: [
      'Full ritual & timeline choreography',
      'Vendor curation & contract management',
      '24-hour dedicated concierge support',
    ],
    image: '/assets/aistudio/1796987413592_0f25e1a7.jpg',
    imageAlt: 'Luxury open-air red rose wedding mandap with golden canopy pillars by Elegant Event',
    imagePosition: 'object-center',
  },
  {
    id: 'wedding-decoration',
    number: '02',
    title: 'Wedding Decoration',
    subtitle: 'Architectural Floral & Lighting Design',
    description:
      'Every celebration deserves an unmistakable atmosphere. We compose layered fresh florals, crystal chandeliers, cascading champagne drapes, and architectural lighting tailored to your chosen venue and palette.',
    highlights: [
      'Custom floral installations & mandaps',
      'Crystal chandelier & warm ambient lighting',
      'Bespoke entry tunnels & seating lounges',
    ],
    image: '/assets/aistudio/1796987413562_7aec26c7.jpg',
    imageAlt: 'Luxury white floral wedding entrance draped in ivory silk with crystal chandeliers',
    imagePosition: 'object-[50%_25%]',
  },
  {
    id: 'destination-weddings',
    number: '03',
    title: 'Destination Weddings',
    subtitle: 'Heritage Estates & Resort Celebrations',
    description:
      'Whether hosting an intimate retreat or a multi-day celebration across West Bengal and beyond, we handle travel logistics, resort buyouts, multi-event design transitions, and seamless guest hospitality.',
    highlights: [
      'Venue scouting & resort coordination',
      'Guest welcome hampers & travel desks',
      'Multi-day cohesive design language',
    ],
    image: '/assets/aistudio/1796987413598_fd008ae4.jpg',
    imageAlt: 'Lush greenery ceiling walkway with hanging chandeliers and cream drapes for destination weddings',
    imagePosition: 'object-center',
  },
  {
    id: 'engagement-ceremonies',
    number: '04',
    title: 'Engagement Ceremonies',
    subtitle: 'Intimate Ring Exchange Soirées',
    description:
      'Set the tone for your wedding journey with a refined engagement stage, soft rose and ivory florals, romantic dining layouts, and curated acoustic ambiance designed for unforgettable family milestones.',
    highlights: [
      'Sculpted floral backdrops & ring podiums',
      'Boutique lounge & cocktail styling',
      'Curated photography corner framing',
    ],
    image: '/assets/aistudio/1796987413555_3260a804.jpg',
    imageAlt: 'Ivory draped engagement archway adorned with white orchids and warm chandelier glow',
    imagePosition: 'object-[50%_22%]',
  },
  {
    id: 'reception-planning',
    number: '05',
    title: 'Reception Planning',
    subtitle: 'Grand Evening Galas & Stage Design',
    description:
      'Command the evening with regal reception stages, tufted gold and ivory seating, red-carpet floral walkways, dramatic couple entries, and synchronized culinary and entertainment pacing.',
    highlights: [
      'Bespoke couple stage & royal seating',
      'Grand couple entry choreography',
      'Banquet layout & sound-light production',
    ],
    image: '/assets/aistudio/1796987413580_18923fb6.jpg',
    imageAlt: 'Regal wedding reception stage with ornate gold velvet sofa, white roses, and crimson patterned carpet',
    imagePosition: 'object-center',
  },
  {
    id: 'pre-wedding-events',
    number: '06',
    title: 'Pre-Wedding Events',
    subtitle: 'Sangeet, Cocktail & Starlit Nights',
    description:
      'Celebrate the anticipation before your wedding vows with immersive fairy-light corridors, high-energy Sangeet stages, interactive culinary stations, and custom evening mood lighting.',
    highlights: [
      'Illuminated fairy-light walkways',
      'Sangeet stage, LED & audio engineering',
      'Interactive guest hospitality concepts',
    ],
    image: '/assets/aistudio/1796987413586_4e4709b5.jpg',
    imageAlt: 'Nighttime fairy-light tunnel walkway framed with crimson roses and red carpet for pre-wedding events',
    imagePosition: 'object-center',
  },
  {
    id: 'haldi-mehendi-ceremonies',
    number: '07',
    title: 'Haldi & Mehendi Ceremonies',
    subtitle: 'Sunlit Marigold & Botanical Rituals',
    description:
      'Vibrant marigold garlands, lush jasmine drapes, comfortable brass and floral seating, and playful daytime palettes thoughtfully arranged for joyful morning Haldi and afternoon Mehendi rituals.',
    highlights: [
      'Fresh marigold & jasmine floral canopies',
      'Custom brass, cane & cushion seating',
      'Dedicated Mehendi artist & guest lounges',
    ],
    image: '/assets/aistudio/1796987413604_7c25f9a2.jpg',
    imageAlt: 'Warm golden marigold and ivory chandelier floral wedding stage setup',
    imagePosition: 'object-top',
  },
  {
    id: 'corporate-special-events',
    number: '08',
    title: 'Corporate & Special Events',
    subtitle: 'Milestones, Anniversaries & Galas',
    description:
      'Beyond weddings, Elegant Event brings signature polish to milestone birthdays, anniversary dinners, luxury brand launches, and private family celebrations across Kalyani and West Bengal.',
    highlights: [
      'Custom thematic installations & neon signage',
      'Milestone birthday & anniversary styling',
      'Executive & private gala coordination',
    ],
    image: '/assets/aistudio/1796987413568_096bf34e.jpg',
    imageAlt: 'Rose gold and ivory bespoke circular floral and balloon milestone installation',
    imagePosition: 'object-center',
  },
];

export const GALLERY_CATEGORIES: GalleryCategory[] = [
  'All',
  'Wedding Decorations',
  'Wedding Stage Designs',
  'Couple Photography',
  'Reception Events',
  'Haldi & Mehendi',
  'Engagement Events',
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-1',
    title: 'Sunset Crimson Rose Mandap',
    category: 'Wedding Stage Designs',
    location: 'Kalyani, West Bengal',
    description:
      'Open-air golden lattice mandap crowned with cascading crimson roses against twilight skies.',
    image: '/assets/aistudio/1796987413592_0f25e1a7.jpg',
    imageAlt: 'Golden geometric outdoor mandap decorated with red roses at sunset',
    aspect: 'tall',
    imagePosition: 'object-center',
  },
  {
    id: 'gal-2',
    title: 'Ivory Silk & Crystal Chandelier Tunnel',
    category: 'Wedding Decorations',
    location: 'Kalyani Simanta, West Bengal',
    description:
      'Draped champagne organza walkway illuminated by tiered crystal chandeliers and fresh white blooms.',
    image: '/assets/aistudio/1796987413562_7aec26c7.jpg',
    imageAlt: 'Grand ivory wedding corridor with crystal chandeliers and white floral pillars',
    aspect: 'wide',
    imagePosition: 'object-[50%_28%]',
  },
  {
    id: 'gal-3',
    title: 'Botanical Canopy Portrait Aisle',
    category: 'Couple Photography',
    location: 'Kalyani, West Bengal',
    description:
      'A lush overhead garden canopy and warm chandelier aisle composed for timeless couple portraits.',
    image: '/assets/aistudio/1796987413598_fd008ae4.jpg',
    imageAlt: 'Botanical greenery wedding aisle with crystal chandeliers and ivory drapes framed for couple portraits',
    aspect: 'tall',
    imagePosition: 'object-center',
  },
  {
    id: 'gal-4',
    title: 'Royal Gold & White Floral Stage',
    category: 'Reception Events',
    location: 'Kalyani, West Bengal',
    description:
      'Carved gold chaise lounge framed by cascading white roses, soft candlelight, and a crimson carpet.',
    image: '/assets/aistudio/1796987413580_18923fb6.jpg',
    imageAlt: 'Luxury reception stage with ornate gold velvet sofa and lush white rose arrangements',
    aspect: 'wide',
    imagePosition: 'object-center',
  },
  {
    id: 'gal-5',
    title: 'Ivory Orchid Reception Portal',
    category: 'Engagement Events',
    location: 'Block B, Kalyani',
    description:
      'Sculpted white orchid archway opening into an intimate candlelit engagement lounge.',
    image: '/assets/aistudio/1796987413555_3260a804.jpg',
    imageAlt: 'Engagement entrance archway framed with white orchids and ivory silk drapery',
    aspect: 'square',
    imagePosition: 'object-[50%_24%]',
  },
  {
    id: 'gal-6',
    title: 'Marigold & Chandelier Ritual Stage',
    category: 'Haldi & Mehendi',
    location: 'Kalyani, West Bengal',
    description:
      'Golden-yellow floral garlands paired with warm chandeliers and tufted ivory seating for festive rituals.',
    image: '/assets/aistudio/1796987413604_7c25f9a2.jpg',
    imageAlt: 'Golden marigold and ivory floral celebration stage with chandeliers',
    aspect: 'wide',
    imagePosition: 'object-top',
  },
  {
    id: 'gal-7',
    title: 'Starlit Crimson Rose Walkway',
    category: 'Reception Events',
    location: 'Kalyani, West Bengal',
    description:
      'Hundreds of suspended warm fairy lights guiding couples along a velvet red-carpet floral arch.',
    image: '/assets/aistudio/1796987413586_4e4709b5.jpg',
    imageAlt: 'Evening wedding entrance tunnel with cascading fairy lights and red rose arch',
    aspect: 'square',
    imagePosition: 'object-center',
  },
  {
    id: 'gal-8',
    title: 'Crimson & Ivory Floral Arch Stage',
    category: 'Wedding Stage Designs',
    location: 'West Bengal',
    description:
      'Asymmetric crimson rose pillar paired with pleated ivory drapery and sleek metallic accents.',
    image: '/assets/aistudio/1796987413604_7c25f9a2.jpg',
    imageAlt: 'Modern red and white floral wedding stage with pleated ivory backdrop and red drapery',
    aspect: 'wide',
    imagePosition: 'object-bottom',
  },
  {
    id: 'gal-9',
    title: 'Rose Gold Milestone Soirée Arch',
    category: 'Wedding Decorations',
    location: 'Kalyani, West Bengal',
    description:
      'Metallic rose gold and pearl ring installation styled for intimate family milestone celebrations.',
    image: '/assets/aistudio/1796987413568_096bf34e.jpg',
    imageAlt: 'Rose gold and ivory circular celebration backdrop styled by Elegant Event',
    aspect: 'square',
    imagePosition: 'object-center',
  },
  {
    id: 'gal-10',
    title: 'Crimson Ribbon Gala Backdrop',
    category: 'Engagement Events',
    location: 'Kalyani, West Bengal',
    description:
      'Dramatic burgundy tulle bow and sculptural crimson-ivory styling for private family celebrations.',
    image: '/assets/aistudio/1796987413574_1b825807.jpg',
    imageAlt: 'Burgundy tulle bow and crimson-ivory celebration backdrop',
    aspect: 'square',
    imagePosition: 'object-center',
  },
];

// Clearly labelled editable sample placeholders per brand authenticity requirements
// (No invented customer names, review text, or review counts).
export const REVIEW_PLACEHOLDERS: ReviewPlaceholder[] = [
  {
    id: 'sample-review-1',
    label: 'Editable Sample Review Placeholder · 01',
    authorPlaceholder: '[Verified Client Name — Sample Placeholder]',
    eventPlaceholder: 'Full Wedding & Mandap Decor · Kalyani (Sample Entry)',
    rating: 5,
    quotePlaceholder:
      'Placeholder for verified client testimonial from Elegant Event’s 5.0-star Google profile. Replace this sample text with a real couple’s quote describing their mandap design, hospitality coordination, and planning experience.',
  },
  {
    id: 'sample-review-2',
    label: 'Editable Sample Review Placeholder · 02',
    authorPlaceholder: '[Verified Family Host — Sample Placeholder]',
    eventPlaceholder: 'Reception & Stage Design · West Bengal (Sample Entry)',
    rating: 5,
    quotePlaceholder:
      'Placeholder for verified client testimonial celebrating reception stage architecture, floral craftsmanship, and 24-hour event execution. Update this entry directly with authentic Google review feedback.',
  },
  {
    id: 'sample-review-3',
    label: 'Editable Sample Review Placeholder · 03',
    authorPlaceholder: '[Verified Couple — Sample Placeholder]',
    eventPlaceholder: 'Engagement, Haldi & Sangeet · Kalyani Simanta (Sample Entry)',
    rating: 5,
    quotePlaceholder:
      'Placeholder for verified client review highlighting pre-wedding ceremonies, personalized decor styling, and seamless vendor management by Elegant Event.',
  },
];

export const BUDGET_OPTIONS = [
  'Under ₹3 Lakhs',
  '₹3 Lakhs – ₹6 Lakhs',
  '₹6 Lakhs – ₹12 Lakhs',
  '₹12 Lakhs – ₹25 Lakhs',
  '₹25 Lakhs+ (Bespoke Luxury)',
];
