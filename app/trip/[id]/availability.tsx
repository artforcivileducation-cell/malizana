import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  FlatList,
} from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { ArrowLeft, Calendar, Users, ChevronLeft, ChevronRight } from 'lucide-react-native';
import { Button } from '@/components/ui/Button';
import { Colors, Typography, Spacing, BorderRadius, Shadows } from '@/constants/design-tokens';
import { useLanguage } from '@/contexts/LanguageContext';

interface AvailabilitySlot {
  date: string;
  available: boolean;
  seatsRemaining: number;
  pricePerPerson: number;
}

export default function TripAvailabilityScreen() {
  const router = useRouter();
  const params = useLocalSearchParams();
  const { t } = useLanguage();

  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [guestCount, setGuestCount] = useState(2);

  // Mock availability data
  const mockAvailability: AvailabilitySlot[] = [
    { date: '2025-11-15', available: true, seatsRemaining: 4, pricePerPerson: 35000 },
    { date: '2025-11-18', available: true, seatsRemaining: 6, pricePerPerson: 35000 },
    { date: '2025-11-22', available: true, seatsRemaining: 2, pricePerPerson: 35000 },
    { date: '2025-11-25', available: false, seatsRemaining: 0, pricePerPerson: 35000 },
    { date: '2025-11-29', available: true, seatsRemaining: 5, pricePerPerson: 35000 },
    { date: '2025-12-02', available: true, seatsRemaining: 6, pricePerPerson: 35000 },
    { date: '2025-12-06', available: true, seatsRemaining: 3, pricePerPerson: 35000 },
    { date: '2025-12-10', available: true, seatsRemaining: 4, pricePerPerson: 35000 },
    { date: '2025-12-13', available: false, seatsRemaining: 0, pricePerPerson: 35000 },
    { date: '2025-12-17', available: true, seatsRemaining: 6, pricePerPerson: 35000 },
  ];

  const formatPrice = (price: number, currency: string = 'KES') => {
    return new Intl.NumberFormat('en-KE', {
      style: 'currency',
      currency: currency,
      minimumFractionDigits: 0,
    }).format(price);
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric'
    });
  };

  const getDaysInMonth = (date: Date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDayOfWeek = firstDay.getDay();

    const days: Array<{ date: Date | null; isCurrentMonth: boolean }> = [];

    // Add empty cells for days before the month starts
    for (let i = 0; i < startingDayOfWeek; i++) {
      days.push({ date: null, isCurrentMonth: false });
    }

    // Add all days in the month
    for (let day = 1; day <= daysInMonth; day++) {
      days.push({ date: new Date(year, month, day), isCurrentMonth: true });
    }

    return days;
  };

  const getAvailabilityForDate = (date: Date) => {
    const dateString = date.toISOString().split('T')[0];
    return mockAvailability.find((slot) => slot.date === dateString);
  };

  const handlePreviousMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1, 1));
  };

  const handleNextMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 1));
  };

  const handleDateSelect = (date: Date) => {
    const availability = getAvailabilityForDate(date);
    if (availability && availability.available) {
      setSelectedDate(date.toISOString().split('T')[0]);
    }
  };

  const handleBooking = () => {
    if (!selectedDate) return;
    router.push(`/trip/${params.id}/booking?date=${selectedDate}&guests=${guestCount}`);
  };

  const selectedAvailability = selectedDate
    ? mockAvailability.find((slot) => slot.date === selectedDate)
    : null;

  const totalPrice = selectedAvailability
    ? selectedAvailability.pricePerPerson * guestCount
    : 0;

  const renderCalendarDay = ({ item }: { item: { date: Date | null; isCurrentMonth: boolean } }) => {
    if (!item.date) {
      return <View style={styles.calendarDay} />;
    }

    const availability = getAvailabilityForDate(item.date);
    const dateString = item.date.toISOString().split('T')[0];
    const isSelected = dateString === selectedDate;
    const isAvailable = availability?.available || false;
    const isPast = item.date < new Date(new Date().setHours(0, 0, 0, 0));

    return (
      <TouchableOpacity
        style={[
          styles.calendarDay,
          isAvailable && !isPast && styles.calendarDayAvailable,
          isSelected && styles.calendarDaySelected,
          isPast && styles.calendarDayPast,
        ]}
        onPress={() => handleDateSelect(item.date!)}
        disabled={!isAvailable || isPast}
      >
        <Text
          style={[
            styles.calendarDayText,
            isAvailable && !isPast && styles.calendarDayTextAvailable,
            isSelected && styles.calendarDayTextSelected,
            isPast && styles.calendarDayTextPast,
          ]}
        >
          {item.date.getDate()}
        </Text>
        {isAvailable && !isPast && availability && (
          <Text style={[styles.seatsText, isSelected && styles.seatsTextSelected]}>
            {availability.seatsRemaining}
          </Text>
        )}
      </TouchableOpacity>
    );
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
        <Text style={styles.headerTitle}>Select Dates</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Calendar */}
        <View style={styles.calendarContainer}>
          {/* Month navigation */}
          <View style={styles.monthHeader}>
            <TouchableOpacity onPress={handlePreviousMonth} style={styles.monthButton}>
              <ChevronLeft size={24} color={Colors.primary.main} />
            </TouchableOpacity>
            <Text style={styles.monthText}>
              {currentMonth.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
            </Text>
            <TouchableOpacity onPress={handleNextMonth} style={styles.monthButton}>
              <ChevronRight size={24} color={Colors.primary.main} />
            </TouchableOpacity>
          </View>

          {/* Day names */}
          <View style={styles.dayNames}>
            {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day) => (
              <View key={day} style={styles.dayNameCell}>
                <Text style={styles.dayNameText}>{day}</Text>
              </View>
            ))}
          </View>

          {/* Calendar grid */}
          <FlatList
            data={getDaysInMonth(currentMonth)}
            renderItem={renderCalendarDay}
            numColumns={7}
            scrollEnabled={false}
            columnWrapperStyle={styles.calendarRow}
          />
        </View>

        {/* Guest selector */}
        <View style={styles.guestSelector}>
          <View style={styles.guestHeader}>
            <Users size={24} color={Colors.primary.main} />
            <Text style={styles.guestTitle}>Number of Guests</Text>
          </View>
          <View style={styles.guestControls}>
            <TouchableOpacity
              style={[styles.guestButton, guestCount <= 1 && styles.guestButtonDisabled]}
              onPress={() => setGuestCount(Math.max(1, guestCount - 1))}
              disabled={guestCount <= 1}
            >
              <Text style={styles.guestButtonText}>−</Text>
            </TouchableOpacity>
            <Text style={styles.guestCount}>{guestCount}</Text>
            <TouchableOpacity
              style={[
                styles.guestButton,
                selectedAvailability &&
                  guestCount >= selectedAvailability.seatsRemaining &&
                  styles.guestButtonDisabled,
              ]}
              onPress={() => setGuestCount(guestCount + 1)}
              disabled={
                selectedAvailability ? guestCount >= selectedAvailability.seatsRemaining : false
              }
            >
              <Text style={styles.guestButtonText}>+</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Legend */}
        <View style={styles.legend}>
          <View style={styles.legendItem}>
            <View style={[styles.legendDot, { backgroundColor: Colors.semantic.success }]} />
            <Text style={styles.legendText}>Available</Text>
          </View>
          <View style={styles.legendItem}>
            <View style={[styles.legendDot, { backgroundColor: Colors.neutral.text.muted }]} />
            <Text style={styles.legendText}>Not available</Text>
          </View>
          <View style={styles.legendItem}>
            <View style={[styles.legendDot, { backgroundColor: Colors.primary.main }]} />
            <Text style={styles.legendText}>Selected</Text>
          </View>
        </View>

        {/* Selected date info */}
        {selectedAvailability && (
          <View style={styles.selectionInfo}>
            <View style={styles.selectionRow}>
              <Calendar size={20} color={Colors.primary.main} />
              <Text style={styles.selectionLabel}>Selected Date:</Text>
              <Text style={styles.selectionValue}>{formatDate(selectedDate!)}</Text>
            </View>
            <View style={styles.selectionRow}>
              <Users size={20} color={Colors.primary.main} />
              <Text style={styles.selectionLabel}>Seats remaining:</Text>
              <Text style={styles.selectionValue}>{selectedAvailability.seatsRemaining}</Text>
            </View>
          </View>
        )}
      </ScrollView>

      {/* Footer */}
      {selectedDate && (
        <View style={styles.footer}>
          <View style={styles.priceContainer}>
            <Text style={styles.footerPriceLabel}>Total</Text>
            <Text style={styles.footerPrice}>{formatPrice(totalPrice)}</Text>
          </View>
          <Button title="Continue to Booking" onPress={handleBooking} size="large" />
        </View>
      )}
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
  calendarContainer: {
    backgroundColor: Colors.neutral.surface,
    margin: Spacing.md,
    padding: Spacing.md,
    borderRadius: BorderRadius.lg,
    ...Shadows.sm,
  },
  monthHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  monthButton: {
    padding: Spacing.sm,
  },
  monthText: {
    ...Typography.h3,
    color: Colors.neutral.text.primary,
  },
  dayNames: {
    flexDirection: 'row',
    marginBottom: Spacing.sm,
  },
  dayNameCell: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: Spacing.sm,
  },
  dayNameText: {
    ...Typography.caption,
    color: Colors.neutral.text.secondary,
    fontWeight: '600',
  },
  calendarRow: {
    marginBottom: Spacing.xs,
  },
  calendarDay: {
    flex: 1,
    aspectRatio: 1,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: BorderRadius.sm,
    marginHorizontal: 2,
  },
  calendarDayAvailable: {
    backgroundColor: Colors.semantic.success + '15',
  },
  calendarDaySelected: {
    backgroundColor: Colors.primary.main,
  },
  calendarDayPast: {
    opacity: 0.3,
  },
  calendarDayText: {
    ...Typography.body,
    color: Colors.neutral.text.secondary,
  },
  calendarDayTextAvailable: {
    color: Colors.neutral.text.primary,
    fontWeight: '600',
  },
  calendarDayTextSelected: {
    color: Colors.neutral.surface,
    fontWeight: '700',
  },
  calendarDayTextPast: {
    color: Colors.neutral.text.muted,
  },
  seatsText: {
    ...Typography.caption,
    fontSize: 10,
    color: Colors.semantic.success,
    marginTop: 2,
  },
  seatsTextSelected: {
    color: Colors.neutral.surface,
  },
  guestSelector: {
    backgroundColor: Colors.neutral.surface,
    margin: Spacing.md,
    marginTop: 0,
    padding: Spacing.md,
    borderRadius: BorderRadius.lg,
    ...Shadows.sm,
  },
  guestHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  guestTitle: {
    ...Typography.h3,
    color: Colors.neutral.text.primary,
    marginLeft: Spacing.sm,
  },
  guestControls: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: Spacing.lg,
  },
  guestButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: Colors.primary.main,
    justifyContent: 'center',
    alignItems: 'center',
  },
  guestButtonDisabled: {
    backgroundColor: Colors.neutral.text.muted,
    opacity: 0.3,
  },
  guestButtonText: {
    ...Typography.h2,
    color: Colors.neutral.surface,
    fontWeight: '600',
  },
  guestCount: {
    ...Typography.h1,
    color: Colors.neutral.text.primary,
    minWidth: 60,
    textAlign: 'center',
  },
  legend: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingHorizontal: Spacing.md,
    marginBottom: Spacing.md,
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  legendDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    marginRight: Spacing.xs,
  },
  legendText: {
    ...Typography.caption,
    color: Colors.neutral.text.secondary,
  },
  selectionInfo: {
    backgroundColor: Colors.neutral.surface,
    margin: Spacing.md,
    marginTop: 0,
    padding: Spacing.md,
    borderRadius: BorderRadius.lg,
    ...Shadows.sm,
    gap: Spacing.md,
  },
  selectionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  selectionLabel: {
    ...Typography.body,
    color: Colors.neutral.text.secondary,
    flex: 1,
  },
  selectionValue: {
    ...Typography.body,
    color: Colors.neutral.text.primary,
    fontWeight: '600',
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
  footerPriceLabel: {
    ...Typography.caption,
    color: Colors.neutral.text.secondary,
  },
  footerPrice: {
    ...Typography.h2,
    color: Colors.primary.main,
    fontWeight: '700',
  },
});
