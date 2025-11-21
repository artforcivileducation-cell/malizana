import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  Image,
  FlatList,
} from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import {
  ArrowLeft,
  Shield,
  Star,
  MapPin,
  Calendar,
  MessageCircle,
  Languages,
  Award,
} from 'lucide-react-native';
import { Button } from '@/components/ui/Button';
import { TripCard } from '@/components/malizana/TripCard';
import { Colors, Typography, Spacing, BorderRadius, Shadows } from '@/constants/design-tokens';
import { useLanguage } from '@/contexts/LanguageContext';

interface HostProfile {
  id: string;
  name: string;
  avatar: string;
  verified: boolean;
  rating: number;
  reviewCount: number;
  bio: string;
  joinedDate: string;
  location: string;
  languages: string[];
  responseRate: number;
  responseTime: string;
  tripCount: number;
  achievements: Array<{
    id: string;
    title: string;
    icon: string;
  }>;
}

interface Review {
  id: string;
  author: string;
  authorAvatar: string;
  rating: number;
  date: string;
  comment: string;
}

export default function HostProfileScreen() {
  const router = useRouter();
  const params = useLocalSearchParams();
  const { t } = useLanguage();

  // Mock host data
  const [host] = useState<HostProfile>({
    id: 'host_55c3',
    name: 'John Mwangi',
    avatar:
      'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=300',
    verified: true,
    rating: 4.9,
    reviewCount: 142,
    bio: 'Passionate safari guide with over 10 years of experience showcasing the wonders of Kenya. I love sharing my knowledge of wildlife and local culture with guests from around the world.',
    joinedDate: '2020-03-15',
    location: 'Nairobi, Kenya',
    languages: ['English', 'Kiswahili', 'German'],
    responseRate: 98,
    responseTime: 'within an hour',
    tripCount: 8,
    achievements: [
      { id: '1', title: 'Superhost', icon: 'award' },
      { id: '2', title: '500+ Bookings', icon: 'star' },
      { id: '3', title: 'Wildlife Expert', icon: 'shield' },
    ],
  });

  const mockReviews: Review[] = [
    {
      id: '1',
      author: 'Sarah Johnson',
      authorAvatar:
        'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=150',
      rating: 5,
      date: '2025-10-15',
      comment:
        'John was an amazing guide! His knowledge of wildlife and passion for conservation made our safari unforgettable.',
    },
    {
      id: '2',
      author: 'Michael Chen',
      authorAvatar:
        'https://images.pexels.com/photos/91227/pexels-photo-91227.jpeg?auto=compress&cs=tinysrgb&w=150',
      rating: 5,
      date: '2025-09-28',
      comment:
        'Highly recommend! John went above and beyond to ensure we saw all the Big Five.',
    },
    {
      id: '3',
      author: 'Emma Schmidt',
      authorAvatar:
        'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=150',
      rating: 4,
      date: '2025-09-10',
      comment: 'Great experience overall. Very professional and knowledgeable.',
    },
  ];

  const mockHostTrips = [
    {
      id: 'trip_9a1f2b',
      slug: '3-day-maasai-mara-safari',
      title: '3-Day Maasai Mara Safari',
      location: 'Maasai Mara, Kenya',
      price: 35000,
      currency: 'KES',
      rating: 4.8,
      reviews: 142,
      image:
        'https://images.pexels.com/photos/1591373/pexels-photo-1591373.jpeg?auto=compress&cs=tinysrgb&w=600',
    },
    {
      id: 'trip_2b3c4d',
      slug: '5-day-amboseli-adventure',
      title: '5-Day Amboseli Adventure',
      location: 'Amboseli, Kenya',
      price: 55000,
      currency: 'KES',
      rating: 4.9,
      reviews: 89,
      image:
        'https://images.pexels.com/photos/631317/pexels-photo-631317.jpeg?auto=compress&cs=tinysrgb&w=600',
    },
  ];

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'long',
      year: 'numeric',
    });
  };

  const renderReview = ({ item }: { item: Review }) => (
    <View style={styles.reviewCard}>
      <View style={styles.reviewHeader}>
        <Image source={{ uri: item.authorAvatar }} style={styles.reviewerAvatar} />
        <View style={styles.reviewerInfo}>
          <Text style={styles.reviewerName}>{item.author}</Text>
          <View style={styles.reviewMeta}>
            <View style={styles.ratingContainer}>
              {Array.from({ length: 5 }).map((_, index) => (
                <Star
                  key={index}
                  size={14}
                  color={index < item.rating ? Colors.accent.main : Colors.neutral.text.muted}
                  fill={index < item.rating ? Colors.accent.main : 'transparent'}
                />
              ))}
            </View>
            <Text style={styles.reviewDate}>{formatDate(item.date)}</Text>
          </View>
        </View>
      </View>
      <Text style={styles.reviewComment}>{item.comment}</Text>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => router.back()}
          accessibilityLabel="Go back"
          accessibilityRole="button"
        >
          <ArrowLeft size={24} color={Colors.neutral.text.primary} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Host Profile</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Host Info */}
        <View style={styles.hostSection}>
          <Image source={{ uri: host.avatar }} style={styles.hostAvatar} />
          <View style={styles.hostHeader}>
            <Text style={styles.hostName}>{host.name}</Text>
            {host.verified && (
              <View style={styles.verifiedBadge}>
                <Shield size={16} color={Colors.semantic.success} />
                <Text style={styles.verifiedText}>Verified</Text>
              </View>
            )}
          </View>
          <View style={styles.hostRating}>
            <Star size={20} color={Colors.accent.main} fill={Colors.accent.main} />
            <Text style={styles.ratingText}>
              {host.rating} ({host.reviewCount} reviews)
            </Text>
          </View>
          <Text style={styles.hostBio}>{host.bio}</Text>

          {/* Stats */}
          <View style={styles.statsContainer}>
            <View style={styles.statItem}>
              <Text style={styles.statValue}>{host.tripCount}</Text>
              <Text style={styles.statLabel}>Trips</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <Text style={styles.statValue}>{host.responseRate}%</Text>
              <Text style={styles.statLabel}>Response Rate</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <Text style={styles.statValue}>{host.reviewCount}</Text>
              <Text style={styles.statLabel}>Reviews</Text>
            </View>
          </View>
        </View>

        {/* Host Details */}
        <View style={styles.detailsSection}>
          <View style={styles.detailRow}>
            <MapPin size={20} color={Colors.primary.main} />
            <Text style={styles.detailLabel}>Location:</Text>
            <Text style={styles.detailValue}>{host.location}</Text>
          </View>
          <View style={styles.detailRow}>
            <Calendar size={20} color={Colors.primary.main} />
            <Text style={styles.detailLabel}>Joined:</Text>
            <Text style={styles.detailValue}>{formatDate(host.joinedDate)}</Text>
          </View>
          <View style={styles.detailRow}>
            <MessageCircle size={20} color={Colors.primary.main} />
            <Text style={styles.detailLabel}>Response time:</Text>
            <Text style={styles.detailValue}>{host.responseTime}</Text>
          </View>
          <View style={styles.detailRow}>
            <Languages size={20} color={Colors.primary.main} />
            <Text style={styles.detailLabel}>Languages:</Text>
            <Text style={styles.detailValue}>{host.languages.join(', ')}</Text>
          </View>
        </View>

        {/* Achievements */}
        <View style={styles.achievementsSection}>
          <Text style={styles.sectionTitle}>Achievements</Text>
          <View style={styles.achievementsList}>
            {host.achievements.map((achievement) => (
              <View key={achievement.id} style={styles.achievementBadge}>
                <Award size={20} color={Colors.accent.main} />
                <Text style={styles.achievementText}>{achievement.title}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Host's Trips */}
        <View style={styles.tripsSection}>
          <Text style={styles.sectionTitle}>Trips by {host.name}</Text>
          {mockHostTrips.map((trip) => (
            <View key={trip.id} style={styles.tripCardWrapper}>
              <TripCard
                id={trip.id}
                title={trip.title}
                location={trip.location}
                price={trip.price}
                currency={trip.currency}
                rating={trip.rating}
                reviews={trip.reviews}
                image={trip.image}
                onPress={() => router.push(`/trip/${trip.id}`)}
              />
            </View>
          ))}
        </View>

        {/* Reviews */}
        <View style={styles.reviewsSection}>
          <Text style={styles.sectionTitle}>
            Reviews ({host.reviewCount})
          </Text>
          <FlatList
            data={mockReviews}
            renderItem={renderReview}
            scrollEnabled={false}
            showsVerticalScrollIndicator={false}
          />
        </View>
      </ScrollView>

      {/* Footer */}
      <View style={styles.footer}>
        <Button
          title="Contact Host"
          onPress={() => router.push(`/messages/${host.id}`)}
          size="large"
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.neutral.background,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.md,
    backgroundColor: Colors.neutral.surface,
    borderBottomWidth: 1,
    borderBottomColor: Colors.neutral.text.muted + '20',
  },
  headerTitle: {
    ...Typography.h2,
    color: Colors.neutral.text.primary,
  },
  scrollView: {
    flex: 1,
  },
  hostSection: {
    backgroundColor: Colors.neutral.surface,
    padding: Spacing.lg,
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: Colors.neutral.text.muted + '20',
  },
  hostAvatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    marginBottom: Spacing.md,
  },
  hostHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.sm,
  },
  hostName: {
    ...Typography.h1,
    color: Colors.neutral.text.primary,
    marginRight: Spacing.sm,
  },
  verifiedBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.semantic.success + '15',
    paddingHorizontal: Spacing.sm,
    paddingVertical: 4,
    borderRadius: BorderRadius.sm,
  },
  verifiedText: {
    ...Typography.caption,
    color: Colors.semantic.success,
    marginLeft: 4,
    fontWeight: '600',
  },
  hostRating: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  ratingText: {
    ...Typography.body,
    color: Colors.neutral.text.primary,
    marginLeft: Spacing.xs,
    fontWeight: '600',
  },
  hostBio: {
    ...Typography.body,
    color: Colors.neutral.text.secondary,
    textAlign: 'center',
    lineHeight: 24,
    marginBottom: Spacing.lg,
  },
  statsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.neutral.background,
    borderRadius: BorderRadius.lg,
    padding: Spacing.md,
    width: '100%',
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
  detailsSection: {
    backgroundColor: Colors.neutral.surface,
    margin: Spacing.md,
    padding: Spacing.md,
    borderRadius: BorderRadius.lg,
    ...Shadows.sm,
    gap: Spacing.md,
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  detailLabel: {
    ...Typography.body,
    color: Colors.neutral.text.secondary,
    flex: 1,
  },
  detailValue: {
    ...Typography.body,
    color: Colors.neutral.text.primary,
    fontWeight: '600',
    flex: 2,
    textAlign: 'right',
  },
  achievementsSection: {
    backgroundColor: Colors.neutral.surface,
    margin: Spacing.md,
    marginTop: 0,
    padding: Spacing.md,
    borderRadius: BorderRadius.lg,
    ...Shadows.sm,
  },
  sectionTitle: {
    ...Typography.h2,
    color: Colors.neutral.text.primary,
    marginBottom: Spacing.md,
  },
  achievementsList: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.sm,
  },
  achievementBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.accent.main + '15',
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.lg,
  },
  achievementText: {
    ...Typography.body,
    color: Colors.accent.dark,
    marginLeft: Spacing.xs,
    fontWeight: '600',
  },
  tripsSection: {
    margin: Spacing.md,
    marginTop: 0,
  },
  tripCardWrapper: {
    marginBottom: Spacing.md,
  },
  reviewsSection: {
    margin: Spacing.md,
    marginTop: 0,
    marginBottom: Spacing.xl,
  },
  reviewCard: {
    backgroundColor: Colors.neutral.surface,
    padding: Spacing.md,
    borderRadius: BorderRadius.lg,
    marginBottom: Spacing.md,
    ...Shadows.sm,
  },
  reviewHeader: {
    flexDirection: 'row',
    marginBottom: Spacing.md,
  },
  reviewerAvatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    marginRight: Spacing.md,
  },
  reviewerInfo: {
    flex: 1,
  },
  reviewerName: {
    ...Typography.h3,
    color: Colors.neutral.text.primary,
    marginBottom: Spacing.xs,
  },
  reviewMeta: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  ratingContainer: {
    flexDirection: 'row',
    marginRight: Spacing.sm,
  },
  reviewDate: {
    ...Typography.caption,
    color: Colors.neutral.text.secondary,
  },
  reviewComment: {
    ...Typography.body,
    color: Colors.neutral.text.secondary,
    lineHeight: 22,
  },
  footer: {
    backgroundColor: Colors.neutral.surface,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.md,
    borderTopWidth: 1,
    borderTopColor: Colors.neutral.text.muted + '20',
    ...Shadows.lg,
  },
});
