export type BookCategory =
  | 'All'
  | 'Fiction'
  | 'Non-Fiction'
  | 'Technology & Coding'
  | 'Science Fiction & Fantasy'
  | 'Self-Help & Growth'
  | 'Business & Finance'
  | 'Mystery & Thriller'
  | 'Biography & Memoir'
  | 'Philosophy & Psychology';

export type BookFormat = 'Hardcover' | 'Paperback' | 'E-Book' | 'Audiobook';

export interface BookReview {
  id: string;
  userName: string;
  userAvatar?: string;
  rating: number;
  date: string;
  title: string;
  comment: string;
  verifiedPurchase: boolean;
}

export interface Book {
  id: string;
  title: string;
  author: string;
  authorBio?: string;
  category: BookCategory;
  price: number;
  originalPrice?: number;
  rating: number;
  reviewCount: number;
  coverImage: string;
  description: string;
  fullSynopsis?: string;
  pages: number;
  publisher: string;
  publishedYear: number;
  isbn: string;
  language: string;
  formats: {
    format: BookFormat;
    price: number;
    inStock: boolean;
  }[];
  inStock: boolean;
  stockCount: number;
  featured?: boolean;
  bestseller?: boolean;
  newRelease?: boolean;
  trending?: boolean;
  discountPercentage?: number;
  tags: string[];
  reviews?: BookReview[];
}

export interface CartItem {
  book: Book;
  format: BookFormat;
  price: number;
  quantity: number;
}

export interface WishlistItem {
  book: Book;
  addedAt: string;
}

export interface PromoCode {
  code: string;
  discountType: 'percentage' | 'fixed';
  discountValue: number;
  minSpend?: number;
  description: string;
}

export interface FilterOptions {
  category: BookCategory;
  format: BookFormat | 'All';
  priceRange: [number, number];
  minRating: number;
  sortBy: 'featured' | 'price-low-to-high' | 'price-high-to-low' | 'rating' | 'newest' | 'discount';
  inStockOnly: boolean;
  searchQuery: string;
}

export interface ShippingAddress {
  fullName: string;
  email: string;
  phone: string;
  addressLine1: string;
  addressLine2?: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
}

export interface Order {
  id: string;
  orderNumber: string;
  date: string;
  items: CartItem[];
  shippingAddress: ShippingAddress;
  shippingMethod: 'standard' | 'express' | 'overnight';
  shippingCost: number;
  paymentMethod: 'card' | 'paypal' | 'apple-pay' | 'cod';
  subtotal: number;
  discountAmount: number;
  promoCodeApplied?: string;
  tax: number;
  total: number;
  status: 'processing' | 'shipped' | 'delivered';
  estimatedDelivery: string;
}

export type ActivePage = 'home' | 'shop' | 'book-details' | 'cart' | 'checkout' | 'wishlist' | 'order-confirmation' | 'about';
