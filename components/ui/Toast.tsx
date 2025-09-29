import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Animated, Dimensions } from 'react-native';
import { Colors, Typography, BorderRadius, Spacing, Shadows } from '@/constants/design-tokens';
import { ToastMessage } from '@/types';

interface ToastProps {
  message: ToastMessage;
  onHide: (id: string) => void;
}

const { width: screenWidth } = Dimensions.get('window');

export const Toast: React.FC<ToastProps> = ({ message, onHide }) => {
  const translateY = useRef(new Animated.Value(-100)).current;
  const opacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    // Slide down animation
    Animated.parallel([
      Animated.timing(translateY, {
        toValue: 0,
        duration: 300,
        useNativeDriver: true,
      }),
      Animated.timing(opacity, {
        toValue: 1,
        duration: 300,
        useNativeDriver: true,
      }),
    ]).start();

    // Auto-dismiss after duration
    const timer = setTimeout(() => {
      Animated.parallel([
        Animated.timing(translateY, {
          toValue: -100,
          duration: 200,
          useNativeDriver: true,
        }),
        Animated.timing(opacity, {
          toValue: 0,
          duration: 200,
          useNativeDriver: true,
        }),
      ]).start(() => {
        onHide(message.id);
      });
    }, message.duration || 3000);

    return () => clearTimeout(timer);
  }, []);

  const getBackgroundColor = () => {
    switch (message.type) {
      case 'success':
        return Colors.semantic.success;
      case 'error':
        return Colors.semantic.danger;
      case 'info':
      default:
        return Colors.semantic.info;
    }
  };

  return (
    <Animated.View
      style={[
        styles.container,
        {
          backgroundColor: getBackgroundColor(),
          transform: [{ translateY }],
          opacity,
        },
      ]}>
      <Text style={styles.message}>{message.message}</Text>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    top: 60,
    left: Spacing.md,
    right: Spacing.md,
    borderRadius: BorderRadius.md,
    padding: Spacing.md,
    zIndex: 1000,
    ...Shadows.md,
  },
  message: {
    ...Typography.body,
    color: Colors.neutral.surface,
    textAlign: 'center',
    fontWeight: '500',
  },
});