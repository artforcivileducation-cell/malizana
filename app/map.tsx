import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  ScrollView,
  Dimensions,
} from 'react-native';
import { useRouter } from 'expo-router';
import { ArrowLeft, MapPin, SlidersHorizontal, List } from 'lucide-react-native';
import { TripCard } from '@/components/malizana/TripCard';
import { FilterSheet } from '@/components/malizana/FilterSheet';
import { Colors, Typography, Spacing, BorderRadius, Shadows } from '@/constants/design-tokens';
import { useLanguage } from '@/contexts/LanguageContext';

const { width, height } = Dimensions.get('window');

interface TripLocation {
  id: string;
  title: string;
  location: string;
  price: number;
  currency: string;
  rating: number;
  reviews: number;
  image: string;
  latitude: number;
  longitude: number;
}

export default function MapScreen() {
  const router = useRouter();
  const { t } = useLanguage();

  const [showFilters, setShowFilters] = useState(false);
  const [selectedTrip, setSelectedTrip] = useState<TripLocation | null>(null);
  const [viewMode, setViewMode] = useState<'map' | 'list'>('map');

  // Mock trip locations
  const tripLocations: TripLocation[] = [
    {
      id: 'trip_9a1f2b',
      title: '3-Day Maasai Mara Safari',
      location: 'Maasai Mara, Kenya',
      price: 35000,
      currency: 'KES',
      rating: 4.8,
      reviews: 142,
      image:
        'https://images.pexels.com/photos/1591373/pexels-photo-1591373.jpeg?auto=compress&cs=tinysrgb&w=600',
      latitude: -1.4061,
      longitude: 35.0305,
    },
    {
      id: 'trip_2b3c4d',
      title: '5-Day Amboseli Adventure',
      location: 'Amboseli, Kenya',
      price: 55000,
      currency: 'KES',
      rating: 4.9,
      reviews: 89,
      image:
        'https://images.pexels.com/photos/631317/pexels-photo-631317.jpeg?auto=compress&cs=tinysrgb&w=600',
      latitude: -2.6527,
      longitude: 37.2606,
    },
    {
      id: 'trip_3c4d5e',
      title: '7-Day Serengeti Migration',
      location: 'Serengeti, Tanzania',
      price: 85000,
      currency: 'KES',
      rating: 5.0,
      reviews: 203,
      image:
        'https://images.pexels.com/photos/2356045/pexels-photo-2356045.jpeg?auto=compress&cs=tinysrgb&w=600',
      latitude: -2.3333,
      longitude: 34.8333,
    },
    {
      id: 'trip_4d5e6f',
      title: '4-Day Lake Nakuru Safari',
      location: 'Lake Nakuru, Kenya',
      price: 42000,
      currency: 'KES',
      rating: 4.7,
      reviews: 67,
      image:
        'https://images.pexels.com/photos/2373201/pexels-photo-2373201.jpeg?auto=compress&cs=tinysrgb&w=600',
      latitude: -0.3031,
      longitude: 36.08,
    },
  ];

  const handleTripPress = (tripId: string) => {
    router.push(`/trip/${tripId}`);
  };

  const handleMarkerPress = (trip: TripLocation) => {
    setSelectedTrip(trip);
  };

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
        <Text style={styles.headerTitle}>Explore Map</Text>
        <View style={styles.headerActions}>
          <TouchableOpacity
            onPress={() => setViewMode(viewMode === 'map' ? 'list' : 'map')}
            style={styles.headerButton}
          >
            {viewMode === 'map' ? (
              <List size={24} color={Colors.neutral.text.primary} />
            ) : (
              <MapPin size={24} color={Colors.neutral.text.primary} />
            )}
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => setShowFilters(true)}
            style={styles.headerButton}
            accessibilityLabel="Show filters"
            accessibilityRole="button"
          >
            <SlidersHorizontal size={24} color={Colors.neutral.text.primary} />
          </TouchableOpacity>
        </View>
      </View>

      {/* Map Placeholder */}
      {viewMode === 'map' && (
        <View style={styles.mapContainer}>
          <View style={styles.mapPlaceholder}>
            <MapPin size={48} color={Colors.primary.main} />
            <Text style={styles.mapPlaceholderText}>Interactive Map View</Text>
            <Text style={styles.mapPlaceholderSubtext}>
              {tripLocations.length} trips in this area
            </Text>
          </View>

          {/* Map Markers Overlay */}
          <View style={styles.markersContainer}>
            {tripLocations.map((trip, index) => (
              <TouchableOpacity
                key={trip.id}
                style={[
                  styles.marker,
                  {
                    left: `${20 + index * 15}%`,
                    top: `${30 + index * 10}%`,
                  },
                  selectedTrip?.id === trip.id && styles.markerSelected,
                ]}
                onPress={() => handleMarkerPress(trip)}
              >
                <Text style={styles.markerText}>
                  {new Intl.NumberFormat('en-KE', {
                    style: 'currency',
                    currency: trip.currency,
                    minimumFractionDigits: 0,
                  }).format(trip.price)}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          {/* Selected Trip Card */}
          {selectedTrip && (
            <View style={styles.selectedTripContainer}>
              <TripCard
                id={selectedTrip.id}
                title={selectedTrip.title}
                location={selectedTrip.location}
                price={selectedTrip.price}
                currency={selectedTrip.currency}
                rating={selectedTrip.rating}
                reviews={selectedTrip.reviews}
                image={selectedTrip.image}
                onPress={() => handleTripPress(selectedTrip.id)}
              />
              <TouchableOpacity
                style={styles.closeButton}
                onPress={() => setSelectedTrip(null)}
              >
                <Text style={styles.closeButtonText}>✕</Text>
              </TouchableOpacity>
            </View>
          )}
        </View>
      )}

      {/* List View */}
      {viewMode === 'list' && (
        <ScrollView style={styles.listContainer} showsVerticalScrollIndicator={false}>
          <View style={styles.listHeader}>
            <Text style={styles.listHeaderText}>
              {tripLocations.length} trips found
            </Text>
          </View>
          {tripLocations.map((trip) => (
            <View key={trip.id} style={styles.listItem}>
              <TripCard
                id={trip.id}
                title={trip.title}
                location={trip.location}
                price={trip.price}
                currency={trip.currency}
                rating={trip.rating}
                reviews={trip.reviews}
                image={trip.image}
                onPress={() => handleTripPress(trip.id)}
              />
            </View>
          ))}
        </ScrollView>
      )}

      {/* Filter Sheet */}
      <FilterSheet
        visible={showFilters}
        onClose={() => setShowFilters(false)}
        onApply={(filters) => {
          setShowFilters(false);
        }}
      />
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
    flex: 1,
    marginLeft: Spacing.md,
  },
  headerActions: {
    flexDirection: 'row',
    gap: Spacing.sm,
  },
  headerButton: {
    padding: Spacing.xs,
  },
  mapContainer: {
    flex: 1,
    position: 'relative',
  },
  mapPlaceholder: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: Colors.neutral.background,
  },
  mapPlaceholderText: {
    ...Typography.h2,
    color: Colors.neutral.text.primary,
    marginTop: Spacing.md,
  },
  mapPlaceholderSubtext: {
    ...Typography.body,
    color: Colors.neutral.text.secondary,
    marginTop: Spacing.xs,
  },
  markersContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    pointerEvents: 'box-none',
  },
  marker: {
    position: 'absolute',
    backgroundColor: Colors.neutral.surface,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.lg,
    borderWidth: 2,
    borderColor: Colors.primary.main,
    ...Shadows.md,
  },
  markerSelected: {
    backgroundColor: Colors.primary.main,
    transform: [{ scale: 1.1 }],
  },
  markerText: {
    ...Typography.body,
    color: Colors.neutral.text.primary,
    fontWeight: '700',
  },
  selectedTripContainer: {
    position: 'absolute',
    bottom: Spacing.md,
    left: Spacing.md,
    right: Spacing.md,
  },
  closeButton: {
    position: 'absolute',
    top: Spacing.sm,
    right: Spacing.sm,
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: Colors.neutral.surface,
    justifyContent: 'center',
    alignItems: 'center',
    ...Shadows.md,
  },
  closeButtonText: {
    fontSize: 18,
    color: Colors.neutral.text.primary,
    fontWeight: '600',
  },
  listContainer: {
    flex: 1,
  },
  listHeader: {
    padding: Spacing.md,
    backgroundColor: Colors.neutral.surface,
    borderBottomWidth: 1,
    borderBottomColor: Colors.neutral.text.muted + '20',
  },
  listHeaderText: {
    ...Typography.body,
    color: Colors.neutral.text.secondary,
  },
  listItem: {
    padding: Spacing.md,
  },
});
