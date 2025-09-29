import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, SafeAreaView, TouchableOpacity, ScrollView, FlatList, ImageBackground } from 'react-native';
import { useRouter } from 'expo-router';
import { SearchInput } from '@/components/malizana/SearchInput';
import { TripCard } from '@/components/malizana/TripCard';
import { Chip } from '@/components/malizana/Chip';
import { FilterSheet } from '@/components/malizana/FilterSheet';
import { Map, Sliders } from 'lucide-react-native';
import { Colors, Typography, Spacing } from '@/constants/design-tokens';
import { useSearch } from '@/hooks/useSearch';
import { useAnalytics } from '@/hooks/useAnalytics';
import { useLanguage } from '@/contexts/LanguageContext';
import { Trip, SearchFilters, Category } from '@/types/trip';

const categories: Category[] = [
  { id: 'safari', name: 'Safari', name_sw: 'Safari', icon: '🦁', image_url: '', description: '', trip_count: 24 },
  { id: 'beach', name: 'Beach', name_sw: 'Pwani', icon: '🏖️', image_url: '', description: '', trip_count: 18 },
  { id: 'culture', name: 'Culture', name_sw: 'Utamaduni', icon: '🏛️', image_url: '', description: '', trip_count: 12 },
  { id: 'hiking', name: 'Hiking', name_sw: 'Kupanda', icon: '🥾', image_url: '', description: '', trip_count: 15 },
  { id: 'weekend', name: 'Weekend', name_sw: 'Wikendi', icon: '📅', image_url: '', description: '', trip_count: 22 },
  { id: 'family', name: 'Family', name_sw: 'Familia', icon: '👨‍👩‍👧‍👦', image_url: '', description: '', trip_count: 19 },
];

const heroTrips = [
  {
    id: 'hero_1',
    title: 'Maasai Mara Great Migration',
    subtitle: 'Witness the world\'s greatest wildlife spectacle',
    image: 'https://images.pexels.com/photos/1591373/pexels-photo-1591373.jpeg?auto=compress&cs=tinysrgb&w=800',
    price: 'From KES 45,000',
  },
  {
    id: 'hero_2',
    title: 'Zanzibar Beach Paradise',
    subtitle: 'Crystal clear waters and pristine beaches',
    image: 'https://images.pexels.com/photos/1320684/pexels-photo-1320684.jpeg?auto=compress&cs=tinysrgb&w=800',
    price: 'From KES 25,000',
  },
];

