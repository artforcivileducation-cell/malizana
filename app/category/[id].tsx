import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  FlatList,
  Image,
} from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { ArrowLeft, SlidersHorizontal } from 'lucide-react-native';
import { TripCard } from '@/components/malizana/TripCard';
import { FilterSheet } from '@/components/malizana/FilterSheet';
import { Colors, Typography, Spacing, BorderRadius, Shadows } from '@/constants/design-tokens';
import { useLanguage } from '@/contexts/LanguageContext';

interface CategoryData {
  id: string;
  name: string;
  description: string;
  image: string;
  tripCount: number;
}

export default function CategoryScreen() {
  const router = useRouter();
  const params = useLocalSearchParams();
  const { t } = useLanguage();

  const [showFilters, setShowFilters] = useState(false);
  const [sortBy, setSortBy] = useState<'popularity' | 'price_low' | 'price_high' | 'rating'>(
    'popularity'
  );

  // Mock category data
  const categories: Record<string, CategoryData> = {
    safari: {
      id: 'safari',
      name: 'Safari Adventures',
      description:
        'Experience the thrill of African wildlife in their natural habitat. From the Big Five to stunning landscapes.',
      image:
        'https://images.pexels.com/photos/1591373/pexels-photo-1591373.jpeg?auto=compress&cs=tinysrgb&w=1200',
      tripCount: 45,
    },
    beach: {
      id: 'beach',
      name: 'Beach & Coast',
      description:
        'Relax on pristine beaches and explore coastal wonders. Diving, snorkeling, and island adventures.',
      image:
        'https://images.pexels.com/photos/457882/pexels-photo-457882.jpeg?auto=compress&cs=tinysrgb&w=1200',
      tripCount: 28,
    },
    cultural: {
      id: 'cultural',
      name: 'Cultural Experiences',
      description:
        'Immerse yourself in local traditions, visit villages, and learn about East African cultures.',
      image:
        'https://images.pexels.com/photos/2555774/pexels-photo-2555774.jpeg?auto=compress&cs=tinysrgb&w=1200',
      tripCount: 32,
    },
    hiking: {
      id: 'hiking',
      name: 'Hiking & Trekking',
      description:
        'Conquer mountains and explore scenic trails. From Kilimanjaro to hidden waterfalls.',
      image:
        'https://images.pexels.com/photos/1266810/pexels-photo-1266810.jpeg?auto=compress&cs=tinysrgb&w=1200',
      tripCount: 19,
    },
  };

  const categoryId = (params.id as string) || 'safari';
  const category = categories[categoryId] || categories.safari;

  // Mock trips for this category
  const mockTrips = [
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
    {
      id: 'trip_3c4d5e',
      slug: '7-day-serengeti-migration',
      title: '7-Day Serengeti Migration',
      location: 'Serengeti, Tanzania',
      price: 85000,
      currency: 'KES',
      rating: 5.0,
      reviews: 203,
      image:
        'https://images.pexels.com/photos/2356045/pexels-photo-2356045.jpeg?auto=compress&cs=tinysrgb&w=600',
    },
    {
      id: 'trip_4d5e6f',
      slug: '4-day-lake-nakuru-safari',
      title: '4-Day Lake Nakuru Safari',
      location: 'Lake Nakuru, Kenya',
      price: 42000,
      currency: 'KES',
      rating: 4.7,
      reviews: 67,
      image:
        'https://images.pexels.com/photos/2373201/pexels-photo-2373201.jpeg?auto=compress&cs=tinysrgb&w=600',
    },
    {
      id: 'trip_5e6f7g',
      slug: '6-day-tsavo-safari',
      title: '6-Day Tsavo Safari',
      location: 'Tsavo, Kenya',
      price: 48000,
      currency: 'KES',
      rating: 4.6,
      reviews: 95,
      image:
        'https://images.pexels.com/photos/1670732/pexels-photo-1670732.jpeg?auto=compress&cs=tinysrgb&w=600',
    },
  ];

  const handleTripPress = (tripId: string) => {
    router.push(`/trip/${tripId}`);
  };

  const renderTrip = ({ item }: { item: typeof mockTrips[0] }) => (
    <View style={styles.tripCardWrapper}>
      <TripCard
        id={item.id}
        title={item.title}
        location={item.location}
        price={item.price}
        currency={item.currency}
        rating={item.rating}
        reviews={item.reviews}
        image={item.image}
        onPress={() => handleTripPress(item.id)}
      />
    </View>
  );

  const sortOptions = [
    { value: 'popularity', label: 'Most Popular' },
    { value: 'price_low', label: 'Price: Low to High' },
    { value: 'price_high', label: 'Price: High to Low' },
    { value: 'rating', label: 'Highest Rated' },
  ];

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
        <Text style={styles.headerTitle}>{category.name}</Text>
        <TouchableOpacity
          onPress={() => setShowFilters(true)}
          accessibilityLabel="Show filters"
          accessibilityRole="button"
        >
          <SlidersHorizontal size={24} color={Colors.neutral.text.primary} />
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Category Header */}
        <View style={styles.categoryHeader}>
          <Image source={{ uri: category.image }} style={styles.categoryImage} />
          <View style={styles.categoryOverlay}>
            <Text style={styles.categoryTitle}>{category.name}</Text>
            <Text style={styles.categoryCount}>{category.tripCount} trips available</Text>
          </View>
        </View>

        {/* Description */}
        <View style={styles.descriptionSection}>
          <Text style={styles.description}>{category.description}</Text>
        </View>

        {/* Sort Options */}
        <View style={styles.sortSection}>
          <Text style={styles.sortLabel}>Sort by:</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            <View style={styles.sortButtons}>
              {sortOptions.map((option) => (
                <TouchableOpacity
                  key={option.value}
                  style={[
                    styles.sortButton,
                    sortBy === option.value && styles.sortButtonActive,
                  ]}
                  onPress={() => setSortBy(option.value as typeof sortBy)}
                >
                  <Text
                    style={[
                      styles.sortButtonText,
                      sortBy === option.value && styles.sortButtonTextActive,
                    ]}
                  >
                    {option.label}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </ScrollView>
        </View>

        {/* Trips List */}
        <View style={styles.tripsSection}>
          <FlatList
            data={mockTrips}
            renderItem={renderTrip}
            scrollEnabled={false}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.tripsList}
          />
        </View>
      </ScrollView>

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
    textAlign: 'center',
  },
  scrollView: {
    flex: 1,
  },
  categoryHeader: {
    height: 200,
    position: 'relative',
  },
  categoryImage: {
    width: '100%',
    height: '100%',
  },
  categoryOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    padding: Spacing.lg,
  },
  categoryTitle: {
    ...Typography.h1,
    color: Colors.neutral.surface,
    marginBottom: Spacing.xs,
  },
  categoryCount: {
    ...Typography.body,
    color: Colors.neutral.surface,
  },
  descriptionSection: {
    backgroundColor: Colors.neutral.surface,
    padding: Spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: Colors.neutral.text.muted + '20',
  },
  description: {
    ...Typography.body,
    color: Colors.neutral.text.secondary,
    lineHeight: 24,
  },
  sortSection: {
    backgroundColor: Colors.neutral.surface,
    paddingVertical: Spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: Colors.neutral.text.muted + '20',
  },
  sortLabel: {
    ...Typography.body,
    color: Colors.neutral.text.secondary,
    marginBottom: Spacing.sm,
    paddingHorizontal: Spacing.md,
  },
  sortButtons: {
    flexDirection: 'row',
    paddingHorizontal: Spacing.md,
    gap: Spacing.sm,
  },
  sortButton: {
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.lg,
    backgroundColor: Colors.neutral.background,
    borderWidth: 1,
    borderColor: Colors.neutral.text.muted + '30',
  },
  sortButtonActive: {
    backgroundColor: Colors.primary.main,
    borderColor: Colors.primary.main,
  },
  sortButtonText: {
    ...Typography.body,
    color: Colors.neutral.text.secondary,
  },
  sortButtonTextActive: {
    color: Colors.neutral.surface,
    fontWeight: '600',
  },
  tripsSection: {
    padding: Spacing.md,
  },
  tripsList: {
    gap: Spacing.md,
  },
  tripCardWrapper: {
    marginBottom: Spacing.md,
  },
});
