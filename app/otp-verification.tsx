import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, SafeAreaView, TouchableOpacity, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { Button } from '@/components/ui/Button';
import { OTPInput } from '@/components/ui/OTPInput';
import { Colors, Typography, Spacing } from '@/constants/design-tokens';
import { copy } from '@/constants/copy';
import Animated, { FadeInUp, SlideInUp } from 'react-native-reanimated';

export default function OTPVerificationScreen() {
  const router = useRouter();
  const [language] = useState<'en' | 'sw'>('en');
  const [otpCode, setOtpCode] = useState('');
  const [phoneNumber] = useState('+254 712 345 678'); // Mock phone number
  const [resendCountdown, setResendCountdown] = useState(60);
  const [canResend, setCanResend] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const timer = setInterval(() => {
      setResendCountdown((prev) => {
        if (prev <= 1) {
          setCanResend(true);
          clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formatCountdown = (seconds: number): string => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleVerify = async () => {
    if (otpCode.length !== 6) {
      setError(copy.otp.incorrectCode[language]);
      return;
    }

    setLoading(true);
    setError('');

    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      
      if (otpCode === '123456') {
        // Success animation and navigation
        showSuccessAnimation();
        setTimeout(() => {
          router.replace('/(tabs)');
        }, 1500);
      } else {
        setError(copy.otp.incorrectCode[language]);
      }
    }, 1500);
  };

  const showSuccessAnimation = () => {
    // In a real app, you'd use a proper success animation library
    Alert.alert(
      'Success!',
      'Phone number verified successfully',
      [{ text: 'OK', style: 'default' }]
    );
  };

  const handleResendCode = () => {
    if (!canResend) return;

    setCanResend(false);
    setResendCountdown(60);
    setError('');
    setOtpCode('');

    // Restart countdown
    const timer = setInterval(() => {
      setResendCountdown((prev) => {
        if (prev <= 1) {
          setCanResend(true);
          clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <TouchableOpacity 
          style={styles.backButton}
          onPress={() => router.back()}>
          <Text style={styles.backText}>←</Text>
        </TouchableOpacity>

        <Animated.View 
          entering={FadeInUp.delay(200)}
          style={styles.header}>
          <Text style={styles.title}>
            {copy.otp.title[language]}
          </Text>
          <Text style={styles.subtitle}>
            {copy.otp.subtitle[language]} <Text style={styles.phoneNumber}>{phoneNumber}</Text>.{'\n'}
            {copy.otp.enterCode[language]}
          </Text>
        </Animated.View>

        <Animated.View 
          entering={SlideInUp.delay(400)}
          style={styles.otpContainer}>
          <OTPInput
            length={6}
            value={otpCode}
            onChange={(code) => {
              setOtpCode(code);
              if (error) setError('');
            }}
          />

          {error ? (
            <Text style={styles.errorText}>{error}</Text>
          ) : null}
        </Animated.View>

        <View style={styles.actions}>
          <Button
            title={copy.otp.verify[language]}
            onPress={handleVerify}
            loading={loading}
            disabled={otpCode.length !== 6}
            fullWidth
          />

          <View style={styles.resendContainer}>
            {canResend ? (
              <TouchableOpacity 
                style={styles.resendButton}
                onPress={handleResendCode}>
                <Text style={styles.resendText}>
                  {copy.otp.resendCode[language]}
                </Text>
              </TouchableOpacity>
            ) : (
              <Text style={styles.countdownText}>
                {copy.otp.resendCodeIn[language]} {formatCountdown(resendCountdown)}
              </Text>
            )}
          </View>

          <TouchableOpacity 
            style={styles.changeNumberButton}
            onPress={() => router.back()}>
            <Text style={styles.changeNumberText}>
              {copy.otp.changeNumber[language]}
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.neutral.background,
  },
  content: {
    flex: 1,
    paddingHorizontal: Spacing.md,
  },
  backButton: {
    padding: Spacing.sm,
    alignSelf: 'flex-start',
    marginTop: Spacing.xl,
  },
  backText: {
    fontSize: 24,
    color: Colors.neutral.text.primary,
  },
  header: {
    paddingTop: Spacing.xl,
    paddingBottom: Spacing.xxxl,
  },
  title: {
    ...Typography.h1,
    color: Colors.neutral.text.primary,
    textAlign: 'center',
    marginBottom: Spacing.md,
  },
  subtitle: {
    ...Typography.body,
    color: Colors.neutral.text.secondary,
    textAlign: 'center',
    lineHeight: 22,
  },
  phoneNumber: {
    color: Colors.neutral.text.primary,
    fontWeight: '600',
  },
  otpContainer: {
    alignItems: 'center',
    marginBottom: Spacing.xxxl,
  },
  errorText: {
    ...Typography.caption,
    color: Colors.semantic.danger,
    textAlign: 'center',
    marginTop: Spacing.md,
  },
  actions: {
    flex: 1,
    justifyContent: 'flex-start',
  },
  resendContainer: {
    alignItems: 'center',
    paddingVertical: Spacing.lg,
  },
  resendButton: {
    paddingVertical: Spacing.sm,
  },
  resendText: {
    ...Typography.body,
    color: Colors.primary.main,
    fontWeight: '600',
  },
  countdownText: {
    ...Typography.body,
    color: Colors.neutral.text.secondary,
  },
  changeNumberButton: {
    alignItems: 'center',
    paddingVertical: Spacing.md,
  },
  changeNumberText: {
    ...Typography.body,
    color: Colors.neutral.text.secondary,
    textDecorationLine: 'underline',
  },
});