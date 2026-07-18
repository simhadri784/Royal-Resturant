export interface Dish {
  id: string;
  name: string;
  description: string;
  category: 'Starters' | 'Soups' | 'Salads' | 'Vegetarian' | 'Chicken' | 'Seafood' | 'Biryani' | 'Pizza' | 'Pasta' | 'Burgers' | 'Desserts' | 'Beverages';
  ingredients: string[];
  spiceLevel: 0 | 1 | 2 | 3; // 0 = None, 1 = Mild, 2 = Medium, 3 = Hot
  isVegetarian: boolean;
  price: number;
  rating: number;
  image: string;
  isBestSeller?: boolean;
  isLimitedEdition?: boolean;
  isChefsSpecial?: boolean;
  calories?: number;
  prepTime?: string;
}

export interface Reservation {
  id: string;
  name: string;
  email: string;
  phone: string;
  date: string;
  time: string;
  guests: number;
  seating: 'Indoor' | 'Outdoor' | 'Private Dining' | 'Bar Lounge';
  specialRequests?: string;
  status: 'Pending' | 'Confirmed' | 'Completed';
  createdAt: string;
}

export interface Testimonial {
  id: string;
  name: string;
  photo: string;
  rating: number;
  review: string;
  visitDate: string;
  tag: string;
}

export interface Chef {
  id: string;
  name: string;
  role: string;
  photo: string;
  experience: string;
  awards: string[];
  signatureDishes: string[];
  bio: string;
  socials: {
    instagram?: string;
    twitter?: string;
    facebook?: string;
  };
}

export interface GalleryItem {
  id: string;
  url: string;
  title: string;
  category: 'Restaurant Interior' | 'Food' | 'Drinks' | 'Desserts' | 'Events' | 'Kitchen';
  description?: string;
}

export interface CartItem {
  dish: Dish;
  quantity: number;
  selectedSpice?: number;
  notes?: string;
}

export interface UserSession {
  id: string;
  name: string;
  email: string;
  role: 'customer' | 'admin';
}
