import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { X, Sliders } from 'lucide-react-native';
import { Modal } from '@/components/ui/Modal';
import { Button } from '@/components/ui/Button';
import { Chip } from '@/components/malizana/Chip';
import { Colors, Typography, Spacing, BorderRadius } from '@/constants/design-tokens';
import { SearchFilters } from '@/types/trip';

interface FilterSheetProps {
  visible: boolean;
  onClose: () => void;
  filters: SearchFilters;
  onApplyFilters: (filters: SearchFilters) => void;
  resultCount?: number;
}

const categories = [
  { id: 'safari', label: 'Safari', label_sw: 'Safari' },
  { id: 'beach', label: 'Beach', label_sw: 'Pwani' },
  { id: 'culture', label: 'Culture', label_sw: 'Utamaduni' },
  { id: 'hiking', label: 'Hiking', label_sw: 'Kupanda mlima' },
  { id: 'weekend', label: 'Weekend', label_sw: 'Wikendi' },
  { id: 'family', label: 'Family', label_sw: 'Familia' },
];

const priceRanges = [
  { id: 'budget', label: 'Budget (< KES 20,000)', min: 0, max: 20000 },
  { id: 'mid', label: 'Mid-range (KES 20,000 - 50,000)', min: 20000, max: 50000 },
  { id: 'luxury', label: 'Luxury (> KES 50,000)', min: 50000, max: 999999 },
];

const durations = [
  { id: '1', label: '1 Day', days: 1 },
  { id: '2-3', label: '2-3 Days', min: 2, max: 3 },
  { id: '4-7', label: '4-7 Days', min: 4, max: 7 },
  { id: '8+', label: '8+ Days', min: 8, max: 30 },
];

export const FilterSheet: React.FC<FilterSheetProps> = ({
  visible,
  onClose,
  filters,
  onApplyFilters,
  resultCount = 0,
}) => {
  const [localFilters, setLocalFilters] = useState<SearchFilters>(filters);

  const handleCategoryToggle = (categoryId: string) => {
    const currentTags = localFilters.tags || [];
    const newTags = currentTags.includes(categoryId)
      ? currentTags.filter(tag => tag !== categoryId)
      : [...currentTags, categoryId];
    
    setLocalFilters({ ...localFilters, tags: newTags });
  };

  const handlePriceRangeSelect = (range: typeof priceRanges[0]) => {
    setLocalFilters({
      ...localFilters,
      min_price: range.min,
      max_price: range.max === 999999 ? undefined : range.max,
    });
  };

  const handleDurationSelect = (duration: typeof durations[0]) => {
    if ('days' in duration) {
      setLocalFilters({
        ...localFilters,
        duration_min: duration.days,
        duration_max: duration.days,
      });
    } else {
      setLocalFilters({
        ...localFilters,
        duration_min: duration.min,
        duration_max: duration.max,
      });
    }
  };

  const handleApply = () => {
    onApplyFilters(localFilters);
    onClose();
  };

  const handleReset = () => {
    const resetFilters: SearchFilters = {
      query: localFilters.query,
    };
    setLocalFilters(resetFilters);
  };

  const getActiveFiltersCount = () => {
    let count = 0;
    if (localFilters.tags?.length) count += localFilters.tags.length;
    if (localFilters.min_price || localFilters.max_price) count += 1;
    if (localFilters.duration_min || localFilters.duration_max) count += 1;
    if (localFilters.private_only) count += 1;
    if (localFilters.min_rating) count += 1;
    return count;
  };

  return (
    <Modal visible={visible} onClose={onClose} size="large">
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <Sliders size={24} color={Colors.neutral.text.primary} />
          <Text style={styles.title}>Filters</Text>
          {getActiveFiltersCount() > 0 && (
            <View style={styles.filterCount}>
              <Text style={styles.filterCountText}>{getActiveFiltersCount()}</Text>
            </View>
          )}
        </View>
        <TouchableOpacity onPress={onClose} style={styles.closeButton}>
          <X size={24} color={Colors.neutral.text.primary} />
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Categories */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Trip Type</Text>
          <View style={styles.chipContainer}>
            {categories.map(category => (
              <Chip
                key={category.id}
                label={category.label}
                active={localFilters.tags?.includes(category.id)}
                onPress={() => handleCategoryToggle(category.id)}
                variant="filter"
              />
            ))}
          </View>
        </View>

        {/* Price Range */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Price Range</Text>
          <View style={styles.chipContainer}>
            {priceRanges.map(range => {
              const isActive = localFilters.min_price === range.min && 
                             (localFilters.max_price === range.max || 
                              (range.max === 999999 && !localFilters.max_price));
              return (
                <Chip
                  key={range.id}
                  label={range.label}
                  active={isActive}
                  onPress={() => handlePriceRangeSelect(range)}
                  variant="filter"
                />
              );
            })}
          </View>
        </View>

        {/* Duration */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Duration</Text>
          <View style={styles.chipContainer}>
            {durations.map(duration => {
              const isActive = 'days' in duration
                ? localFilters.duration_min === duration.days && localFilters.duration_max === duration.days
                : localFilters.duration_min === duration.min && localFilters.duration_max === duration.max;
              
              return (
                <Chip
                  key={duration.id}
                  label={duration.label}
                  active={isActive}
                  onPress={() => handleDurationSelect(duration)}
                  variant="filter"
                />
              );
            })}
          </View>
        </View>

        {/* Trip Style */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Trip Style</Text>
          <View style={styles.chipContainer}>
            <Chip
              label="Private Tours"
              active={localFilters.private_only}
              onPress={() => setLocalFilters({ ...localFilters, private_only: !localFilters.private_only })}
              variant="filter"
            />
            <Chip
              label="Group Tours"
              active={localFilters.group_only}
              onPress={() => setLocalFilters({ ...localFilters, group_only: !localFilters.group_only })}
              variant="filter"
            />
          </View>
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <View style={styles.resultCount}>
          <Text style={styles.resultCountText}>
            {resultCount} trip{resultCount !== 1 ? 's' : ''} found
          </Text>
        </View>
        <View style={styles.actions}>
          <Button
            title="Reset"
            onPress={handleReset}
            variant="ghost"
            size="medium"
          />
          <Button
            title="Apply Filters"
            onPress={handleApply}
            size="medium"
          />
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingBottom: Spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: Colors.neutral.text.muted + '20',
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  title: {
    ...Typography.h2,
    color: Colors.neutral.text.primary,
    marginLeft: Spacing.sm,
  },
  filterCount: {
    backgroundColor: Colors.primary.main,
    borderRadius: 10,
    width: 20,
    height: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: Spacing.sm,
  },
  filterCountText: {
    ...Typography.caption,
    color: Colors.neutral.surface,
    fontWeight: '600',
  },
  closeButton: {
    padding: Spacing.xs,
  },
  content: {
    flex: 1,
    paddingVertical: Spacing.md,
  },
  section: {
    marginBottom: Spacing.xl,
  },
  sectionTitle: {
    ...Typography.h3,
    color: Colors.neutral.text.primary,
    marginBottom: Spacing.md,
  },
  chipContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  footer: {
    paddingTop: Spacing.md,
    borderTopWidth: 1,
    borderTopColor: Colors.neutral.text.muted + '20',
  },
  resultCount: {
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  resultCountText: {
    ...Typography.body,
    color: Colors.neutral.text.secondary,
  },
  actions: {
    flexDirection: 'row',
    gap: Spacing.md,
  },
});