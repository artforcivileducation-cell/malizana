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

  return {
    track,
    trackOnboardingViewed,
    trackOnboardingSkipped,
    trackLanguageSelected,
    trackSignUpStarted,
    trackOtpSent,
    trackOtpVerified,
    trackLoginSuccess,
  };
};