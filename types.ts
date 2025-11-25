export interface Coordinates {
  lat: number;
  lng: number;
}

export interface Restaurant {
  id: string;
  name: string;
  category: string;
  rating: number;
  reviewCount: number;
  distanceKm: number;
  cheapestMealPrice: number; // The core value prop: specific price of cheapest meal
  cheapestMealName: string;
  imageUrl: string;
  isOpen: boolean;
  address: string;
}

export enum SortOption {
  PRICE_ASC = 'PRICE_ASC',
  DISTANCE_ASC = 'DISTANCE_ASC',
  RATING_DESC = 'RATING_DESC'
}

export interface ApiResponse {
  data: Restaurant[];
  userLocation: Coordinates;
}