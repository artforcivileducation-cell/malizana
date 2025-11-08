import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Switch,
} from 'react-native';
import { useRouter } from 'expo-router';
import {
  Globe,
  Bell,
  Lock,
  CreditCard,
  Moon,
  Volume2,
  Smartphone,
  ChevronRight,
  Shield,
  FileText,
  Info,
} from 'lucide-react-native';
import { Colors, Typography, Spacing, BorderRadius, Shadows } from '@/constants/design-tokens';
import { useLanguage } from '@/contexts/LanguageContext';

export default function SettingsScreen() {
  const router = useRouter();
  const { language, setLanguage } = useLanguage();

  const [settings, setSettings] = useState({
    notifications: {
      pushEnabled: true,
      emailEnabled: true,
      smsEnabled: false,
      tripReminders: true,
      promotions: false,
    },
    preferences: {
      darkMode: false,
      soundEffects: true,
      currency: 'KES',
      measurementUnit: 'metric',
    },
  });

  const handleToggle = (category: 'notifications' | 'preferences', key: string) => {
    setSettings((prev) => ({
      ...prev,
      [category]: {
        ...prev[category],
        [key]: !prev[category][key as keyof typeof prev[typeof category]],
      },
    }));
  };

  const settingsGroups = [
    {
      title: 'Account',
      items: [
        {
          id: 'language',
          icon: Globe,
          title: 'Language',
          subtitle: language === 'en' ? 'English' : 'Kiswahili',
          type: 'link',
          route: '/language-select',
        },
        {
          id: 'currency',
          icon: CreditCard,
          title: 'Currency',
          subtitle: 'KES - Kenyan Shilling',
          type: 'link',
        },
        {
          id: 'privacy',
          icon: Lock,
          title: 'Privacy & Security',
          subtitle: 'Manage your data and security',
          type: 'link',
        },
      ],
    },
    {
      title: 'Notifications',
      items: [
        {
          id: 'pushEnabled',
          icon: Bell,
          title: 'Push Notifications',
          subtitle: 'Receive updates on your device',
          type: 'toggle',
          value: settings.notifications.pushEnabled,
          onToggle: () => handleToggle('notifications', 'pushEnabled'),
        },
        {
          id: 'emailEnabled',
          icon: Bell,
          title: 'Email Notifications',
          subtitle: 'Receive updates via email',
          type: 'toggle',
          value: settings.notifications.emailEnabled,
          onToggle: () => handleToggle('notifications', 'emailEnabled'),
        },
        {
          id: 'tripReminders',
          icon: Bell,
          title: 'Trip Reminders',
          subtitle: 'Get reminded about upcoming trips',
          type: 'toggle',
          value: settings.notifications.tripReminders,
          onToggle: () => handleToggle('notifications', 'tripReminders'),
        },
        {
          id: 'promotions',
          icon: Bell,
          title: 'Promotions & Deals',
          subtitle: 'Special offers and discounts',
          type: 'toggle',
          value: settings.notifications.promotions,
          onToggle: () => handleToggle('notifications', 'promotions'),
        },
      ],
    },
    {
      title: 'Preferences',
      items: [
        {
          id: 'darkMode',
          icon: Moon,
          title: 'Dark Mode',
          subtitle: 'Use dark theme',
          type: 'toggle',
          value: settings.preferences.darkMode,
          onToggle: () => handleToggle('preferences', 'darkMode'),
        },
        {
          id: 'soundEffects',
          icon: Volume2,
          title: 'Sound Effects',
          subtitle: 'Play sounds for interactions',
          type: 'toggle',
          value: settings.preferences.soundEffects,
          onToggle: () => handleToggle('preferences', 'soundEffects'),
        },
      ],
    },
    {
      title: 'Legal',
      items: [
        {
          id: 'terms',
          icon: FileText,
          title: 'Terms of Service',
          subtitle: 'Read our terms and conditions',
          type: 'link',
        },
        {
          id: 'privacy-policy',
          icon: Shield,
          title: 'Privacy Policy',
          subtitle: 'How we handle your data',
          type: 'link',
        },
        {
          id: 'about',
          icon: Info,
          title: 'About Malizana',
          subtitle: 'Version 1.0.0',
          type: 'link',
        },
      ],
    },
  ];

  const renderSettingItem = (item: any) => {
    const Icon = item.icon;

    if (item.type === 'toggle') {
      return (
        <View key={item.id} style={styles.settingItem}>
          <View style={styles.settingIconContainer}>
            <Icon size={24} color={Colors.primary.main} />
          </View>
          <View style={styles.settingContent}>
            <Text style={styles.settingTitle}>{item.title}</Text>
            <Text style={styles.settingSubtitle}>{item.subtitle}</Text>
          </View>
          <Switch
            value={item.value}
            onValueChange={item.onToggle}
            trackColor={{
              false: Colors.neutral.text.muted + '30',
              true: Colors.primary.main + '60',
            }}
            thumbColor={item.value ? Colors.primary.main : Colors.neutral.surface}
          />
        </View>
      );
    }

    return (
      <TouchableOpacity
        key={item.id}
        style={styles.settingItem}
        onPress={() => item.route && router.push(item.route as any)}
      >
        <View style={styles.settingIconContainer}>
          <Icon size={24} color={Colors.primary.main} />
        </View>
        <View style={styles.settingContent}>
          <Text style={styles.settingTitle}>{item.title}</Text>
          <Text style={styles.settingSubtitle}>{item.subtitle}</Text>
        </View>
        <ChevronRight size={20} color={Colors.neutral.text.muted} />
      </TouchableOpacity>
    );
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Settings</Text>
      </View>

      {settingsGroups.map((group, groupIndex) => (
        <View key={group.title} style={styles.settingsGroup}>
          <Text style={styles.groupTitle}>{group.title}</Text>
          <View style={styles.groupContent}>
            {group.items.map((item, index) => (
              <View
                key={item.id}
                style={[
                  index < group.items.length - 1 && styles.settingItemBordered,
                ]}
              >
                {renderSettingItem(item)}
              </View>
            ))}
          </View>
        </View>
      ))}

      <View style={styles.footer}>
        <Text style={styles.footerText}>
          Made with care for travelers in East Africa
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.neutral.background,
  },
  header: {
    backgroundColor: Colors.neutral.surface,
    paddingHorizontal: Spacing.md,
    paddingTop: Spacing.xl,
    paddingBottom: Spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: Colors.neutral.text.muted + '20',
  },
  headerTitle: {
    ...Typography.h1,
    color: Colors.neutral.text.primary,
  },
  settingsGroup: {
    marginTop: Spacing.lg,
  },
  groupTitle: {
    ...Typography.body,
    color: Colors.neutral.text.secondary,
    fontWeight: '600',
    marginLeft: Spacing.md,
    marginBottom: Spacing.sm,
  },
  groupContent: {
    backgroundColor: Colors.neutral.surface,
    marginHorizontal: Spacing.md,
    borderRadius: BorderRadius.lg,
    overflow: 'hidden',
    ...Shadows.sm,
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: Spacing.md,
  },
  settingItemBordered: {
    borderBottomWidth: 1,
    borderBottomColor: Colors.neutral.text.muted + '20',
  },
  settingIconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Colors.primary.main + '15',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: Spacing.md,
  },
  settingContent: {
    flex: 1,
  },
  settingTitle: {
    ...Typography.body,
    color: Colors.neutral.text.primary,
    fontWeight: '600',
    marginBottom: 2,
  },
  settingSubtitle: {
    ...Typography.caption,
    color: Colors.neutral.text.secondary,
  },
  footer: {
    alignItems: 'center',
    paddingVertical: Spacing.xl,
    paddingHorizontal: Spacing.md,
  },
  footerText: {
    ...Typography.caption,
    color: Colors.neutral.text.muted,
    textAlign: 'center',
  },
});
