import React, { useState, useRef } from 'react';
import { View, TextInput, TouchableOpacity, StyleSheet, Animated } from 'react-native';
import { Search, X, Mic } from 'lucide-react-native';
import { Colors, Typography, BorderRadius, Spacing, Shadows } from '@/constants/design-tokens';

interface SearchInputProps {
  placeholder: string;
  value: string;
  onChangeText: (text: string) => void;
  onFocus?: () => void;
  onBlur?: () => void;
  onClear?: () => void;
  onVoiceSearch?: () => void;
  autoFocus?: boolean;
  showVoiceSearch?: boolean;
}

export const SearchInput: React.FC<SearchInputProps> = ({
  placeholder,
  value,
  onChangeText,
  onFocus,
  onBlur,
  onClear,
  onVoiceSearch,
  autoFocus = false,
  showVoiceSearch = true,
}) => {
  const [isFocused, setIsFocused] = useState(false);
  const scaleValue = useRef(new Animated.Value(1)).current;

  const handleFocus = () => {
    setIsFocused(true);
    onFocus?.();
    
    Animated.timing(scaleValue, {
      toValue: 1.02,
      duration: 200,
      useNativeDriver: true,
    }).start();
  };

  const handleBlur = () => {
    setIsFocused(false);
    onBlur?.();
    
    Animated.timing(scaleValue, {
      toValue: 1,
      duration: 200,
      useNativeDriver: true,
    }).start();
  };

  return (
    <Animated.View 
      style={[
        styles.container,
        isFocused && styles.focused,
        { transform: [{ scale: scaleValue }] },
      ]}>
      <Search size={20} color={Colors.neutral.text.muted} style={styles.searchIcon} />
      
      <TextInput
        style={styles.input}
        placeholder={placeholder}
        placeholderTextColor={Colors.neutral.text.muted}
        value={value}
        onChangeText={onChangeText}
        onFocus={handleFocus}
        onBlur={handleBlur}
        autoFocus={autoFocus}
        returnKeyType="search"
        accessibilityLabel="Search trips"
        accessibilityRole="searchbox"
      />

      {value.length > 0 && (
        <TouchableOpacity
          style={styles.clearButton}
          onPress={onClear}
          accessibilityLabel="Clear search"
          accessibilityRole="button">
          <X size={18} color={Colors.neutral.text.muted} />
        </TouchableOpacity>
      )}

      {showVoiceSearch && value.length === 0 && (
        <TouchableOpacity
          style={styles.voiceButton}
          onPress={onVoiceSearch}
          accessibilityLabel="Voice search"
          accessibilityRole="button">
          <Mic size={18} color={Colors.neutral.text.muted} />
        </TouchableOpacity>
      )}
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.neutral.surface,
    borderRadius: BorderRadius.lg,
    paddingHorizontal: Spacing.md,
    height: 48,
    borderWidth: 2,
    borderColor: Colors.neutral.text.muted + '30',
    ...Shadows.sm,
  },
  focused: {
    borderColor: Colors.primary.main,
    ...Shadows.md,
  },
  searchIcon: {
    marginRight: Spacing.sm,
  },
  input: {
    flex: 1,
    ...Typography.body,
    color: Colors.neutral.text.primary,
    paddingVertical: 0,
  },
  clearButton: {
    padding: Spacing.xs,
    marginLeft: Spacing.sm,
  },
  voiceButton: {
    padding: Spacing.xs,
    marginLeft: Spacing.sm,
  },
});