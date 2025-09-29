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
  Animated,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Button } from '@/components/ui/Button';
import { Modal } from '@/components/ui/Modal';
import { PageDots } from '@/components/ui/PageDots';
import { Colors, Typography, Spacing } from '@/constants/design-tokens';
import { useLanguage } from '@/contexts/LanguageContext';
import { useAnalytics } from '@/hooks/useAnalytics';

const { width: screenWidth, height: screenHeight } = Dimensions.get('window');

const onboardingImages = [
  'https://images.pexels.com/photos/1591373/pexels-photo-1591373.jpeg?auto=compress&cs=tinysrgb&w=800', // Maasai Mara sunrise
  'https://images.pexels.com/photos/1320684/pexels-photo-1320684.jpeg?auto=compress&cs=tinysrgb&w=800', // Beach scene
  'https://images.pexels.com/photos/2373201/pexels-photo-2373201.jpeg?auto=compress&cs=tinysrgb&w=800', // Spice market
];

export default function OnboardingScreen() {
  const router = useRouter();
  const { t } = useLanguage();
  const { trackOnboardingViewed, trackOnboardingSkipped } = useAnalytics();
  const scrollViewRef = useRef<ScrollView>(null);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [showActionModal, setShowActionModal] = useState(false);
  const stickyCtaOpacity = useRef(new Animated.Value(0)).current;
  const stickyCtaTranslateY = useRef(new Animated.Value(50)).current;

  React.useEffect(() => {
    // Animate sticky CTA on mount
    Animated.parallel([
      Animated.timing(stickyCtaOpacity, {
        toValue: 1,
        duration: 200,
        useNativeDriver: true,
      }),
      Animated.timing(stickyCtaTranslateY, {
        toValue: 0,
        duration: 200,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  const handleScroll = (event: any) => {
    const slideIndex = Math.round(event.nativeEvent.contentOffset.x / screenWidth);
    if (slideIndex !== currentSlide) {
      setCurrentSlide(slideIndex);
      trackOnboardingViewed(slideIndex);
    }
  };

  const handleSkip = () => {
    trackOnboardingSkipped();
    router.push('/login');
  };

  const handleGetStarted = () => {
    setShowActionModal(true);
  };

  const handleLoginChoice = () => {
    setShowActionModal(false);
    router.push('/login');
  };

  const handleSignupChoice = () => {
    setShowActionModal(false);
    router.push('/signup');
  };

  const renderSlide = (slide: any, index: number) => {
    const parallaxOffset = useRef(new Animated.Value(0)).current;

    return (
    <View key={slide.id} style={styles.slide}>
      <Animated.View style={styles.imageContainer}>
        <ImageBackground
          source={{ uri: onboardingImages[index] }}
          style={styles.slideImage}
          resizeMode="cover">
        </ImageBackground>
      </Animated.View>
        <View style={styles.slideOverlay}>
          <View style={styles.slideContent}>
            <Text style={styles.slideTitle}>
              {t(`onboarding.slides.${index}.titleEn`)}
            </Text>
            <Text style={styles.slideDescription}>
              {t(`onboarding.slides.${index}.descriptionEn`)}
            </Text>
          </View>
        </View>
    </View>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <TouchableOpacity 
        style={styles.skipButton} 
        onPress={handleSkip}
        accessibilityLabel={t('onboarding.skip')}
        accessibilityRole="button">
        <Text style={styles.skipText}>
          {t('onboarding.skip')}
        </Text>
      </TouchableOpacity>

      <ScrollView
        ref={scrollViewRef}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onScroll={handleScroll}
        scrollEventThrottle={16}>
        {[0, 1, 2].map((index) => renderSlide({ id: index }, index))}
      </ScrollView>

      <Animated.View 
        style={[
          styles.footer,
          {
            opacity: stickyCtaOpacity,
            transform: [{ translateY: stickyCtaTranslateY }],
          },
        ]}>
        <PageDots total={copy.onboarding.slides.length} active={currentSlide} />
        
        <Text style={styles.pageIndicator}>
          {currentSlide + 1}/3
        </Text>
        
        <Button
          title={t('onboarding.getStarted')}
          onPress={handleGetStarted}
          fullWidth
        />
      </Animated.View>

      <Modal
        visible={showActionModal}
        onClose={() => setShowActionModal(false)}
        size="small">
        <View style={styles.actionModalContent}>
          <Text style={styles.actionModalTitle}>
            {t('onboarding.chooseAction')}
          </Text>
          <Button
            title={t('onboarding.signupOption')}
            onPress={handleSignupChoice}
            fullWidth
          />
          <Button
            title={t('onboarding.loginOption')}
            onPress={handleLoginChoice}
            variant="ghost"
            fullWidth
          />
        </View>
      </Modal>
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
  imageContainer: {
    flex: 1,
  },
  slideImage: {
    flex: 1,
  },
  slideOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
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
  actionModalContent: {
    alignItems: 'center',
    gap: Spacing.md,
  },
  actionModalTitle: {
    ...Typography.h3,
    color: Colors.neutral.text.primary,
    textAlign: 'center',
    marginBottom: Spacing.md,
  },
});