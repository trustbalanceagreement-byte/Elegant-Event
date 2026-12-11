export type PageRoute = '/' | '/about' | '/services' | '/gallery' | '/contact';

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
  image: string;
  imageAlt: string;
  imagePosition?: string;
}

export type GalleryCategory =
  | 'All'
  | 'Wedding Decorations'
  | 'Wedding Stage Designs'
  | 'Couple Photography'
  | 'Reception Events'
  | 'Haldi & Mehendi'
  | 'Engagement Events';

export interface GalleryItem {
  id: string;
  title: string;
  category: Exclude<GalleryCategory, 'All'>;
  location: string;
  description: string;
  image: string;
  imageAlt: string;
  aspect: 'tall' | 'wide' | 'square';
  imagePosition?: string;
}

export interface ReviewPlaceholder {
  id: string;
  label: string;
  authorPlaceholder: string;
  eventPlaceholder: string;
  rating: number;
  quotePlaceholder: string;
}

export interface EnquiryFormValues {
  customerName: string;
  phone: string;
  email: string;
  weddingDate: string;
  eventType: string;
  budget: string;
  message: string;
}

export interface EnquiryConfirmation {
  referenceId: string;
  submittedAt: string;
  customerName: string;
  eventType: string;
}
