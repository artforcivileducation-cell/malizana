import React, { useEffect } from 'react';
import { View, Text, StyleSheet, ImageBackground, Animated } from 'react-native';
import { useRouter } from 'expo-router';
import { Colors, Typography, Spacing } from '@/constants/design-tokens';

export default function SplashScreen() {
  const router = useRouter();
  const logoScale = new Animated.Value(0);
  const logoOpacity = new Animated.Value(0);

  useEffect(() => {
    // Logo animation
    Animated.parallel([
      Animated.timing(logoScale, {
        toValue: 1,
        duration: 900,
        useNativeDriver: true,
      }),
      Animated.timing(logoOpacity, {
        toValue: 1,
        duration: 900,
        useNativeDriver: true,
      }),
    ]).start();

    // Auto-navigate after animation
    const timer = setTimeout(() => {
      router.replace('/language-select');
    }, 1800);

    return () => clearTimeout(timer);
  }, []);

  return (
    <ImageBackground
      source={{
        uri: 'https://images.pexels.com/photos/631317/pexels-photo-631317.jpeg?auto=compress&cs=tinysrgb&w=800'
      }}
      style={styles.container}
      resizeMode="cover">
      <View style={styles.overlay}>
        <Animated.View 
          style={[
            styles.logoContainer,
            {
              transform: [{ scale: logoScale }],
              opacity: logoOpacity,
            }
          ]}>
          {/* Placeholder for Lottie animation - using styled text for now */}
          <View style={styles.logoPlaceholder}>
            <Text style={styles.logoText}>TREEPS</Text>
          </View>
          <Text style={styles.tagline}>Trips by local guides</Text>
          <Text style={styles.taglineSwahili}>Safari za waongozaji wa eneo</Text>
        </Animated.View>
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.4)',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: Spacing.md,
  },
  logoContainer: {
    alignItems: 'center',
  },
  logoPlaceholder: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: Colors.primary.main,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: Spacing.lg,
  },
  logoText: {
    ...Typography.h1,
    color: Colors.neutral.surface,
    fontWeight: '700',
    letterSpacing: 2,
  },
  tagline: {
    ...Typography.body,
    color: Colors.neutral.surface,
    textAlign: 'center',
    marginBottom: Spacing.xs,
  },
  taglineSwahili: {
    ...Typography.caption,
    color: Colors.neutral.surface + 'CC',
    textAlign: 'center',
  },
});