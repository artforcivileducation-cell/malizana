import React, { useState } from 'react';
import { View, Text, StyleSheet, SafeAreaView, TouchableOpacity, KeyboardAvoidingView, Platform } from 'react-native';
import { useRouter } from 'expo-router';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { CountryCodeSelector } from '@/components/ui/CountryCodeSelector';
import { AvatarUpload } from '@/components/ui/AvatarUpload';
import { Toast } from '@/components/ui/Toast';
import { Colors, Typography, Spacing } from '@/constants/design-tokens';
import { countries } from '@/constants/countries';
import { useLanguage } from '@/contexts/LanguageContext';
import { useAnalytics } from '@/hooks/useAnalytics';
import { useToast } from '@/hooks/useToast';
import { Country } from '@/types';

export default function SignupScreen() {
  const router = useRouter();
  const { t } = useLanguage();
  const { trackSignUpStarted, trackOtpSent } = useAnalytics();
  const { toasts, hideToast, showSuccess } = useToast();
  const [selectedCountry, setSelectedCountry] = useState<Country>(countries[0]);
  const [formData, setFormData] = useState({
    fullName: '',
    phoneNumber: '',
    email: '',
    profilePhoto: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!formData.fullName.trim()) {
      newErrors.fullName = t('language') === 'en' ? 'Full name is required' : 'Jina kamili linahitajika';
    }

    if (!formData.phoneNumber.trim()) {
      newErrors.phoneNumber = t('language') === 'en' ? 'Phone number is required' : 'Nambari ya simu inahitajika';
    } else {
      const cleaned = formData.phoneNumber.replace(/\D/g, '');
      if (cleaned.length < 9) {
        newErrors.phoneNumber = t('login.invalidPhone');
      }
    }

    if (formData.email && !/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = t('language') === 'en' ? 'Invalid email address' : 'Anwani ya barua pepe si sahihi';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleCreateAccount = async () => {
    if (!validateForm()) return;

    setLoading(true);
    trackSignUpStarted('phone');
    trackOtpSent(selectedCountry.dialCode, formData.phoneNumber.slice(-4));
    
    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      router.push('/otp-verification');
    }, 1500);
  };

  const handleSocialSignup = (provider: string) => {
    trackSignUpStarted(provider as 'google' | 'apple');
    showSuccess(`Signing up with ${provider}...`);
    // Simulate auto-skip OTP for social login
    setTimeout(() => {
      router.push('/(tabs)');
    }, 1500);
  };

  const updateFormData = (key: string, value: string) => {
    setFormData(prev => ({ ...prev, [key]: value }));
    if (errors[key]) {
      setErrors(prev => ({ ...prev, [key]: '' }));
    }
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
            <TouchableOpacity 
              style={styles.backButton}
              onPress={() => router.back()}
              accessibilityLabel="Go back"
              accessibilityRole="button">
              <Text style={styles.backText}>←</Text>
            </TouchableOpacity>
            <Text style={styles.title}>
              {t('signup.title')}
            </Text>
          </View>

          <View style={styles.form}>
            <AvatarUpload
              placeholder={t('signup.uploadPhoto')}
              onImageSelect={(uri) => updateFormData('profilePhoto', uri)}
            />

            <Input
              label={t('signup.fullName')}
              placeholder={t('signup.fullName')}
              value={formData.fullName}
              onChangeText={(text) => updateFormData('fullName', text)}
              error={errors.fullName}
              autoCapitalize="words"
            />

            <View style={styles.phoneInputContainer}>
              <CountryCodeSelector
                selectedCountry={selectedCountry}
                onSelect={setSelectedCountry}
              />
              <View style={styles.phoneInputWrapper}>
                <Input
                  placeholder={t('login.phonePlaceholder')}
                  value={formData.phoneNumber}
                  onChangeText={(text) => updateFormData('phoneNumber', text)}
                  keyboardType="phone-pad"
                  error={errors.phoneNumber}
                />
              </View>
            </View>

            <Input
              label={t('signup.email')}
              placeholder={t('signup.email')}
              value={formData.email}
              onChangeText={(text) => updateFormData('email', text)}
              keyboardType="email-address"
              autoCapitalize="none"
              error={errors.email}
            />

            <Button
              title={t('signup.createAccount')}
              onPress={handleCreateAccount}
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
                onPress={() => handleSocialSignup('google')}
                variant="ghost"
                fullWidth
              />
              
              {Platform.OS === 'ios' && (
                <Button
                  title={t('login.continueWithApple')}
                  onPress={() => handleSocialSignup('apple')}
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
              style={styles.loginLink}
              onPress={() => router.push('/login')}
              accessibilityLabel="Go to login"
              accessibilityRole="button">
              <Text style={styles.loginText}>
                {t('language') === 'en' ? 'Already have an account? Log in' : 'Tayari una akaunti? Ingia'}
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
    flexDirection: 'row',
    alignItems: 'center',
    paddingTop: Spacing.xxxl,
    paddingBottom: Spacing.xl,
  },
  backButton: {
    padding: Spacing.sm,
    marginRight: Spacing.md,
  },
  backText: {
    fontSize: 24,
    color: Colors.neutral.text.primary,
  },
  title: {
    ...Typography.h2,
    color: Colors.neutral.text.primary,
    flex: 1,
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
  loginLink: {
    alignItems: 'center',
    paddingVertical: Spacing.sm,
  },
  loginText: {
    ...Typography.body,
    color: Colors.primary.main,
    fontWeight: '600',
  },
});