import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, SafeAreaView, TouchableOpacity, Animated } from 'react-native';
import { useRouter } from 'expo-router';
import { Button } from '@/components/ui/Button';
import { OTPInput } from '@/components/ui/OTPInput';
import { Toast } from '@/components/ui/Toast';
import { Colors, Typography, Spacing } from '@/constants/design-tokens';
import { useLanguage } from '@/contexts/LanguageContext';
import { useAnalytics } from '@/hooks/useAnalytics';
import { useToast } from '@/hooks/useToast';

export default function OTPVerificationScreen() {
  const router = useRouter();
  const { t } = useLanguage();
  const { trackOtpVerified } = useAnalytics();
  const { toasts, hideToast, showSuccess, showError } = useToast();
  const [otpCode, setOtpCode] = useState('');
  const [phoneNumber] = useState('+254 712 345 678'); // Mock phone number
  const [resendCountdown, setResendCountdown] = useState(60);
  const [canResend, setCanResend] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [attemptCount, setAttemptCount] = useState(0);
  const successScale = useRef(new Animated.Value(0)).current;
  const successOpacity = useRef(new Animated.Value(0)).current;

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
      setError(t('otp.incorrectCode'));
      return;
    }

    setLoading(true);
    setError('');
    const newAttemptCount = attemptCount + 1;
    setAttemptCount(newAttemptCount);

    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      
      if (otpCode === '123456') {
        trackOtpVerified(true, 'phone');
        showSuccessAnimation();
      } else if (newAttemptCount >= 3) {
        trackOtpVerified(false, 'phone');
        setError(t('otp.tooManyAttempts'));
      } else {
        trackOtpVerified(false, 'phone');
        setError(t('otp.incorrectCode'));
      }
    }, 1500);
  };

  const showSuccessAnimation = () => {
    showSuccess(t('otp.verificationSuccess'));
    
    // Green check bubble animation
    Animated.parallel([
      Animated.timing(successScale, {
        toValue: 1,
        duration: 260,
        useNativeDriver: true,
      }),
      Animated.timing(successOpacity, {
        toValue: 1,
        duration: 260,
        useNativeDriver: true,
      }),
    ]).start(() => {
      setTimeout(() => {
        router.replace('/(tabs)');
      }, 1000);
    });
  };

  const handleResendCode = () => {
    if (!canResend) return;

    setCanResend(false);
    setResendCountdown(60);
    setError('');
    setOtpCode('');
    setAttemptCount(0);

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
      {toasts.map(toast => (
        <Toast key={toast.id} message={toast} onHide={hideToast} />
      ))}
      <View style={styles.content}>
        <TouchableOpacity 
          style={styles.backButton}
          onPress={() => router.back()}
          accessibilityLabel="Go back"
          accessibilityRole="button">
          <Text style={styles.backText}>←</Text>
        </TouchableOpacity>

        <View style={styles.header}>
          <Text style={styles.title}>
            {t('otp.title')}
          </Text>
          <Text style={styles.subtitle}>
            {t('otp.subtitle')} <Text style={styles.phoneNumber}>{phoneNumber}</Text>.{'\n'}
            {t('otp.enterCode')}
          </Text>
        </View>

        <View style={styles.otpContainer}>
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
        </View>

        <View style={styles.actions}>
          <Button
            title={t('otp.verify')}
            onPress={handleVerify}
            loading={loading}
            disabled={otpCode.length !== 6 || attemptCount >= 3}
            fullWidth
          />

          <View style={styles.resendContainer}>
            {canResend ? (
              <TouchableOpacity 
                style={styles.resendButton}
                onPress={handleResendCode}
                accessibilityLabel={t('otp.resendCode')}
                accessibilityRole="button">
                <Text style={styles.resendText}>
                  {t('otp.resendCode')}
                </Text>
              </TouchableOpacity>
            ) : (
              <Text style={styles.countdownText}>
                {t('otp.resendCodeIn')} {formatCountdown(resendCountdown)}
              </Text>
            )}
          </View>

          <TouchableOpacity 
            style={styles.changeNumberButton}
            onPress={() => router.back()}
            accessibilityLabel={t('otp.changeNumber')}
            accessibilityRole="button">
            <Text style={styles.changeNumberText}>
              {t('otp.changeNumber')}
            </Text>
          </TouchableOpacity>
        </View>

        {/* Success Animation Overlay */}
        <Animated.View
          style={[
            styles.successOverlay,
            {
              opacity: successOpacity,
              transform: [{ scale: successScale }],
            },
          ]}
          pointerEvents="none">
          <View style={styles.successBubble}>
            <Text style={styles.successCheck}>✓</Text>
          </View>
        </Animated.View>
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
  successOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.3)',
  },
  successBubble: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: Colors.semantic.success,
    justifyContent: 'center',
    alignItems: 'center',
  },
  successCheck: {
    fontSize: 32,
    color: Colors.neutral.surface,
    fontWeight: 'bold',
  },
});