import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, SafeAreaView, FlatList, TouchableOpacity } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { ArrowLeft, Grid, List, MapPin } from 'lucide-react-native';
import { SearchInput } from '@/components/malizana/SearchInput';
import { TripCard } from '@/components/malizana/TripCard';
import { FilterSheet } from '@/components/malizana/FilterSheet';
import { Colors, Typography, Spacing } from '@/constants/design-tokens';
import { useSearch } from '@/hooks/useSearch';
import { useAnalytics } from '@/hooks/useAnalytics';
import { useLanguage } from '@/contexts/LanguageContext';
import { Trip, SearchFilters, SearchSuggestion } from '@/types/trip';

export default function SearchScreen() {
  const router = useRouter();
  const params = useLocalSearchParams();
  const { t } = useLanguage();
  const { trips, suggestions, loading, searchTrips, getSuggestions } = useSearch();
  const { trackSearchQuery, trackSuggestionSelect } = useAnalytics();

  const [searchQuery, setSearchQuery] = useState((params.q as string) || '');
  const [showSuggestions, setShowSuggestions] = useState(true);
  const [showFilters, setShowFilters] = useState(false);
  const [filters, setFilters] = useState<SearchFilters>({});
  const [viewMode, setViewMode] = useState<'list' | 'grid'>('list');

  useEffect(() => {
    if (params.q) {
      handleSearch(params.q as string);
    } else {
      getSuggestions('');
    }
  }, [params.q]);

  const handleSearch = (query: string) => {
    if (query.trim()) {
      trackSearchQuery(query, 'search_screen');
      setShowSuggestions(false);
      const searchFilters = { ...filters, query: query.trim() };
      searchTrips(searchFilters);
    }
  };

  const handleQueryChange = (text: string) => {
    setSearchQuery(text);
    if (text.trim()) {
      getSuggestions(text);
      setShowSuggestions(true);
    } else {
      getSuggestions('');
      setShowSuggestions(true);
    }
  };

  const handleSuggestionSelect = (suggestion: SearchSuggestion) => {
    trackSuggestionSelect(suggestion.text);
    setSearchQuery(suggestion.text);
    handleSearch(suggestion.text);
  };

  const handleTripPress = (trip: Trip) => {
    router.push(`/trip/${trip.id}`);
  };

  const handleFiltersApply = (newFilters: SearchFilters) => {
    setFilters(newFilters);
    const searchFilters = { ...newFilters, query: searchQuery };
    searchTrips(searchFilters);
  };

  const renderSuggestion = ({ item }: { item: SearchSuggestion }) => (
    <TouchableOpacity
      style={styles.suggestionItem}
      onPress={() => handleSuggestionSelect(item)}
      accessibilityLabel={`Search for ${item.text}`}
      accessibilityRole="button">
      <View style={styles.suggestionIcon}>
        <Text style={styles.suggestionEmoji}>{item.icon}</Text>
      </View>
      <View style={styles.suggestionContent}>
        <Text style={styles.suggestionText}>{item.text}</Text>
        {item.result_count && (
          <Text style={styles.suggestionCount}>
            {item.result_count} trips
          </Text>
        )}
      </View>
      <MapPin size={16} color={Colors.neutral.text.muted} />
    </TouchableOpacity>
  );

  const renderTrip = ({ item, index }: { item: Trip, index: number }) => (
    <TripCard
      trip={item}
      variant={viewMode === 'grid' ? 'default' : 'list'}
      onPress={handleTripPress}
      position={index}
    />
  );

  const renderEmptyState = () => (
    <View style={styles.emptyState}>
      <Text style={styles.emptyTitle}>
        {searchQuery ? 'No trips found' : 'Start your search'}
      </Text>
      <Text style={styles.emptySubtitle}>
        {searchQuery 
          ? 'Try adjusting your filters or search terms'
          : 'Search for destinations, activities, or trip types'
        }
      </Text>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => router.back()}
          accessibilityLabel="Go back"
          accessibilityRole="button">
          <ArrowLeft size={24} color={Colors.neutral.text.primary} />
        </TouchableOpacity>
        
        <View style={styles.searchContainer}>
          <SearchInput
            placeholder="Search destinations, activities..."
            value={searchQuery}
            onChangeText={handleQueryChange}
            onFocus={() => setShowSuggestions(true)}
            autoFocus={!params.q}
          />
        </View>
      </View>

      {/* Content */}
      {showSuggestions && suggestions.length > 0 ? (
        <FlatList
          data={suggestions}
          renderItem={renderSuggestion}
          keyExtractor={(item) => item.id}
          style={styles.suggestionsList}
          showsVerticalScrollIndicator={false}
        />
      ) : (
        <View style={styles.resultsContainer}>
          {/* Results Header */}
          {trips.length > 0 && (
            <View style={styles.resultsHeader}>
              <Text style={styles.resultsCount}>
                {trips.length} trip{trips.length !== 1 ? 's' : ''} found
              </Text>
              
              <View style={styles.viewControls}>
                <TouchableOpacity
                  style={[styles.viewButton, viewMode === 'list' && styles.viewButtonActive]}
                  onPress={() => setViewMode('list')}>
                  <List size={20} color={viewMode === 'list' ? Colors.primary.main : Colors.neutral.text.muted} />
                </TouchableOpacity>
                
                <TouchableOpacity
                  style={[styles.viewButton, viewMode === 'grid' && styles.viewButtonActive]}
                  onPress={() => setViewMode('grid')}>
                  <Grid size={20} color={viewMode === 'grid' ? Colors.primary.main : Colors.neutral.text.muted} />
                </TouchableOpacity>
              </View>
            </View>
          )}

          {/* Results List */}
          <FlatList
            data={trips}
            renderItem={renderTrip}
            keyExtractor={(item) => item.id}
            numColumns={viewMode === 'grid' ? 2 : 1}
            key={viewMode} // Force re-render when view mode changes
            contentContainerStyle={styles.resultsList}
            ListEmptyComponent={renderEmptyState}
            showsVerticalScrollIndicator={false}
          />
        </View>
      )}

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
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.md,
    paddingTop: Spacing.md,
    paddingBottom: Spacing.sm,
  },
  backButton: {
    padding: Spacing.sm,
    marginRight: Spacing.sm,
  },
  searchContainer: {
    flex: 1,
  },
  suggestionsList: {
    flex: 1,
    paddingHorizontal: Spacing.md,
  },
  suggestionItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: Spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: Colors.neutral.text.muted + '20',
  },
  suggestionIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Colors.neutral.surface,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: Spacing.md,
  },
  suggestionEmoji: {
    fontSize: 18,
  },
  suggestionContent: {
    flex: 1,
  },
  suggestionText: {
    ...Typography.body,
    color: Colors.neutral.text.primary,
    fontWeight: '500',
  },
  suggestionCount: {
    ...Typography.caption,
    color: Colors.neutral.text.secondary,
    marginTop: 2,
  },
  resultsContainer: {
    flex: 1,
  },
  resultsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: Colors.neutral.text.muted + '20',
  },
  resultsCount: {
    ...Typography.body,
    color: Colors.neutral.text.secondary,
    fontWeight: '500',
  },
  viewControls: {
    flexDirection: 'row',
    backgroundColor: Colors.neutral.surface,
    borderRadius: 8,
    padding: 2,
  },
  viewButton: {
    padding: Spacing.sm,
    borderRadius: 6,
  },
  viewButtonActive: {
    backgroundColor: Colors.primary.main + '20',
  },
  resultsList: {
    paddingHorizontal: Spacing.md,
    paddingTop: Spacing.md,
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: Spacing.xl,
  },
  emptyTitle: {
    ...Typography.h2,
    color: Colors.neutral.text.primary,
    textAlign: 'center',
    marginBottom: Spacing.sm,
  },
  emptySubtitle: {
    ...Typography.body,
    color: Colors.neutral.text.secondary,
    textAlign: 'center',
    lineHeight: 22,
  },
});