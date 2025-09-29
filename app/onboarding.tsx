import React, { useState, useRef } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  SafeAreaView, 
  ScrollView, 
  Dimensions,
  ImageBackground,
  TouchableOpacity,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Button } from '@/components/ui/Button';
import { PageDots } from '@/components/ui/PageDots';
import { Colors, Typography, Spacing } from '@/constants/design-tokens';
import { copy } from '@/constants/copy';

const { width: screenWidth, height: screenHeight } = Dimensions.get('window');

const onboardingImages = [
  'https://images.pexels.com/photos/1591373/pexels-photo-1591373.jpeg?auto=compress&cs=tinysrgb&w=800', // Maasai Mara sunrise
  'https://images.pexels.com/photos/1320684/pexels-photo-1320684.jpeg?auto=compress&cs=tinysrgb&w=800', // Beach scene
  'https://images.pexels.com/photos/2373201/pexels-photo-2373201.jpeg?auto=compress&cs=tinysrgb&w=800', // Spice market
];

export default function OnboardingScreen() {
  const router = useRouter();
  const scrollViewRef = useRef<ScrollView>(null);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [language] = useState<'en' | 'sw'>('en'); // In real app, get from context

  const handleScroll = (event: any) => {
    const slideIndex = Math.round(event.nativeEvent.contentOffset.x / screenWidth);
    setCurrentSlide(slideIndex);
  };

  const handleSkip = () => {
    router.push('/login');
  };

  const handleGetStarted = () => {
    router.push('/signup');
  };

  const renderSlide = (slide: any, index: number) => (
    <View key={slide.id} style={styles.slide}>
      <ImageBackground
        source={{ uri: onboardingImages[index] }}
        style={styles.slideImage}
        resizeMode="cover">
        <View style={styles.slideOverlay}>
          <View style={styles.slideContent}>
            <Text style={styles.slideTitle}>
              {language === 'en' ? slide.titleEn : slide.titleSw}
            </Text>
            <Text style={styles.slideDescription}>
              {language === 'en' ? slide.descriptionEn : slide.descriptionSw}
            </Text>
          </View>
        </View>
      </ImageBackground>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <TouchableOpacity style={styles.skipButton} onPress={handleSkip}>
        <Text style={styles.skipText}>
          {copy.onboarding.skip[language]}
        </Text>
      </TouchableOpacity>

      <ScrollView
        ref={scrollViewRef}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onScroll={handleScroll}
        scrollEventThrottle={16}>
        {copy.onboarding.slides.map((slide, index) => renderSlide(slide, index))}
      </ScrollView>

      <View style={styles.footer}>
        <PageDots total={copy.onboarding.slides.length} active={currentSlide} />
        
        <Text style={styles.pageIndicator}>
          {currentSlide + 1}/{copy.onboarding.slides.length}
        </Text>
        
        <Button
          title={copy.onboarding.getStarted[language]}
          onPress={handleGetStarted}
          fullWidth
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.neutral.text.primary,
  },
  skipButton: {
    position: 'absolute',
    top: 60,
    right: Spacing.md,
    zIndex: 10,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
  },
  skipText: {
    ...Typography.body,
    color: Colors.neutral.surface,
    fontWeight: '600',
  },
  slide: {
    width: screenWidth,
    height: screenHeight * 0.7,
  },
  slideImage: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  slideOverlay: {
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    padding: Spacing.md,
    paddingBottom: Spacing.xxxl,
  },
  slideContent: {
    maxWidth: '90%',
  },
  slideTitle: {
    ...Typography.h1,
    color: Colors.neutral.surface,
    marginBottom: Spacing.md,
    fontWeight: '700',
  },
  slideDescription: {
    ...Typography.body,
    color: Colors.neutral.surface,
    lineHeight: 24,
  },
  footer: {
    backgroundColor: Colors.neutral.text.primary,
    paddingHorizontal: Spacing.md,
    paddingBottom: Spacing.xl,
  },
  pageIndicator: {
    ...Typography.caption,
    color: Colors.neutral.surface + 'CC',
    textAlign: 'center',
    marginBottom: Spacing.lg,
  },
});