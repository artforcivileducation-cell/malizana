import React, { useState, useRef, useEffect } from 'react';
import { View, TextInput, StyleSheet } from 'react-native';
import { Colors, Typography, BorderRadius, Spacing } from '@/constants/design-tokens';

interface OTPInputProps {
  length: number;
  value: string;
  onChange: (code: string) => void;
}

export const OTPInput: React.FC<OTPInputProps> = ({ length, value, onChange }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRefs = useRef<TextInput[]>([]);

  useEffect(() => {
    if (inputRefs.current[0]) {
      inputRefs.current[0].focus();
    }
  }, []);

  const handleChange = (text: string, index: number) => {
    const newValue = value.split('');
    newValue[index] = text;
    const newCode = newValue.join('');
    
    onChange(newCode);

    if (text && index < length - 1) {
      inputRefs.current[index + 1]?.focus();
      setActiveIndex(index + 1);
    }
  };

  const handleKeyPress = (key: string, index: number) => {
    if (key === 'Backspace' && !value[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
      setActiveIndex(index - 1);
    }
  };

  return (
    <View style={styles.container}>
      {Array.from({ length }, (_, index) => (
        <TextInput
          key={index}
          ref={(ref) => ref && (inputRefs.current[index] = ref)}
          style={[
            styles.input,
            activeIndex === index && styles.activeInput,
            value[index] && styles.filledInput,
          ]}
          value={value[index] || ''}
          onChangeText={(text) => handleChange(text.slice(-1), index)}
          onFocus={() => setActiveIndex(index)}
          onKeyPress={({ nativeEvent }) => handleKeyPress(nativeEvent.key, index)}
          keyboardType="numeric"
          maxLength={1}
          selectTextOnFocus
          accessibilityLabel={`OTP digit ${index + 1}`}
          accessibilityRole="text"
        />
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: Spacing.lg,
  },
  input: {
    width: 48,
    height: 56,
    borderWidth: 2,
    borderColor: Colors.neutral.text.muted,
    borderRadius: BorderRadius.md,
    textAlign: 'center',
    ...Typography.h3,
    color: Colors.neutral.text.primary,
    backgroundColor: Colors.neutral.surface,
  },
  activeInput: {
    borderColor: Colors.primary.main,
  },
  filledInput: {
    borderColor: Colors.primary.main,
    backgroundColor: Colors.primary.main + '10',
  },
});