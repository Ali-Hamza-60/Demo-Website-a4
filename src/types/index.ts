export interface Product {
  id: string;
  name: string;
  brand: string;
  series: string[];
  models: string[];
  category: ProductCategory;
  price: number;
  originalPrice?: number;
  image: string;
  images: string[];
  rating: number;
  reviewCount: number;
  badge?: string;
  inStock: boolean;
  description: string;
  shortDescription: string;
  specs: Record<string, string>;
  compatibility: string[];
  featured: boolean;
  isNew?: boolean;
  isBestseller?: boolean;
}

export type ProductCategory =
  | 'Laptop'
  | 'Battery'
  | 'Keyboard'
  | 'SSD'
  | 'RAM'
  | 'Screen'
  | 'Charger'
  | 'Cooling Fan'
  | 'Motherboard'
  | 'Touchpad';

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface FilterState {
  brand: string;
  series: string;
  model: string;
  category: string;
  priceRange: [number, number];
  sortBy: string;
}

export interface BrandData {
  name: string;
  series: SeriesData[];
}

export interface SeriesData {
  name: string;
  models: string[];
}
