import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
} from 'react-native';
import { useRouter } from 'expo-router';
import {
  User,
  Heart,
  Clock,
  Settings,
  HelpCircle,
  LogOut,
  ChevronRight,
  Edit,
  Award,
  MapPin,
} from 'lucide-react-native';
import { Button } from '@/components/ui/Button';
import { Colors, Typography, Spacing, BorderRadius, Shadows } from '@/constants/design-tokens';
import { useLanguage } from '@/contexts/LanguageContext';

export default function ProfileScreen() {
  const router = useRouter();
  const { t } = useLanguage();

  const [user] = useState({
    id: 'user_123',
    name: 'Sarah Johnson',
    email: 'sarah.johnson@example.com',
    phone: '+254 712 345 678',
    avatar: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=300',
    joinedDate: '2024-06-15',
    location: 'Nairobi, Kenya',
    verified: true,
    stats: {
      trips: 5,
      reviews: 8,
      saved: 12,
    },
  });

  const menuItems = [
    {
      id: 'bookings',
      icon: Clock,
      title: 'My Bookings',
      subtitle: '5 upcoming trips',
      route: '/bookings',
    },
    {
      id: 'saved',
      icon: Heart,
      title: 'Saved Trips',
      subtitle: '12 saved',
      route: '/saved',
    },
    {
      id: 'reviews',
      icon: Award,
      title: 'My Reviews',
      subtitle: '8 reviews written',
      route: '/reviews',
    },
    {
      id: 'settings',
      icon: Settings,
      title: 'Settings',
      subtitle: 'Preferences & notifications',
      route: '/(tabs)/settings',
    },
    {
      id: 'help',
      icon: HelpCircle,
      title: 'Help & Support',
      subtitle: 'FAQs and contact',
      route: '/help',
    },
  ];

  const handleLogout = () => {
    // In real app, clear auth state and navigate to login
    router.push('/login');
  };

  const handleEditProfile = () => {
    router.push('/edit-profile');
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'long',
      year: 'numeric',
    });
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Profile Header */}
      <View style={styles.header}>
        <Image source={{ uri: user.avatar }} style={styles.avatar} />
        <TouchableOpacity style={styles.editButton} onPress={handleEditProfile}>
          <Edit size={16} color={Colors.neutral.surface} />
        </TouchableOpacity>
        <Text style={styles.name}>{user.name}</Text>
        <Text style={styles.email}>{user.email}</Text>
        <View style={styles.locationRow}>
          <MapPin size={16} color={Colors.neutral.text.secondary} />
          <Text style={styles.location}>{user.location}</Text>
        </View>
        <Text style={styles.joinDate}>Member since {formatDate(user.joinedDate)}</Text>
      </View>

      {/* Stats */}
      <View style={styles.statsContainer}>
        <View style={styles.statItem}>
          <Text style={styles.statValue}>{user.stats.trips}</Text>
          <Text style={styles.statLabel}>Trips</Text>
        </View>
        <View style={styles.statDivider} />
        <View style={styles.statItem}>
          <Text style={styles.statValue}>{user.stats.reviews}</Text>
          <Text style={styles.statLabel}>Reviews</Text>
        </View>
        <View style={styles.statDivider} />
        <View style={styles.statItem}>
          <Text style={styles.statValue}>{user.stats.saved}</Text>
          <Text style={styles.statLabel}>Saved</Text>
        </View>
      </View>

      {/* Menu Items */}
      <View style={styles.menuSection}>
        {menuItems.map((item, index) => {
          const Icon = item.icon;
          return (
            <TouchableOpacity
              key={item.id}
              style={[
                styles.menuItem,
                index === menuItems.length - 1 && styles.menuItemLast,
              ]}
              onPress={() => router.push(item.route as any)}
            >
              <View style={styles.menuIconContainer}>
                <Icon size={24} color={Colors.primary.main} />
              </View>
              <View style={styles.menuContent}>
                <Text style={styles.menuTitle}>{item.title}</Text>
                <Text style={styles.menuSubtitle}>{item.subtitle}</Text>
              </View>
              <ChevronRight size={20} color={Colors.neutral.text.muted} />
            </TouchableOpacity>
          );
        })}
      </View>

      {/* Logout Button */}
      <View style={styles.logoutSection}>
        <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
          <LogOut size={20} color={Colors.semantic.danger} />
          <Text style={styles.logoutText}>Log Out</Text>
        </TouchableOpacity>
      </View>

      {/* App Version */}
      <View style={styles.footer}>
        <Text style={styles.version}>Malizana v1.0.0</Text>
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
    alignItems: 'center',
    paddingTop: Spacing.xl,
    paddingBottom: Spacing.lg,
    paddingHorizontal: Spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: Colors.neutral.text.muted + '20',
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    marginBottom: Spacing.md,
  },
  editButton: {
    position: 'absolute',
    top: Spacing.xl + 70,
    right: '50%',
    marginRight: -60,
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: Colors.primary.main,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 3,
    borderColor: Colors.neutral.surface,
  },
  name: {
    ...Typography.h1,
    color: Colors.neutral.text.primary,
    marginBottom: Spacing.xs,
  },
  email: {
    ...Typography.body,
    color: Colors.neutral.text.secondary,
    marginBottom: Spacing.xs,
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.xs,
  },
  location: {
    ...Typography.body,
    color: Colors.neutral.text.secondary,
    marginLeft: 4,
  },
  joinDate: {
    ...Typography.caption,
    color: Colors.neutral.text.muted,
  },
  statsContainer: {
    flexDirection: 'row',
    backgroundColor: Colors.neutral.surface,
    margin: Spacing.md,
    padding: Spacing.md,
    borderRadius: BorderRadius.lg,
    ...Shadows.sm,
  },
  statItem: {
    flex: 1,
    alignItems: 'center',
  },
  statValue: {
    ...Typography.h2,
    color: Colors.primary.main,
    fontWeight: '700',
  },
  statLabel: {
    ...Typography.caption,
    color: Colors.neutral.text.secondary,
    marginTop: Spacing.xs,
  },
  statDivider: {
    width: 1,
    height: 40,
    backgroundColor: Colors.neutral.text.muted + '30',
  },
  menuSection: {
    backgroundColor: Colors.neutral.surface,
    marginHorizontal: Spacing.md,
    marginBottom: Spacing.md,
    borderRadius: BorderRadius.lg,
    overflow: 'hidden',
    ...Shadows.sm,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: Spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: Colors.neutral.text.muted + '20',
  },
  menuItemLast: {
    borderBottomWidth: 0,
  },
  menuIconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Colors.primary.main + '15',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: Spacing.md,
  },
  menuContent: {
    flex: 1,
  },
  menuTitle: {
    ...Typography.body,
    color: Colors.neutral.text.primary,
    fontWeight: '600',
    marginBottom: 2,
  },
  menuSubtitle: {
    ...Typography.caption,
    color: Colors.neutral.text.secondary,
  },
  logoutSection: {
    marginHorizontal: Spacing.md,
    marginBottom: Spacing.lg,
  },
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.neutral.surface,
    padding: Spacing.md,
    borderRadius: BorderRadius.lg,
    borderWidth: 1,
    borderColor: Colors.semantic.danger + '30',
    ...Shadows.sm,
  },
  logoutText: {
    ...Typography.body,
    color: Colors.semantic.danger,
    fontWeight: '600',
    marginLeft: Spacing.sm,
  },
  footer: {
    alignItems: 'center',
    paddingVertical: Spacing.lg,
  },
  version: {
    ...Typography.caption,
    color: Colors.neutral.text.muted,
  },
});
