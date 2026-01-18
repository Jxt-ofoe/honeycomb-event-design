
export interface Service {
  id: string;
  title: string;
  description: string;
  category: 'Weddings' | 'Corporate' | 'Social' | 'Rentals' | 'Floral';
  image: string;
}

export interface PortfolioItem {
  id: string;
  title: string;
  category: string;
  image: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  text: string;
  rating: number;
  image: string;
}
