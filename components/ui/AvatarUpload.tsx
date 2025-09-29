import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Image } from 'react-native';
import { Camera, User } from 'lucide-react-native';
import { Colors, Typography, BorderRadius, Spacing } from '@/constants/design-tokens';

interface AvatarUploadProps {
  onImageSelect?: (uri: string) => void;
  placeholder?: string;
}

export const AvatarUpload: React.FC<AvatarUploadProps> = ({
  onImageSelect,
  placeholder = 'Upload profile photo',
}) => {
  const [imageUri, setImageUri] = useState<string | null>(null);

  const handlePress = () => {
    // In a real app, this would open image picker
    // For prototype, we'll use a placeholder image
    const mockImageUri = 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=150';
    setImageUri(mockImageUri);
    onImageSelect?.(mockImageUri);
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.uploadArea} onPress={handlePress}>
        {imageUri ? (
          <Image source={{ uri: imageUri }} style={styles.avatar} />
        ) : (
          <View style={styles.placeholder}>
            <User size={32} color={Colors.neutral.text.muted} />
          </View>
        )}
        <View style={styles.cameraIcon}>
          <Camera size={16} color={Colors.neutral.surface} />
        </View>
      </TouchableOpacity>
      <Text style={styles.label}>{placeholder}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    marginBottom: Spacing.lg,
  },
  uploadArea: {
    position: 'relative',
    marginBottom: Spacing.sm,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
  },
  placeholder: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: Colors.neutral.text.muted + '20',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: Colors.neutral.text.muted,
    borderStyle: 'dashed',
  },
  cameraIcon: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: Colors.primary.main,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: Colors.neutral.surface,
  },
  label: {
    ...Typography.caption,
    color: Colors.neutral.text.secondary,
    textAlign: 'center',
  },
});