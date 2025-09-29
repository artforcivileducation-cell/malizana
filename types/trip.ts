export interface Trip {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  currency: 'KES' | 'TZS' | 'USD';
  price_per_person: number;
  price_currency: string;
  price_breakdown: {
    base: number;
    park_fees: number;
    transport: number;
    taxes: number;
  };
  duration_days: number;
  group_size_max: number;
  group_size_min: number;
  private_option: boolean;
  images: Array<{
    url: string;
    w: number;
    h: number;
  }>;
  location: {
    region: string;
    country: string;
    lat: number;
    lng: number;
  };
  tags: string[];
  highlights: string[];
  host: {
    id: string;
    name: string;
    rating: number;
    verified: boolean;
    avatar: string;
  };
  rating_avg: number;
  rating_count: number;
  cancellation_policy: {
    type: 'flexible' | 'moderate' | 'strict';
    refund_percent: number;
    cutoff_hours: number;
  };
  availability: {
    calendar_token: string;
  };
  created_at: string;
  updated_at: string;
  status: 'published' | 'draft' | 'archived';
}

export interface SearchFilters {
  query?: string;
  category?: string;
  lat?: number;
  lng?: number;
  radius_km?: number;
  min_price?: number;
  max_price?: number;
  duration_min?: number;
  duration_max?: number;
  sort?: 'relevance' | 'price_low' | 'price_high' | 'rating' | 'popularity';
  page?: number;
  per_page?: number;
  tags?: string[];
  private_only?: boolean;
  group_only?: boolean;
  min_rating?: number;
}

export interface SearchSuggestion {
  id: string;
  text: string;
  type: 'location' | 'trip_type' | 'recent' | 'popular';
  icon: string;
  result_count?: number;
}

export interface AvailabilitySlot {
  date: string;
  available: boolean;
  seats_remaining: number;
  price_per_person: number;
}

export interface ReservationHold {
  hold_id: string;
  trip_id: string;
  date: string;
  seats: number;
  expires_at: string;
  price_total: number;
}

export interface Category {
  id: string;
  name: string;
  name_sw: string;
  icon: string;
  image_url: string;
  description: string;
  trip_count: number;
}