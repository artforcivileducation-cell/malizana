import React, { useState } from 'react';
import { View, Text, StyleSheet, SafeAreaView, TouchableOpacity, KeyboardAvoidingView, Platform } from 'react-native';
import { useRouter } from 'expo-router';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { CountryCodeSelector } from '@/components/ui/CountryCodeSelector';
import { Colors, Typography, Spacing } from '@/constants/design-tokens';
import { countries, formatPhoneNumber } from '@/constants/countries';
import { copy } from '@/constants/copy';
import { Country } from '@/types';

export default function LoginScreen() {
  const router = useRouter();
  const [language] = useState<'en' | 'sw'>('en');
  const [selectedCountry, setSelectedCountry] = useState<Country>(countries[0]); // Default to Kenya
  const [phoneNumber, setPhoneNumber] = useState('');
  const [phoneError, setPhoneError] = useState('');
  const [loading, setLoading] = useState(false);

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
      setPhoneError(copy.login.invalidPhone[language]);
      return;
    }

    setLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      router.push('/otp-verification');
    }, 1500);
  };

  const handleSocialLogin = (provider: string) => {
    // In real app, implement social login
    console.log(`Login with ${provider}`);
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView 
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.keyboardView}>
        <View style={styles.content}>
          <View style={styles.header}>
            <Text style={styles.title}>
              {copy.login.title[language]}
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
                  placeholder={copy.login.phonePlaceholder[language]}
                  value={phoneNumber}
                  onChangeText={(text) => {
                    setPhoneNumber(text);
                    if (phoneError) setPhoneError('');
                  }}
                  keyboardType="phone-pad"
                  error={phoneError}
                />
              </View>
            </View>

            <Button
              title={copy.login.sendCode[language]}
              onPress={handleSendCode}
              loading={loading}
              fullWidth
            />

            <View style={styles.divider}>
              <View style={styles.dividerLine} />
              <Text style={styles.dividerText}>
                {copy.login.orContinueWith[language]}
              </Text>
              <View style={styles.dividerLine} />
            </View>

            <View style={styles.socialButtons}>
              <Button
                title={copy.login.continueWithGoogle[language]}
                onPress={() => handleSocialLogin('google')}
                variant="ghost"
                fullWidth
              />
              
              {Platform.OS === 'ios' && (
                <Button
                  title={copy.login.continueWithApple[language]}
                  onPress={() => handleSocialLogin('apple')}
                  variant="ghost"
                  fullWidth
                />
              )}
            </View>
          </View>

          <View style={styles.footer}>
            <Text style={styles.legalText}>
              {copy.login.legal[language]}
            </Text>
            
            <TouchableOpacity
              style={styles.signupLink}
              onPress={() => router.push('/signup')}>
              <Text style={styles.signupText}>
                {language === 'en' ? "Don't have an account? Sign up" : "Huna akaunti? Jisajili"}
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