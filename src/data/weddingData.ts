import type {GalleryCategory, GalleryItem, ReviewPlaceholder, ServiceItem} from '../types.ts';

const images = [
  '/assets/aistudio/1796987413555_3260a804.jpg',
  '/assets/aistudio/1796987413562_7aec26c7.jpg',
  '/assets/aistudio/1796987413568_096bf34e.jpg',
  '/assets/aistudio/1796987413574_1b825807.jpg',
  '/assets/aistudio/1796987413580_18923fb6.jpg',
  '/assets/aistudio/1796987413586_4e4709b5.jpg',
  '/assets/aistudio/1796987413592_0f25e1a7.jpg',
  '/assets/aistudio/1796987413598_fd008ae4.jpg',
  '/assets/aistudio/1796987413604_7c25f9a2.jpg',
];

export const BRAND_INFO = {
  name: 'Elegant Event',
  category: 'Wedding Planner & Event Management',
  address: 'Kalyani, Nadia, West Bengal, India',
  shortAddress: 'Kalyani, West Bengal',
  phoneDisplay: 'Contact us about your event',
  phoneHref: '/contact',
  hours: 'Available every day for consultations',
  mapsQueryUrl: 'https://www.google.com/maps/search/?api=1&query=Kalyani%2C+West+Bengal',
  mapsEmbedUrl: 'https://maps.google.com/maps?q=Kalyani%2C%20West%20Bengal&output=embed',
} as const;

