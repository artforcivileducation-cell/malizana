import React from 'react';
import { View, StyleSheet, Animated, useEffect } from 'react-native';
import { Colors, Spacing } from '@/constants/design-tokens';

interface PageDotsProps {
  total: number;
  active: number;
}

export const PageDots: React.FC<PageDotsProps> = ({ total, active }) => {
  const scaleValues = React.useRef(
    Array.from({ length: total }, () => new Animated.Value(1))
  ).current;

  useEffect(() => {
    scaleValues.forEach((scale, index) => {
      Animated.timing(scale, {
        toValue: index === active ? 1.2 : 1,
        duration: 200,
        useNativeDriver: true,
      }).start();
    });
  }, [active, scaleValues]);

  return (
    <View style={styles.container}>
      {Array.from({ length: total }, (_, index) => (
        <Animated.View
          key={index}
          style={[
            styles.dot,
            index === active && styles.activeDot,
            {
              transform: [{ scale: scaleValues[index] }],
            },
          ]}
        />
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: Spacing.lg,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: Colors.neutral.surface + '50',
    marginHorizontal: 4,
  },
  activeDot: {
    width: 24,
    backgroundColor: Colors.neutral.surface,
  },
});