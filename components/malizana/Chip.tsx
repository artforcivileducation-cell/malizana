import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';
import { Colors, Typography, BorderRadius, Spacing } from '@/constants/design-tokens';

interface ChipProps {
  label: string;
  active?: boolean;
  onPress?: () => void;
  variant?: 'category' | 'filter' | 'tag';
  icon?: React.ReactNode;
}

export const Chip: React.FC<ChipProps> = ({
  label,
  active = false,
  onPress,
  variant = 'category',
  icon,
}) => {
  const getChipStyle = () => {
    const baseStyle = [styles.chip];
    
    if (active) {
      baseStyle.push(styles.activeChip);
    } else {
      baseStyle.push(styles.inactiveChip);
    }

    switch (variant) {
      case 'filter':
        baseStyle.push(styles.filterChip);
        break;
      case 'tag':
        baseStyle.push(styles.tagChip);
        break;
    }

    return baseStyle;
  };

  const getTextStyle = () => {
    return [
      styles.text,
      active ? styles.activeText : styles.inactiveText,
    ];
  };

  return (
    <TouchableOpacity
      style={getChipStyle()}
      onPress={onPress}
      accessibilityLabel={label}
      accessibilityRole="button"
      accessibilityState={{ selected: active }}>
      {icon}
      <Text style={getTextStyle()}>{label}</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.full,
    marginRight: Spacing.sm,
    marginBottom: Spacing.sm,
    borderWidth: 1,
  },
  activeChip: {
    backgroundColor: Colors.primary.main,
    borderColor: Colors.primary.main,
  },
  inactiveChip: {
    backgroundColor: Colors.neutral.surface,
    borderColor: Colors.neutral.text.muted + '40',
  },
  filterChip: {
    paddingHorizontal: Spacing.sm,
    paddingVertical: Spacing.xs,
  },
  tagChip: {
    paddingHorizontal: Spacing.sm,
    paddingVertical: Spacing.xs,
  },
  text: {
    ...Typography.body,
    fontWeight: '500',
  },
  activeText: {
    color: Colors.neutral.surface,
  },
  inactiveText: {
    color: Colors.neutral.text.primary,
  },
});