export default function HomeScreen() {
  const router = useRouter();
  const { t } = useLanguage();
  const { trips, loading, searchTrips } = useSearch();
  const { trackHomeView, trackCategorySelect, trackSearchQuery } = useAnalytics();
  
  const [searchQuery, setSearchQuery] = useState('');
  const [showFilters, setShowFilters] = useState(false);
  const [filters, setFilters] = useState<SearchFilters>({});
  const [featuredTrips, setFeaturedTrips] = useState<Trip[]>([]);
  const [currentHeroIndex, setCurrentHeroIndex] = useState(0);

  useEffect(() => {
    trackHomeView();
    // Load featured trips
    searchTrips({ per_page: 6 });
  }, []);

  useEffect(() => {
    // Auto-rotate hero carousel
    const interval = setInterval(() => {
      setCurrentHeroIndex((prev) => (prev + 1) % heroTrips.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const handleSearch = () => {
    if (searchQuery.trim()) {
      trackSearchQuery(searchQuery, 'home_search');
      router.push(`/search?q=${encodeURIComponent(searchQuery)}`);
    } else {
      router.push('/search');
    }
  };

  const handleCategorySelect = (categoryId: string) => {
    trackCategorySelect(categoryId);
    router.push(`/category/${categoryId}`);
  };

  const handleTripPress = (trip: Trip) => {
    router.push(`/trip/${trip.id}`);
  };

  const handleMapToggle = () => {
    router.push('/map');
  };

  const handleFiltersApply = (newFilters: SearchFilters) => {
    setFilters(newFilters);
    searchTrips(newFilters);
  };

  const renderHeroItem = ({ item, index }: { item: typeof heroTrips[0], index: number }) => (
    <TouchableOpacity style={styles.heroSlide} activeOpacity={0.9}>
      <ImageBackground
        source={{ uri: item.image }}
        style={styles.heroImage}
        resizeMode="cover">
        <View style={styles.heroOverlay}>
          <View style={styles.heroContent}>
            <Text style={styles.heroTitle}>{item.title}</Text>
            <Text style={styles.heroSubtitle}>{item.subtitle}</Text>
            <Text style={styles.heroPrice}>{item.price}</Text>
          </View>
        </View>
      </ImageBackground>
    </TouchableOpacity>
  );

  const renderTripCard = ({ item, index }: { item: Trip, index: number }) => (
    <View style={styles.tripCardContainer}>
      <TripCard
        trip={item}
        onPress={handleTripPress}
        position={index}
      />
    </View>
  );

  const renderCategory = ({ item }: { item: Category }) => (
    <Chip
      label={`${item.icon} ${item.name}`}
      onPress={() => handleCategorySelect(item.id)}
      variant="category"
    />
  );

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.greeting}>
            {t('language') === 'en' ? 'Discover Kenya & Tanzania' : 'Gundua Kenya na Tanzania'}
          </Text>
          <TouchableOpacity onPress={handleMapToggle} style={styles.mapButton}>
            <Map size={24} color={Colors.primary.main} />
          </TouchableOpacity>
        </View>

        {/* Search Bar */}
        <View style={styles.searchContainer}>
          <SearchInput
            placeholder="Search Malizana: e.g., Maasai Mara 3-day"
            value={searchQuery}
            onChangeText={setSearchQuery}
            onFocus={handleSearch}
          />
        </View>

        {/* Hero Carousel */}
        <View style={styles.heroContainer}>
          <FlatList
            data={heroTrips}
            renderItem={renderHeroItem}
            horizontal
            pagingEnabled
            showsHorizontalScrollIndicator={false}
            onMomentumScrollEnd={(event) => {
              const index = Math.round(event.nativeEvent.contentOffset.x / event.nativeEvent.layoutMeasurement.width);
              setCurrentHeroIndex(index);
            }}
          />
          
          {/* Hero Dots */}
          <View style={styles.heroDots}>
            {heroTrips.map((_, index) => (
              <View
                key={index}
                style={[
                  styles.heroDot,
                  index === currentHeroIndex && styles.heroDotActive,
                ]}
              />
            ))}
          </View>
        </View>

        {/* Categories */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>
            {t('language') === 'en' ? 'Browse by Category' : 'Vinjari kwa Aina'}
          </Text>
          <FlatList
            data={categories}
            renderItem={renderCategory}
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.categoriesContainer}
          />
        </View>

        {/* Quick Filters */}
        <View style={styles.quickFilters}>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            <TouchableOpacity
              style={styles.filterButton}
              onPress={() => setShowFilters(true)}>
              <Sliders size={16} color={Colors.neutral.text.primary} />
              <Text style={styles.filterButtonText}>Filters</Text>
            </TouchableOpacity>
            
            <Chip label="Price" variant="filter" />
            <Chip label="Duration" variant="filter" />
            <Chip label="Private" variant="filter" />
          </ScrollView>
        </View>

        {/* Featured Trips */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>
              {t('language') === 'en' ? 'Featured Trips' : 'Safari Maalum'}
            </Text>
            <TouchableOpacity onPress={() => router.push('/search')}>
              <Text style={styles.seeAllText}>
                {t('language') === 'en' ? 'See all' : 'Ona zote'}
              </Text>
            </TouchableOpacity>
          </View>
          
          <FlatList
            data={trips.slice(0, 4)}
            renderItem={renderTripCard}
            numColumns={2}
            scrollEnabled={false}
            contentContainerStyle={styles.tripsGrid}
          />
        </View>
      </ScrollView>

      {/* Filter Sheet */}
      <FilterSheet
        visible={showFilters}
        onClose={() => setShowFilters(false)}
        filters={filters}
        onApplyFilters={handleFiltersApply}
        resultCount={trips.length}
      />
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
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: Spacing.md,
    paddingTop: Spacing.md,
    paddingBottom: Spacing.sm,
  },
  greeting: {
    ...Typography.h2,
    color: Colors.neutral.text.primary,
    flex: 1,
  },
  mapButton: {
    padding: Spacing.sm,
    borderRadius: 8,
    backgroundColor: Colors.neutral.surface,
  },
  searchContainer: {
    paddingHorizontal: Spacing.md,
    marginBottom: Spacing.lg,
  },
  heroContainer: {
    height: 200,
    marginBottom: Spacing.lg,
    position: 'relative',
  },
  heroSlide: {
    width: 350,
    height: 200,
    marginHorizontal: Spacing.sm,
    borderRadius: 16,
    overflow: 'hidden',
  },
  heroImage: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  heroOverlay: {
    backgroundColor: 'rgba(0, 0, 0, 0.4)',
    padding: Spacing.md,
  },
  heroContent: {
    alignItems: 'flex-start',
  },
  heroTitle: {
    ...Typography.h2,
    color: Colors.neutral.surface,
    fontWeight: '700',
    marginBottom: Spacing.xs,
  },
  heroSubtitle: {
    ...Typography.body,
    color: Colors.neutral.surface,
    marginBottom: Spacing.sm,
  },
  heroPrice: {
    ...Typography.h3,
    color: Colors.accent.main,
    fontWeight: '600',
  },
  heroDots: {
    position: 'absolute',
    bottom: Spacing.sm,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'center',
  },
  heroDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: 'rgba(255, 255, 255, 0.5)',
    marginHorizontal: 4,
  },
  heroDotActive: {
    backgroundColor: Colors.neutral.surface,
    width: 24,
  },
  section: {
    marginBottom: Spacing.xl,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: Spacing.md,
    marginBottom: Spacing.md,
  },
  sectionTitle: {
    ...Typography.h2,
    color: Colors.neutral.text.primary,
  },
  seeAllText: {
    ...Typography.body,
    color: Colors.primary.main,
    fontWeight: '600',
  },
  categoriesContainer: {
    paddingHorizontal: Spacing.md,
  },
  quickFilters: {
    paddingHorizontal: Spacing.md,
    marginBottom: Spacing.lg,
  },
  filterButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: 20,
    backgroundColor: Colors.neutral.surface,
    borderWidth: 1,
    borderColor: Colors.neutral.text.muted + '40',
    marginRight: Spacing.sm,
  },
  filterButtonText: {
    ...Typography.body,
    color: Colors.neutral.text.primary,
    marginLeft: Spacing.xs,
    fontWeight: '500',
  },
  tripsGrid: {
    paddingHorizontal: Spacing.md,
  },
  tripCardContainer: {
    flex: 1,
    marginHorizontal: Spacing.xs,
  },

});