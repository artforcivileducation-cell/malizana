import React, { useState } from 'react';
import { View, Text, StyleSheet, SafeAreaView, TouchableOpacity, KeyboardAvoidingView, Platform } from 'react-native';
import { useRouter } from 'expo-router';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { CountryCodeSelector } from '@/components/ui/CountryCodeSelector';
import { Colors, Typography, Spacing } from '@/constants/design-tokens';
import { countries, formatPhoneNumber } from '@/constants/countries';
import { useLanguage } from '@/contexts/LanguageContext';
import { useAnalytics } from '@/hooks/useAnalytics';
import { useToast } from '@/hooks/useToast';
import { Toast } from '@/components/ui/Toast';
import { Country } from '@/types';

export default function LoginScreen() {
  const router = useRouter();
  const { t } = useLanguage();
  const { trackSignUpStarted, trackOtpSent } = useAnalytics();
  const { toasts, hideToast, showError } = useToast();
  const [selectedCountry, setSelectedCountry] = useState<Country>(countries[0]); // Default to Kenya
  const [phoneNumber, setPhoneNumber] = useState('');
  const [phoneError, setPhoneError] = useState('');
  const [loading, setLoading] = useState(false);
  const [showEmailOption, setShowEmailOption] = useState(false);

  const validatePhone = (phone: string): boolean => {
    const cleaned = phone.replace(/\D/g, '');
    
    switch (selectedCountry.dialCode) {
      case '+254': // Kenya
        return cleaned.length === 9;
      case '+255': // Tanzania
        return cleaned.length === 9;
      default:
        return cleaned.length >= 9;
    }
  };

  const handleSendCode = async () => {
    setPhoneError('');
    
    if (!validatePhone(phoneNumber)) {
      setPhoneError(t('login.invalidPhone'));
      return;
    }

    setLoading(true);
    trackSignUpStarted('phone');
    trackOtpSent(selectedCountry.dialCode, phoneNumber.slice(-4));
    
    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      // Simulate existing user check
      if (phoneNumber === '712345678') {
        setShowEmailOption(true);
      } else {
        router.push('/otp-verification');
      }
    }, 1500);
  };

  const handleSocialLogin = (provider: string) => {
    trackSignUpStarted(provider as 'google' | 'apple');
    // Simulate social login
    setTimeout(() => {
      router.push('/(tabs)');
    }, 1000);
  };

  return (
    <SafeAreaView style={styles.container}>
      {toasts.map(toast => (
        <Toast key={toast.id} message={toast} onHide={hideToast} />
      ))}
      <KeyboardAvoidingView 
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.keyboardView}>
        <View style={styles.content}>
          <View style={styles.header}>
            <Text style={styles.title}>
              {t('login.title')}
            </Text>
          </View>

          <View style={styles.form}>
            <View style={styles.phoneInputContainer}>
              <CountryCodeSelector
                selectedCountry={selectedCountry}
                onSelect={setSelectedCountry}
              />
              <View style={styles.phoneInputWrapper}>
                <Input
                  placeholder={t('login.phonePlaceholder')}
                  value={phoneNumber}
                  onChangeText={(text) => {
                    setPhoneNumber(text);
                    if (phoneError) setPhoneError('');
                    setShowEmailOption(false);
                  }}
                  keyboardType="phone-pad"
                  error={phoneError}
                />
              </View>
            </View>

            {showEmailOption && (
              <TouchableOpacity 
                style={styles.emailOption}
                onPress={() => showError(t('login.loginWithEmail'))}
                accessibilityLabel={t('login.loginWithEmail')}
                accessibilityRole="button">
                <Text style={styles.emailOptionText}>
                  {t('login.loginWithEmail')}
                </Text>
              </TouchableOpacity>
            )}

            <Button
              title={t('login.sendCode')}
              onPress={handleSendCode}
              loading={loading}
              fullWidth
            />

            <View style={styles.divider}>
              <View style={styles.dividerLine} />
              <Text style={styles.dividerText}>
                {t('login.orContinueWith')}
              </Text>
              <View style={styles.dividerLine} />
            </View>

            <View style={styles.socialButtons}>
              <Button
                title={t('login.continueWithGoogle')}
                onPress={() => handleSocialLogin('google')}
                variant="ghost"
                fullWidth
              />
              
              {Platform.OS === 'ios' && (
                <Button
                  title={t('login.continueWithApple')}
                  onPress={() => handleSocialLogin('apple')}
                  variant="ghost"
                  fullWidth
                />
              )}
            </View>
          </View>

          <View style={styles.footer}>
            <Text style={styles.legalText}>
              {t('login.legal')}
            </Text>
            
            <TouchableOpacity
              style={styles.signupLink}
              onPress={() => router.push('/signup')}
              accessibilityLabel="Sign up for new account"
              accessibilityRole="button">
              <Text style={styles.signupText}>
                {t('language') === 'en' ? "Don't have an account? Sign up" : "Huna akaunti? Jisajili"}
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.neutral.background,
  },
  keyboardView: {
    flex: 1,
  },
  content: {
    flex: 1,
    paddingHorizontal: Spacing.md,
  },
  header: {
    paddingTop: Spacing.xxxl,
    paddingBottom: Spacing.xl,
  },
  title: {
    ...Typography.h1,
    color: Colors.neutral.text.primary,
    textAlign: 'center',
  },
  form: {
    flex: 1,
  },
  phoneInputContainer: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: Spacing.lg,
  },
  phoneInputWrapper: {
    flex: 1,
  },
  divider: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: Spacing.xl,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: Colors.neutral.text.muted,
  },
  dividerText: {
    ...Typography.body,
    color: Colors.neutral.text.secondary,
    paddingHorizontal: Spacing.md,
  },
  socialButtons: {
    gap: Spacing.md,
  },
  emailOption: {
    alignItems: 'center',
    paddingVertical: Spacing.sm,
    marginBottom: Spacing.md,
  },
  emailOptionText: {
    ...Typography.body,
    color: Colors.primary.main,
    fontWeight: '600',
    textDecorationLine: 'underline',
  },
  footer: {
    paddingVertical: Spacing.lg,
  },
  legalText: {
    ...Typography.caption,
    color: Colors.neutral.text.secondary,
    textAlign: 'center',
    lineHeight: 16,
    marginBottom: Spacing.md,
  },
  signupLink: {
    alignItems: 'center',
    paddingVertical: Spacing.sm,
  },
  signupText: {
    ...Typography.body,
    color: Colors.primary.main,
    fontWeight: '600',
  },
});