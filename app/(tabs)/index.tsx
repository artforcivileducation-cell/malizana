import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { Colors, Typography, Spacing } from '@/constants/design-tokens';

export default function HomeScreen() {
  const router = useRouter();

  const handleLogout = () => {
    router.replace('/splash');
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <View style={styles.header}>
          <Text style={styles.title}>Welcome to Malizana!</Text>
          <Text style={styles.subtitle}>
            Karibu Malizana! 🎉
          </Text>
        </View>

        <View style={styles.successMessage}>
          <Text style={styles.successText}>
            🎊 Authentication completed successfully!
          </Text>
          <Text style={styles.successSubtext}>
            You've successfully completed the onboarding flow. 
            This is where your main app content would begin.
          </Text>
        </View>

        <View style={styles.features}>
          <Text style={styles.featuresTitle}>What's Next:</Text>
          <View style={styles.featuresList}>
            <Text style={styles.featureItem}>• Browse curated trips and safaris</Text>
            <Text style={styles.featureItem}>• Connect with local guides</Text>
            <Text style={styles.featureItem}>• Book authentic experiences</Text>
            <Text style={styles.featureItem}>• Make secure payments with M-Pesa</Text>
          </View>
        </View>

        <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
          <Text style={styles.logoutText}>
            Return to Start (Logout Demo)
          </Text>
        </TouchableOpacity>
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
    paddingTop: Spacing.xxxl,
  },
  header: {
    alignItems: 'center',
    marginBottom: Spacing.xxxl,
  },
  title: {
    ...Typography.h1,
    color: Colors.primary.main,
    textAlign: 'center',
    marginBottom: Spacing.sm,
  },
  subtitle: {
    ...Typography.h3,
    color: Colors.accent.main,
    textAlign: 'center',
  },
  successMessage: {
    backgroundColor: Colors.semantic.success + '20',
    borderRadius: 16,
    padding: Spacing.lg,
    marginBottom: Spacing.xl,
    borderWidth: 1,
    borderColor: Colors.semantic.success + '40',
  },
  successText: {
    ...Typography.h3,
    color: Colors.semantic.success,
    textAlign: 'center',
    marginBottom: Spacing.sm,
  },
  successSubtext: {
    ...Typography.body,
    color: Colors.neutral.text.secondary,
    textAlign: 'center',
    lineHeight: 22,
  },
  features: {
    backgroundColor: Colors.neutral.surface,
    borderRadius: 16,
    padding: Spacing.lg,
    marginBottom: Spacing.xl,
  },
  featuresTitle: {
    ...Typography.h3,
    color: Colors.neutral.text.primary,
    marginBottom: Spacing.md,
  },
  featuresList: {
    gap: Spacing.sm,
  },
  featureItem: {
    ...Typography.body,
    color: Colors.neutral.text.secondary,
    lineHeight: 22,
  },
  logoutButton: {
    backgroundColor: Colors.neutral.text.muted,
    borderRadius: 12,
    paddingVertical: Spacing.md,
    paddingHorizontal: Spacing.lg,
    alignSelf: 'center',
    marginTop: 'auto',
    marginBottom: Spacing.xl,
  },
  logoutText: {
    ...Typography.body,
    color: Colors.neutral.surface,
    fontWeight: '600',
  },
});