import React, { useState } from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { Heart, Star, Users, Calendar, MapPin } from 'lucide-react-native';
import { Trip } from '@/types/trip';
import { Colors, Typography, BorderRadius, Spacing, Shadows } from '@/constants/design-tokens';
import { useAnalytics } from '@/hooks/useAnalytics';

interface TripCardProps {
  trip: Trip;
  variant?: 'default' | 'compact' | 'list' | 'map-overlay';
  onPress?: (trip: Trip) => void;
  onSave?: (tripId: string) => void;
  saved?: boolean;
  position?: number;
}

export const TripCard: React.FC<TripCardProps> = ({
  trip,
  variant = 'default',
  onPress,
  onSave,
  saved = false,
  position = 0,
}) => {
  const [isSaved, setIsSaved] = useState(saved);
  const { trackTripCardTap, trackTripSaved } = useAnalytics();

  const handlePress = () => {
    trackTripCardTap(trip.id, position);
    onPress?.(trip);
  };

  const handleSave = () => {
    const newSavedState = !isSaved;
    setIsSaved(newSavedState);
    trackTripSaved(trip.id);
    onSave?.(trip.id);
  };

  const formatPrice = (price: number, currency: string) => {
    return new Intl.NumberFormat('en-KE', {
      style: 'currency',
      currency: currency,
      minimumFractionDigits: 0,
    }).format(price);
  };

  const getCardStyle = () => {
    switch (variant) {
      case 'compact':
        return [styles.card, styles.compactCard];
      case 'list':
        return [styles.card, styles.listCard];
      case 'map-overlay':
        return [styles.card, styles.mapOverlayCard];
      default:
        return styles.card;
    }
  };

  const getImageStyle = () => {
    switch (variant) {
      case 'compact':
        return styles.compactImage;
      case 'list':
        return styles.listImage;
      case 'map-overlay':
        return styles.mapOverlayImage;
      default:
        return styles.image;
    }
  };

  return (
    <TouchableOpacity
      style={getCardStyle()}
      onPress={handlePress}
      accessibilityLabel={`Trip: ${trip.title}, ${trip.duration_days} days, ${formatPrice(trip.price_per_person, trip.currency)}`}
      accessibilityRole="button">
      
      <View style={styles.imageContainer}>
        <Image
          source={{ uri: trip.images[0]?.url }}
          style={getImageStyle()}
          resizeMode="cover"
        />
        
        {/* Save button */}
        <TouchableOpacity
          style={styles.saveButton}
          onPress={handleSave}
          accessibilityLabel={isSaved ? 'Remove from saved trips' : 'Save trip'}
          accessibilityRole="button">
          <Heart
            size={20}
            color={isSaved ? Colors.semantic.danger : Colors.neutral.surface}
            fill={isSaved ? Colors.semantic.danger : 'transparent'}
          />
        </TouchableOpacity>

        {/* Badges */}
        {trip.private_option && (
          <View style={[styles.badge, styles.privateBadge]}>
            <Text style={styles.badgeText}>Private</Text>
          </View>
        )}
      </View>

      <View style={styles.content}>
        <View style={styles.header}>
          <Text style={styles.title} numberOfLines={2}>
            {trip.title}
          </Text>
          
          <View style={styles.location}>
            <MapPin size={14} color={Colors.neutral.text.secondary} />
            <Text style={styles.locationText}>
              {trip.location.region}, {trip.location.country}
            </Text>
          </View>
        </View>

        <View style={styles.meta}>
          <View style={styles.metaItem}>
            <Calendar size={14} color={Colors.neutral.text.secondary} />
            <Text style={styles.metaText}>
              {trip.duration_days} day{trip.duration_days > 1 ? 's' : ''}
            </Text>
          </View>

          <View style={styles.metaItem}>
            <Users size={14} color={Colors.neutral.text.secondary} />
            <Text style={styles.metaText}>
              {trip.group_size_min}-{trip.group_size_max} guests
            </Text>
          </View>

          <View style={styles.metaItem}>
            <Star size={14} color={Colors.accent.main} fill={Colors.accent.main} />
            <Text style={styles.metaText}>
              {trip.rating_avg} ({trip.rating_count})
            </Text>
          </View>
        </View>

        <View style={styles.footer}>
          <View style={styles.priceContainer}>
            <Text style={styles.price}>
              {formatPrice(trip.price_per_person, trip.currency)}
            </Text>
            <Text style={styles.priceLabel}>per person</Text>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.neutral.surface,
    borderRadius: BorderRadius.lg,
    ...Shadows.md,
    marginBottom: Spacing.md,
  },
  compactCard: {
    flexDirection: 'row',
    marginBottom: Spacing.sm,
  },
  listCard: {
    marginHorizontal: Spacing.md,
  },
  mapOverlayCard: {
    maxWidth: 280,
    marginBottom: 0,
  },
  imageContainer: {
    position: 'relative',
  },
  image: {
    width: '100%',
    height: 160,
    borderTopLeftRadius: BorderRadius.lg,
    borderTopRightRadius: BorderRadius.lg,
  },
  compactImage: {
    width: 120,
    height: 90,
    borderTopLeftRadius: BorderRadius.lg,
    borderBottomLeftRadius: BorderRadius.lg,
  },
  listImage: {
    width: '100%',
    height: 180,
    borderTopLeftRadius: BorderRadius.lg,
    borderTopRightRadius: BorderRadius.lg,
  },
  mapOverlayImage: {
    width: '100%',
    height: 120,
    borderTopLeftRadius: BorderRadius.lg,
    borderTopRightRadius: BorderRadius.lg,
  },
  saveButton: {
    position: 'absolute',
    top: Spacing.sm,
    right: Spacing.sm,
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(0, 0, 0, 0.3)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  badge: {
    position: 'absolute',
    bottom: Spacing.sm,
    left: Spacing.sm,
    paddingHorizontal: Spacing.sm,
    paddingVertical: Spacing.xs,
    borderRadius: BorderRadius.sm,
  },
  privateBadge: {
    backgroundColor: Colors.primary.main,
  },
  badgeText: {
    ...Typography.caption,
    color: Colors.neutral.surface,
    fontWeight: '600',
  },
  content: {
    padding: Spacing.md,
    flex: 1,
  },
  header: {
    marginBottom: Spacing.sm,
  },
  title: {
    ...Typography.h3,
    color: Colors.neutral.text.primary,
    marginBottom: Spacing.xs,
  },
  location: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  locationText: {
    ...Typography.caption,
    color: Colors.neutral.text.secondary,
    marginLeft: Spacing.xs,
  },
  meta: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.md,
    flexWrap: 'wrap',
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: Spacing.md,
    marginBottom: Spacing.xs,
  },
  metaText: {
    ...Typography.caption,
    color: Colors.neutral.text.secondary,
    marginLeft: Spacing.xs,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  priceContainer: {
    flex: 1,
  },
  price: {
    ...Typography.h3,
    color: Colors.primary.main,
    fontWeight: '700',
  },
  priceLabel: {
    ...Typography.caption,
    color: Colors.neutral.text.secondary,
  },
});