export const SERVICES_LIST: ServiceItem[] = [
  {
    id: 'complete-wedding-planning', number: '01', title: 'Complete Wedding Planning', subtitle: 'The full celebration',
    description: 'Thoughtful planning and coordinated details from the first conversation through the final farewell.',
    highlights: ['Planning and timeline coordination', 'Vendor and venue coordination', 'On-the-day event management'],
    image: images[0], imageAlt: 'Elegant wedding celebration setup',
  },
  {
    id: 'wedding-mandap', number: '02', title: 'Wedding Mandap & Decor', subtitle: 'A ceremony centerpiece',
    description: 'A distinctive mandap and ceremony setting shaped around your traditions, venue, and chosen palette.',
    highlights: ['Custom mandap styling', 'Floral and fabric arrangements', 'Ceremony space coordination'],
    image: images[1], imageAlt: 'Floral wedding mandap and ceremony decor',
  },
  {
    id: 'reception-design', number: '03', title: 'Reception & Stage Design', subtitle: 'An evening to remember',
    description: 'Reception styling that brings together stage design, lighting, guest spaces, and a cohesive visual theme.',
    highlights: ['Stage and backdrop design', 'Lighting and floral styling', 'Guest area decor'],
    image: images[2], imageAlt: 'Reception stage decorated for a wedding',
  },
  {
    id: 'engagement', number: '04', title: 'Engagement Celebrations', subtitle: 'Your first celebration',
    description: 'A welcoming, beautifully styled setting for an intimate engagement or a lively family celebration.',
    highlights: ['Engagement stage and backdrop', 'Welcome and photo areas', 'Coordinated event styling'],
    image: images[3], imageAlt: 'Decorated engagement celebration space',
  },
  {
    id: 'haldi-mehendi', number: '05', title: 'Haldi & Mehendi Decor', subtitle: 'Colourful traditions',
    description: 'Joyful ceremony decor with colour, flowers, and comfortable spaces for family and guests.',
    highlights: ['Ceremony seating and backdrop', 'Floral accents and styling', 'Guest-friendly event layout'],
    image: images[4], imageAlt: 'Colourful Haldi and Mehendi ceremony decor',
  },
  {
    id: 'floral-styling', number: '06', title: 'Floral Styling', subtitle: 'Details in bloom',
    description: 'Floral details selected to complement the event setting, from ceremony installations to table arrangements.',
    highlights: ['Ceremony floral installations', 'Entrance and aisle styling', 'Table and venue arrangements'],
    image: images[5], imageAlt: 'Wedding venue with floral styling',
  },
  {
    id: 'venue-transformation', number: '07', title: 'Venue Transformation', subtitle: 'A setting made yours',
    description: 'Bring your venue together with considered draping, lighting, decorative details, and guest-area styling.',
    highlights: ['Venue styling concept', 'Draping and decorative details', 'Coordinated setup'],
    image: images[6], imageAlt: 'Wedding venue transformed with event decor',
  },
  {
    id: 'destination-events', number: '08', title: 'Multi-Day & Destination Events', subtitle: 'Every moment connected',
    description: 'A consistent design story and event plan across multiple ceremonies, days, or locations.',
    highlights: ['Multi-event coordination', 'Consistent styling across ceremonies', 'Schedule and vendor coordination'],
    image: images[7], imageAlt: 'Multi-day wedding event arrangement',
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

const galleryDetails: Array<Omit<GalleryItem, 'image' | 'imageAlt'>> = [
  {id: 'floral-ceremony', title: 'Floral Ceremony Setting', category: 'Wedding Decorations', location: 'Kalyani', description: 'A ceremony space styled with layered floral details and a warm, welcoming palette.', aspect: 'tall'},
  {id: 'mandap-details', title: 'The Wedding Mandap', category: 'Wedding Stage Designs', location: 'West Bengal', description: 'A thoughtfully styled focal point for the wedding ceremony.', aspect: 'wide'},
  {id: 'celebration-portrait', title: 'A Celebration Together', category: 'Couple Photography', location: 'Kalyani', description: 'A joyful moment from a day shared with family and friends.', aspect: 'tall'},
  {id: 'reception-evening', title: 'Reception Evening', category: 'Reception Events', location: 'West Bengal', description: 'An evening reception brought together with coordinated decor and lighting.', aspect: 'wide'},
  {id: 'haldi-colours', title: 'Haldi in Bloom', category: 'Haldi & Mehendi', location: 'Kalyani', description: 'A bright ceremony setting for a joyful family tradition.', aspect: 'square'},
  {id: 'engagement-arch', title: 'Engagement Celebration', category: 'Engagement Events', location: 'West Bengal', description: 'A welcoming backdrop for the couple and their guests.', aspect: 'tall'},
  {id: 'floral-reception', title: 'Floral Reception Details', category: 'Wedding Decorations', location: 'Kalyani', description: 'Floral accents and decorative details create a cohesive celebration.', aspect: 'wide'},
  {id: 'stage-lights', title: 'A Stage for the Evening', category: 'Wedding Stage Designs', location: 'West Bengal', description: 'A wedding stage designed as a memorable setting for the evening.', aspect: 'square'},
  {id: 'family-reception', title: 'Together at the Reception', category: 'Reception Events', location: 'Kalyani', description: 'A celebration space planned for gathering, conversation, and shared moments.', aspect: 'tall'},
];

export const GALLERY_ITEMS: GalleryItem[] = galleryDetails.map((item, index) => ({
  ...item,
  image: images[index],
  imageAlt: item.title,
}));

export const HERO_SLIDES: Array<{src: string; alt: string; imageClass?: string}> = [
  {
    src: images[1],
    alt: 'Champagne silk drapery wedding entrance with crystal chandeliers and white floral columns styled by Elegant Event',
    imageClass: 'object-[50%_20%] scale-[1.12] origin-top',
  },
  {
    src: images[7],
    alt: 'Botanical greenery and ivory-draped chandelier wedding walkway designed by Elegant Event',
    imageClass: 'object-[50%_38%]',
  },
  {
    src: images[6],
    alt: 'Outdoor crimson rose wedding mandap with golden pillars at twilight by Elegant Event',
    imageClass: 'object-[50%_42%]',
  },
];

export const BUDGET_OPTIONS = [
  'Under ₹2 lakh',
  '₹2 lakh – ₹5 lakh',
  '₹5 lakh – ₹10 lakh',
  '₹10 lakh – ₹20 lakh',
  '₹20 lakh and above',
  'Not sure yet',
];

export const REVIEW_PLACEHOLDERS: ReviewPlaceholder[] = [
  {id: 'review-one', label: 'Wedding celebration', authorPlaceholder: 'A happy couple', eventPlaceholder: 'Wedding planning in Kalyani', rating: 5, quotePlaceholder: 'A beautiful celebration, thoughtfully planned from start to finish.'},
  {id: 'review-two', label: 'Reception event', authorPlaceholder: 'A grateful family', eventPlaceholder: 'Reception decor in West Bengal', rating: 5, quotePlaceholder: 'The decor brought our ideas together and made the evening feel special.'},
  {id: 'review-three', label: 'Engagement event', authorPlaceholder: 'Celebrating together', eventPlaceholder: 'Engagement celebration', rating: 5, quotePlaceholder: 'The team helped create a warm setting for a day our family will remember.'},
  {id: 'review-four', label: 'Haldi celebration', authorPlaceholder: 'A happy family', eventPlaceholder: 'Haldi and Mehendi decor', rating: 5, quotePlaceholder: 'Every detail felt considered, colourful, and right for our celebration.'},
];
