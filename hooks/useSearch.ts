import { useState, useCallback } from 'react';
import { Trip, SearchFilters, SearchSuggestion } from '@/types/trip';
import { useAnalytics } from '@/hooks/useAnalytics';
import { supabase } from '@/lib/supabase';

const mockSuggestions: SearchSuggestion[] = [
  { id: '1', text: 'Maasai Mara', type: 'location', icon: '📍', result_count: 24 },
  { id: '2', text: 'Safari', type: 'trip_type', icon: '🦁', result_count: 18 },
  { id: '3', text: 'Beach', type: 'trip_type', icon: '🏖️', result_count: 12 },
  { id: '4', text: 'Kilimanjaro', type: 'location', icon: '🏔️', result_count: 15 },
  { id: '5', text: 'Zanzibar', type: 'location', icon: '🏝️', result_count: 10 },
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

    try {
      let query = supabase
        .from('trips')
        .select(`
          *,
          host:hosts(id, name, avatar, rating, verified)
        `)
        .eq('status', 'published');

      if (filters.query) {
        query = query.or(`title.ilike.%${filters.query}%,subtitle.ilike.%${filters.query}%,location->>region.ilike.%${filters.query}%`);
      }

      if (filters.tags && filters.tags.length > 0) {
        query = query.contains('tags', filters.tags);
      }

      if (filters.min_price) {
        query = query.gte('price_per_person', filters.min_price);
      }

      if (filters.max_price) {
        query = query.lte('price_per_person', filters.max_price);
      }

      if (filters.duration_min) {
        query = query.gte('duration_days', filters.duration_min);
      }

      if (filters.duration_max) {
        query = query.lte('duration_days', filters.duration_max);
      }

      if (filters.private_only) {
        query = query.eq('private_option', true);
      }

      if (filters.min_rating) {
        query = query.gte('rating_avg', filters.min_rating);
      }

      switch (filters.sort) {
        case 'price_low':
          query = query.order('price_per_person', { ascending: true });
          break;
        case 'price_high':
          query = query.order('price_per_person', { ascending: false });
          break;
        case 'rating':
          query = query.order('rating_avg', { ascending: false });
          break;
        case 'popularity':
          query = query.order('rating_count', { ascending: false });
          break;
        default:
          query = query.order('created_at', { ascending: false });
          break;
      }

      const page = filters.page || 1;
      const perPage = filters.per_page || 20;
      const start = (page - 1) * perPage;
      const end = start + perPage - 1;
      query = query.range(start, end);

      const { data, error: queryError } = await query;

      if (queryError) throw queryError;

      const transformedTrips: Trip[] = (data || []).map((trip: any) => ({
        ...trip,
        price_currency: trip.currency,
        availability: {
          calendar_token: trip.availability_calendar_token || '',
        },
        cancellation_policy: trip.cancellation_policy || {
          type: 'moderate',
          refund_percent: 80,
          cutoff_hours: 72,
        },
        host: trip.host || {
          id: '',
          name: 'Unknown',
          rating: 0,
          verified: false,
          avatar: '',
        },
      }));

      setTrips(transformedTrips);
      setHasMore(transformedTrips.length === perPage);
      setLoading(false);
    } catch (err) {
      console.error('Search error:', err);
      setError(err instanceof Error ? err.message : 'Failed to search trips');
      setLoading(false);
    }
  }, [track]);

  const getSuggestions = useCallback(async (query: string) => {
    if (!query.trim()) {
      setSuggestions(mockSuggestions.filter(s => s.type === 'recent' || s.type === 'popular'));
      return;
    }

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
