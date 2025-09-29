import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, SafeAreaView, ScrollView, TouchableOpacity, Image, FlatList } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { ArrowLeft, Heart, Share, Star, Users, Calendar, MapPin, Shield, Wifi, Car } from 'lucide-react-native';
import { Button } from '@/components/ui/Button';
import { Colors, Typography, Spacing, BorderRadius, Shadows } from '@/constants/design-tokens';
import { useAnalytics } from '@/hooks/useAnalytics';
import { useLanguage } from '@/contexts/LanguageContext';
import { Trip } from '@/types/trip';

// Mock trip data - in real app this would come from API
const mockTrip: Trip = {
  id: 'trip_9a1f2b',
  slug: '3-day-maasai-mara-safari',
  title: '3-Day Maasai Mara Safari',
  subtitle: 'Classic wildlife safari with professional guide',
  currency: 'KES',
  price_per_person: 35000,
  price_currency: 'KES',
  price_breakdown: {
    base: 30000,
    park_fees: 3000,
    transport: 1500,
    taxes: 500,
  },
  duration_days: 3,
  group_size_max: 6,
  group_size_min: 1,
  private_option: true,
  images: [
    {
      url: 'https://images.pexels.com/photos/1591373/pexels-photo-1591373.jpeg?auto=compress&cs=tinysrgb&w=800',
      w: 1600,
      h: 900,
    },
    {
      url: 'https://images.pexels.com/photos/631317/pexels-photo-631317.jpeg?auto=compress&cs=tinysrgb&w=800',
      w: 1600,
      h: 900,
    },
    {
      url: 'https://images.pexels.com/photos/2373201/pexels-photo-2373201.jpeg?auto=compress&cs=tinysrgb&w=800',
      w: 1600,
      h: 900,
    },
  ],
  location: {
    region: 'Maasai Mara',
    country: 'Kenya',
    lat: -1.4061,
    lng: 35.0305,
  },
  tags: ['safari', 'wildlife', 'family', 'budget'],
  highlights: ['Park fees included', 'Pickup from Nairobi', '2 nights lodging', 'Professional guide', 'Game drives'],
  host: {
    id: 'host_55c3',
    name: 'John Mwangi',
    rating: 4.9,
    verified: true,
    avatar: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=150',
  },
  rating_avg: 4.8,
  rating_count: 142,
  cancellation_policy: {
    type: 'moderate',
    refund_percent: 80,
    cutoff_hours: 72,
  },
  availability: {
    calendar_token: 'abc123',
  },
  created_at: '2025-09-01T09:00:00Z',
  updated_at: '2025-09-21T08:00:00Z',
  status: 'published',
};

const itinerary = [
  {
    day: 1,
    title: 'Arrival & First Game Drive',
    description: 'Pickup from Nairobi, drive to Maasai Mara, afternoon game drive',
    activities: ['Hotel pickup', 'Scenic drive', 'Check-in at lodge', 'Afternoon game drive'],
  },
  {
    day: 2,
    title: 'Full Day Safari',
    description: 'Early morning and evening game drives with lunch at the lodge',
    activities: ['Early morning game drive', 'Breakfast in the wild', 'Rest at lodge', 'Evening game drive'],
  },
  {
    day: 3,
    title: 'Final Game Drive & Departure',
    description: 'Morning game drive and return to Nairobi',
    activities: ['Final game drive', 'Brunch', 'Drive back to Nairobi', 'Drop-off at hotel'],
  },
];

