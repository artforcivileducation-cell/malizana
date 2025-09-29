import { useCallback } from 'react';

interface AnalyticsEvent {
  event: string;
  properties?: Record<string, any>;
}

export const useAnalytics = () => {
  const track = useCallback((event: string, properties?: Record<string, any>) => {
    // In a real app, this would send to analytics service
    console.log('Analytics Event:', { event, properties, timestamp: new Date().toISOString() });
  }, []);

  const trackOnboardingViewed = useCallback((slideIndex: number) => {
    track('onboarding_viewed', { slide_index: slideIndex });
  }, [track]);

  const trackOnboardingSkipped = useCallback((userId?: string) => {
    track('onboarding_skipped', { user_id: userId });
  }, [track]);

  const trackLanguageSelected = useCallback((languageCode: string) => {
    track('language_selected', { language_code: languageCode });
  }, [track]);

  const trackSignUpStarted = useCallback((method: 'phone' | 'google' | 'apple') => {
    track('sign_up_started', { method });
  }, [track]);

  const trackOtpSent = useCallback((phoneCountry: string, phoneLast4: string) => {
    track('otp_sent', { phone_country: phoneCountry, phone_last4: phoneLast4 });
  }, [track]);

  const trackOtpVerified = useCallback((success: boolean, method: string) => {
    track('otp_verified', { success, method });
  }, [track]);

  const trackLoginSuccess = useCallback((userId: string) => {
    track('login_success', { user_id: userId });
  }, [track]);

  // Discovery & Listings Analytics
  const trackHomeView = useCallback(() => {
    track('malizana.home_view');
  }, [track]);

  const trackSearchQuery = useCallback((query: string, source: string) => {
    track('malizana.search_query', { query, source });
  }, [track]);

  const trackSuggestionSelect = useCallback((term: string) => {
    track('malizana.suggestion_select', { term });
  }, [track]);

  const trackCategorySelect = useCallback((categoryId: string) => {
    track('malizana.category_select', { category_id: categoryId });
  }, [track]);

  const trackResultsPageView = useCallback((page: number, filters: any) => {
    track('malizana.results_page_view', { page, filters });
  }, [track]);

  const trackTripCardTap = useCallback((tripId: string, position: number) => {
    track('malizana.trip_card_tap', { trip_id: tripId, position });
  }, [track]);

  const trackTripDetailView = useCallback((tripId: string) => {
    track('malizana.trip_detail_view', { trip_id: tripId });
  }, [track]);

  const trackAvailabilityCheck = useCallback((tripId: string, date: string) => {
    track('malizana.availability_check', { trip_id: tripId, date });
  }, [track]);

  const trackTripSaved = useCallback((tripId: string) => {
    track('malizana.trip_saved', { trip_id: tripId });
  }, [track]);

  const trackFilterApplied = useCallback((filtersSnapshot: any) => {
    track('malizana.filter_applied', { filters_snapshot: filtersSnapshot });
  }, [track]);

  const trackMapMarkerTap = useCallback((tripId: string) => {
    track('malizana.map_marker_tap', { trip_id: tripId });
  }, [track]);

  return {
    track,
    trackOnboardingViewed,
    trackOnboardingSkipped,
    trackLanguageSelected,
    trackSignUpStarted,
    trackOtpSent,
    trackOtpVerified,
    trackLoginSuccess,
    trackHomeView,
    trackSearchQuery,
    trackSuggestionSelect,
    trackCategorySelect,
    trackResultsPageView,
    trackTripCardTap,
    trackTripDetailView,
    trackAvailabilityCheck,
    trackTripSaved,
    trackFilterApplied,
    trackMapMarkerTap,
  };
};