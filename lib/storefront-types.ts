export type ProductCategory =
  | 'Vodka'
  | 'Whiskey'
  | 'Beer'
  | 'Wine'
  | 'Gin'
  | 'Tequila'
  | 'Rum'
  | 'Tequila & Rum'
  | 'Soju'
  | 'Cognac'
  | 'Liqueur'
  | 'Mixers';

export interface Product {
  id: string;
  name: string;
  brand: string;
  category: ProductCategory | string;
  abv: number;
  volume: string;
  origin: string;
  price: number;
  originalPrice?: number;
  badge?: 'Best Seller' | 'Rare Vintage' | 'Promo' | 'Staff Pick' | 'New' | string;
  rating: number;
  reviewCount: number;
  image: string;
  tasteNotes: string[];
  servingTemp: string;
  description: string;
  inStock: boolean;
  stockCount: number;
  weightGrams?: number;
  slug: string;
}

export interface CartItem {
  id: string;
  product: Product;
  quantity: number;
  notes?: string;
}

export interface Testimonial {
  id: string;
  name: string;
  city: string;
  rating: number;
  date: string;
  comment: string;
  productName: string;
  verified: boolean;
}

export interface FilterState {
  category: string;
  brand: string;
  origin: string;
  searchQuery: string;
  sortBy: 'popular' | 'price-asc' | 'price-desc' | 'abv-desc' | 'abv-asc' | 'rating' | 'name-asc' | 'name-desc';
  minAbv: number;
  maxAbv: number;
  minPrice: number;
  maxPrice: number;
  inStockOnly: boolean;
}

export interface ShippingDestination {
  id: number;
  label: string;
  province_name: string;
  city_name: string;
  district_name: string;
  subdistrict_name: string;
  zip_code: string;
}

export interface ShippingCostOption {
  name: string;
  code: string;
  service: string;
  description: string;
  cost: number;
  etd: string;
}

export interface CheckoutPayload {
  name: string;
  phone: string;
  address: string;
  city: string;
  destinationId: number | null;
  destinationLabel: string;
  courier: string;
  courierService: string;
  courierDescription: string;
  etd: string;
  shippingCost: number;
  paymentMethod: string;
  notes?: string;
  promoCode?: string | null;
  discount?: number;
}