export default function TripDetailScreen() {
  const router = useRouter();
  const params = useLocalSearchParams();
  const { t } = useLanguage();
  const { trackTripDetailView } = useAnalytics();
  
  const [trip] = useState<Trip>(mockTrip);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isSaved, setIsSaved] = useState(false);
  const [showFullItinerary, setShowFullItinerary] = useState(false);

  useEffect(() => {
    if (params.id) {
      trackTripDetailView(params.id as string);
    }
  }, [params.id]);

  const formatPrice = (price: number, currency: string) => {
    return new Intl.NumberFormat('en-KE', {
      style: 'currency',
      currency: currency,
      minimumFractionDigits: 0,
    }).format(price);
  };

  const handleSave = () => {
    setIsSaved(!isSaved);
  };

  const handleShare = () => {
    // In real app, implement native sharing
    console.log('Share trip:', trip.title);
  };

  const handleCheckAvailability = () => {
    router.push(`/trip/${trip.id}/availability`);
  };

  const handleContactHost = () => {
    router.push(`/host/${trip.host.id}`);
  };

  const renderImage = ({ item, index }: { item: typeof trip.images[0], index: number }) => (
    <Image
      source={{ uri: item.url }}
      style={styles.galleryImage}
      resizeMode="cover"
    />
  );

  const renderItineraryDay = ({ item }: { item: typeof itinerary[0] }) => (
    <View style={styles.itineraryDay}>
      <View style={styles.dayHeader}>
        <View style={styles.dayNumber}>
          <Text style={styles.dayNumberText}>{item.day}</Text>
        </View>
        <View style={styles.dayContent}>
          <Text style={styles.dayTitle}>{item.title}</Text>
          <Text style={styles.dayDescription}>{item.description}</Text>
        </View>
      </View>
      
      {showFullItinerary && (
        <View style={styles.dayActivities}>
          {item.activities.map((activity, index) => (
            <View key={index} style={styles.activityItem}>
              <View style={styles.activityDot} />
              <Text style={styles.activityText}>{activity}</Text>
            </View>
          ))}
        </View>
      )}
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity
            style={styles.headerButton}
            onPress={() => router.back()}
            accessibilityLabel="Go back"
            accessibilityRole="button">
            <ArrowLeft size={24} color={Colors.neutral.surface} />
          </TouchableOpacity>
          
          <View style={styles.headerActions}>
            <TouchableOpacity
              style={styles.headerButton}
              onPress={handleShare}
              accessibilityLabel="Share trip"
              accessibilityRole="button">
              <Share size={24} color={Colors.neutral.surface} />
            </TouchableOpacity>
            
            <TouchableOpacity
              style={styles.headerButton}
              onPress={handleSave}
              accessibilityLabel={isSaved ? 'Remove from saved' : 'Save trip'}
              accessibilityRole="button">
              <Heart
                size={24}
                color={isSaved ? Colors.semantic.danger : Colors.neutral.surface}
                fill={isSaved ? Colors.semantic.danger : 'transparent'}
              />
            </TouchableOpacity>
          </View>
        </View>

        {/* Image Gallery */}
        <View style={styles.galleryContainer}>
          <FlatList
            data={trip.images}
            renderItem={renderImage}
            horizontal
            pagingEnabled
            showsHorizontalScrollIndicator={false}
            onMomentumScrollEnd={(event) => {
              const index = Math.round(event.nativeEvent.contentOffset.x / event.nativeEvent.layoutMeasurement.width);
              setCurrentImageIndex(index);
            }}
          />
          
          {/* Image Dots */}
          <View style={styles.imageDots}>
            {trip.images.map((_, index) => (
              <View
                key={index}
                style={[
                  styles.imageDot,
                  index === currentImageIndex && styles.imageDotActive,
                ]}
              />
            ))}
          </View>
        </View>

        {/* Content */}
        <View style={styles.content}>
          {/* Title & Location */}
          <View style={styles.titleSection}>
            <Text style={styles.title}>{trip.title}</Text>
            <Text style={styles.subtitle}>{trip.subtitle}</Text>
            
            <View style={styles.locationRow}>
              <MapPin size={16} color={Colors.neutral.text.secondary} />
              <Text style={styles.locationText}>
                {trip.location.region}, {trip.location.country}
              </Text>
            </View>
          </View>

          {/* Meta Info */}
          <View style={styles.metaSection}>
            <View style={styles.metaItem}>
              <Calendar size={20} color={Colors.primary.main} />
              <Text style={styles.metaText}>
                {trip.duration_days} day{trip.duration_days > 1 ? 's' : ''}
              </Text>
            </View>
            
            <View style={styles.metaItem}>
              <Users size={20} color={Colors.primary.main} />
              <Text style={styles.metaText}>
                {trip.group_size_min}-{trip.group_size_max} guests
              </Text>
            </View>
            
            <View style={styles.metaItem}>
              <Star size={20} color={Colors.accent.main} fill={Colors.accent.main} />
              <Text style={styles.metaText}>
                {trip.rating_avg} ({trip.rating_count} reviews)
              </Text>
            </View>
          </View>

          {/* Host Card */}
          <View style={styles.hostCard}>
            <Image
              source={{ uri: trip.host.avatar }}
              style={styles.hostAvatar}
            />
            <View style={styles.hostInfo}>
              <View style={styles.hostHeader}>
                <Text style={styles.hostName}>{trip.host.name}</Text>
                {trip.host.verified && (
                  <Shield size={16} color={Colors.semantic.success} />
                )}
              </View>
              <View style={styles.hostRating}>
                <Star size={14} color={Colors.accent.main} fill={Colors.accent.main} />
                <Text style={styles.hostRatingText}>{trip.host.rating}</Text>
              </View>
            </View>
            <Button
              title="Contact"
              onPress={handleContactHost}
              variant="ghost"
              size="small"
            />
          </View>

          {/* Highlights */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>What's Included</Text>
            <View style={styles.highlightsList}>
              {trip.highlights.map((highlight, index) => (
                <View key={index} style={styles.highlightItem}>
                  <View style={styles.highlightDot} />
                  <Text style={styles.highlightText}>{highlight}</Text>
                </View>
              ))}
            </View>
          </View>

          {/* Itinerary */}
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Itinerary</Text>
              <TouchableOpacity
                onPress={() => setShowFullItinerary(!showFullItinerary)}>
                <Text style={styles.toggleText}>
                  {showFullItinerary ? 'Show less' : 'Show details'}
                </Text>
              </TouchableOpacity>
            </View>
            
            <FlatList
              data={itinerary}
              renderItem={renderItineraryDay}
              scrollEnabled={false}
              showsVerticalScrollIndicator={false}
            />
          </View>

          {/* Price Breakdown */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Price Breakdown</Text>
            <View style={styles.priceBreakdown}>
              <View style={styles.priceRow}>
                <Text style={styles.priceLabel}>Base price</Text>
                <Text style={styles.priceValue}>
                  {formatPrice(trip.price_breakdown.base, trip.currency)}
                </Text>
              </View>
              <View style={styles.priceRow}>
                <Text style={styles.priceLabel}>Park fees</Text>
                <Text style={styles.priceValue}>
                  {formatPrice(trip.price_breakdown.park_fees, trip.currency)}
                </Text>
              </View>
              <View style={styles.priceRow}>
                <Text style={styles.priceLabel}>Transport</Text>
                <Text style={styles.priceValue}>
                  {formatPrice(trip.price_breakdown.transport, trip.currency)}
                </Text>
              </View>
              <View style={styles.priceRow}>
                <Text style={styles.priceLabel}>Taxes</Text>
                <Text style={styles.priceValue}>
                  {formatPrice(trip.price_breakdown.taxes, trip.currency)}
                </Text>
              </View>
              <View style={[styles.priceRow, styles.totalRow]}>
                <Text style={styles.totalLabel}>Total per person</Text>
                <Text style={styles.totalValue}>
                  {formatPrice(trip.price_per_person, trip.currency)}
                </Text>
              </View>
            </View>
          </View>
        </View>
      </ScrollView>

      {/* Sticky Footer */}
      <View style={styles.footer}>
        <View style={styles.priceContainer}>
          <Text style={styles.footerPrice}>
            {formatPrice(trip.price_per_person, trip.currency)}
          </Text>
          <Text style={styles.footerPriceLabel}>per person</Text>
        </View>
        <Button
          title="Check Availability"
          onPress={handleCheckAvailability}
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
  scrollView: {
    flex: 1,
  },
  header: {
    position: 'absolute',
    top: 50,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: Spacing.md,
    zIndex: 10,
  },
  headerButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerActions: {
    flexDirection: 'row',
    gap: Spacing.sm,
  },
  galleryContainer: {
    height: 300,
    position: 'relative',
  },
  galleryImage: {
    width: 400,
    height: 300,
  },
  imageDots: {
    position: 'absolute',
    bottom: Spacing.md,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'center',
  },
  imageDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: 'rgba(255, 255, 255, 0.5)',
    marginHorizontal: 4,
  },
  imageDotActive: {
    backgroundColor: Colors.neutral.surface,
    width: 24,
  },
  content: {
    padding: Spacing.md,
  },
  titleSection: {
    marginBottom: Spacing.lg,
  },
  title: {
    ...Typography.h1,
    color: Colors.neutral.text.primary,
    marginBottom: Spacing.xs,
  },
  subtitle: {
    ...Typography.body,
    color: Colors.neutral.text.secondary,
    marginBottom: Spacing.md,
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  locationText: {
    ...Typography.body,
    color: Colors.neutral.text.secondary,
    marginLeft: Spacing.xs,
  },
  metaSection: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    backgroundColor: Colors.neutral.surface,
    borderRadius: BorderRadius.lg,
    padding: Spacing.md,
    marginBottom: Spacing.lg,
    ...Shadows.sm,
  },
  metaItem: {
    alignItems: 'center',
  },
  metaText: {
    ...Typography.caption,
    color: Colors.neutral.text.secondary,
    marginTop: Spacing.xs,
    textAlign: 'center',
  },
  hostCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.neutral.surface,
    borderRadius: BorderRadius.lg,
    padding: Spacing.md,
    marginBottom: Spacing.lg,
    ...Shadows.sm,
  },
  hostAvatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    marginRight: Spacing.md,
  },
  hostInfo: {
    flex: 1,
  },
  hostHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.xs,
  },
  hostName: {
    ...Typography.h3,
    color: Colors.neutral.text.primary,
    marginRight: Spacing.xs,
  },
  hostRating: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  hostRatingText: {
    ...Typography.caption,
    color: Colors.neutral.text.secondary,
    marginLeft: Spacing.xs,
  },
  section: {
    marginBottom: Spacing.xl,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  sectionTitle: {
    ...Typography.h2,
    color: Colors.neutral.text.primary,
  },
  toggleText: {
    ...Typography.body,
    color: Colors.primary.main,
    fontWeight: '600',
  },
  highlightsList: {
    gap: Spacing.sm,
  },
  highlightItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  highlightDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: Colors.semantic.success,
    marginRight: Spacing.md,
  },
  highlightText: {
    ...Typography.body,
    color: Colors.neutral.text.primary,
  },
  itineraryDay: {
    marginBottom: Spacing.lg,
  },
  dayHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  dayNumber: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: Colors.primary.main,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: Spacing.md,
  },
  dayNumberText: {
    ...Typography.body,
    color: Colors.neutral.surface,
    fontWeight: '600',
  },
  dayContent: {
    flex: 1,
  },
  dayTitle: {
    ...Typography.h3,
    color: Colors.neutral.text.primary,
    marginBottom: Spacing.xs,
  },
  dayDescription: {
    ...Typography.body,
    color: Colors.neutral.text.secondary,
  },
  dayActivities: {
    marginLeft: 46,
    marginTop: Spacing.md,
    gap: Spacing.sm,
  },
  activityItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  activityDot: {
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: Colors.neutral.text.muted,
    marginRight: Spacing.md,
  },
  activityText: {
    ...Typography.caption,
    color: Colors.neutral.text.secondary,
  },
  priceBreakdown: {
    backgroundColor: Colors.neutral.surface,
    borderRadius: BorderRadius.lg,
    padding: Spacing.md,
    ...Shadows.sm,
  },
  priceRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: Spacing.sm,
  },
  priceLabel: {
    ...Typography.body,
    color: Colors.neutral.text.secondary,
  },
  priceValue: {
    ...Typography.body,
    color: Colors.neutral.text.primary,
    fontWeight: '500',
  },
  totalRow: {
    borderTopWidth: 1,
    borderTopColor: Colors.neutral.text.muted + '30',
    marginTop: Spacing.sm,
    paddingTop: Spacing.md,
  },
  totalLabel: {
    ...Typography.h3,
    color: Colors.neutral.text.primary,
  },
  totalValue: {
    ...Typography.h3,
    color: Colors.primary.main,
    fontWeight: '700',
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: Colors.neutral.surface,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.md,
    borderTopWidth: 1,
    borderTopColor: Colors.neutral.text.muted + '20',
    ...Shadows.lg,
  },
  priceContainer: {
    flex: 1,
  },
  footerPrice: {
    ...Typography.h2,
    color: Colors.primary.main,
    fontWeight: '700',
  },
  footerPriceLabel: {
    ...Typography.caption,
    color: Colors.neutral.text.secondary,
  },
});