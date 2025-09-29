import { useState, useCallback, useEffect } from 'react';
import { Trip, SearchFilters, SearchSuggestion } from '@/types/trip';
import { useAnalytics } from '@/hooks/useAnalytics';

// Mock data for prototype
const mockTrips: Trip[] = [
  {
    id: 'trip_9a1f2b',
    slug: '3-day-maasai-mara-safari',
    title: '3-Day Maasai Mara Safari',
    subtitle: 'Classic wildlife safari with professional guide',
    currency: 'KES',
    price_per_person: 35000,
    price_currency: 'KES',
    price_breakdown: {
      base: 30000,
      park_fees: 3000,
      transport: 1500,
      taxes: 500,
    },
    duration_days: 3,
    group_size_max: 6,
    group_size_min: 1,
    private_option: true,
    images: [
      {
        url: 'https://images.pexels.com/photos/1591373/pexels-photo-1591373.jpeg?auto=compress&cs=tinysrgb&w=800',
        w: 1600,
        h: 900,
      },
    ],
    location: {
      region: 'Maasai Mara',
      country: 'Kenya',
      lat: -1.4061,
      lng: 35.0305,
    },
    tags: ['safari', 'wildlife', 'family', 'budget'],
    highlights: ['Park fees included', 'Pickup from Nairobi', '2 nights lodging'],
    host: {
      id: 'host_55c3',
      name: 'John Mwangi',
      rating: 4.9,
      verified: true,
      avatar: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=150',
    },
    rating_avg: 4.8,
    rating_count: 142,
    cancellation_policy: {
      type: 'moderate',
      refund_percent: 80,
      cutoff_hours: 72,
    },
    availability: {
      calendar_token: 'abc123',
    },
    created_at: '2025-09-01T09:00:00Z',
    updated_at: '2025-09-21T08:00:00Z',
    status: 'published',
  },
  {
    id: 'trip_8b2c3d',
    slug: 'diani-beach-getaway',
    title: 'Diani Beach Paradise',
    subtitle: 'Relaxing beach holiday with water sports',
    currency: 'KES',
    price_per_person: 18000,
    price_currency: 'KES',
    price_breakdown: {
      base: 15000,
      park_fees: 0,
      transport: 2000,
      taxes: 1000,
    },
    duration_days: 2,
    group_size_max: 8,
    group_size_min: 2,
    private_option: false,
    images: [
      {
        url: 'https://images.pexels.com/photos/1320684/pexels-photo-1320684.jpeg?auto=compress&cs=tinysrgb&w=800',
        w: 1600,
        h: 900,
      },
    ],
    location: {
      region: 'Diani Beach',
      country: 'Kenya',
      lat: -4.3297,
      lng: 39.5772,
    },
    tags: ['beach', 'relaxation', 'water-sports', 'weekend'],
    highlights: ['Beachfront accommodation', 'Water sports included', 'Sunset cruise'],
    host: {
      id: 'host_66d4',
      name: 'Sarah Kimani',
      rating: 4.7,
      verified: true,
      avatar: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=150',
    },
    rating_avg: 4.6,
    rating_count: 89,
    cancellation_policy: {
      type: 'flexible',
      refund_percent: 100,
      cutoff_hours: 24,
    },
    availability: {
      calendar_token: 'def456',
    },
    created_at: '2025-08-15T10:00:00Z',
    updated_at: '2025-09-20T14:30:00Z',
    status: 'published',
  },
];

const mockSuggestions: SearchSuggestion[] = [
  { id: '1', text: 'Maasai Mara', type: 'location', icon: '📍', result_count: 24 },
  { id: '2', text: 'Safari', type: 'trip_type', icon: '🦁', result_count: 18 },
  { id: '3', text: 'Beach', type: 'trip_type', icon: '🏖️', result_count: 12 },
  { id: '4', text: 'Diani Beach', type: 'recent', icon: '🔍', result_count: 8 },
];

export const useSearch = () => {
  const [trips, setTrips] = useState<Trip[]>([]);
  const [suggestions, setSuggestions] = useState<SearchSuggestion[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [hasMore, setHasMore] = useState(true);
  const { track } = useAnalytics();

  const searchTrips = useCallback(async (filters: SearchFilters) => {
    setLoading(true);
    setError(null);
    
    track('malizana.search_query', { query: filters.query, filters });

    // Simulate API call
    setTimeout(() => {
      let filteredTrips = [...mockTrips];

      if (filters.query) {
        filteredTrips = filteredTrips.filter(trip =>
          trip.title.toLowerCase().includes(filters.query!.toLowerCase()) ||
          trip.location.region.toLowerCase().includes(filters.query!.toLowerCase()) ||
          trip.tags.some(tag => tag.toLowerCase().includes(filters.query!.toLowerCase()))
        );
      }

      if (filters.category) {
        filteredTrips = filteredTrips.filter(trip =>
          trip.tags.includes(filters.category!)
        );
      }

      if (filters.min_price) {
        filteredTrips = filteredTrips.filter(trip => trip.price_per_person >= filters.min_price!);
      }

      if (filters.max_price) {
        filteredTrips = filteredTrips.filter(trip => trip.price_per_person <= filters.max_price!);
      }

      if (filters.duration_min) {
        filteredTrips = filteredTrips.filter(trip => trip.duration_days >= filters.duration_min!);
      }

      if (filters.duration_max) {
        filteredTrips = filteredTrips.filter(trip => trip.duration_days <= filters.duration_max!);
      }

      // Sort results
      switch (filters.sort) {
        case 'price_low':
          filteredTrips.sort((a, b) => a.price_per_person - b.price_per_person);
          break;
        case 'price_high':
          filteredTrips.sort((a, b) => b.price_per_person - a.price_per_person);
          break;
        case 'rating':
          filteredTrips.sort((a, b) => b.rating_avg - a.rating_avg);
          break;
        default:
          // Keep relevance order
          break;
      }

      setTrips(filteredTrips);
      setHasMore(false); // For prototype, no pagination
      setLoading(false);
    }, 800);
  }, [track]);

  const getSuggestions = useCallback(async (query: string) => {
    if (!query.trim()) {
      setSuggestions(mockSuggestions.filter(s => s.type === 'recent' || s.type === 'popular'));
      return;
    }

    // Simulate API call
    setTimeout(() => {
      const filtered = mockSuggestions.filter(suggestion =>
        suggestion.text.toLowerCase().includes(query.toLowerCase())
      );
      setSuggestions(filtered);
    }, 250);
  }, []);

  const clearSearch = useCallback(() => {
    setTrips([]);
    setSuggestions([]);
    setError(null);
  }, []);

  return {
    trips,
    suggestions,
    loading,
    error,
    hasMore,
    searchTrips,
    getSuggestions,
    clearSearch,
  };
};