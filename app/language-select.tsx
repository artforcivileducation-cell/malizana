import React, { useState } from 'react';
import { View, Text, StyleSheet, SafeAreaView, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { Button } from '@/components/ui/Button';
import { Modal } from '@/components/ui/Modal';
import { CountryCodeSelector } from '@/components/ui/CountryCodeSelector';
import { Colors, Typography, Spacing } from '@/constants/design-tokens';
import { languages } from '@/constants/copy';
import { useLanguage } from '@/contexts/LanguageContext';
import { useAnalytics } from '@/hooks/useAnalytics';
import { Language } from '@/types';

export default function LanguageSelectScreen() {
  const router = useRouter();
  const { language, setLanguage, t } = useLanguage();
  const { trackLanguageSelected } = useAnalytics();
  const [selectedLanguage, setSelectedLanguage] = useState<Language | null>(null);
  const [showRegionModal, setShowRegionModal] = useState(false);

  const handleContinue = () => {
    if (selectedLanguage) {
      setLanguage(selectedLanguage.code as any);
      trackLanguageSelected(selectedLanguage.code);
      router.push('/onboarding');
    }
  };

  const handleLanguageSelect = (lang: Language) => {
    setSelectedLanguage(lang);
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>{t('languageSelect.title')}</Text>
        <Text style={styles.titleSecondary}>
          {language === 'en' ? 'Chagua lugha' : 'Choose language'}
        </Text>

        <View style={styles.languageList}>
          {languages.map((language) => (
            <TouchableOpacity
              key={language.code}
              style={[
                styles.languageOption,
                selectedLanguage?.code === language.code && styles.selectedOption,
              ]}
              onPress={() => handleLanguageSelect(lang)}
              accessibilityLabel={`Select ${lang.name}`}
              accessibilityRole="button">
              <View style={styles.languageContent}>
                <Text style={[
                  styles.languageName,
                  selectedLanguage?.code === language.code && styles.selectedText,
                ]}>
                  {language.name}
                </Text>
                <Text style={[
                  styles.languageNative,
                  selectedLanguage?.code === language.code && styles.selectedText,
                ]}>
                  {language.nativeName}
                </Text>
              </View>
              {selectedLanguage?.code === language.code && (
                <View style={styles.selectedIndicator} />
              )}
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.footer}>
          <Button
            title={t('languageSelect.continue')}
            onPress={handleContinue}
            disabled={!selectedLanguage}
            fullWidth
          />
          
          <TouchableOpacity style={styles.setRegionButton}>
            style={styles.setRegionButton}
            onPress={() => setShowRegionModal(true)}
            accessibilityLabel={t('languageSelect.setRegion')}
            accessibilityRole="button">
            <Text style={styles.setRegionText}>
              {t('languageSelect.setRegion')}
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      <Modal
        visible={showRegionModal}
        onClose={() => setShowRegionModal(false)}
        size="large">
        <View style={styles.modalContent}>
          <Text style={styles.modalTitle}>{t('languageSelect.selectCountry')}</Text>
          <CountryCodeSelector
            selectedCountry={{ code: 'KE', name: 'Kenya', dialCode: '+254', flag: '🇰🇪' }}
            onSelect={() => setShowRegionModal(false)}
          />
          <Button
            title={t('languageSelect.close')}
            onPress={() => setShowRegionModal(false)}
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
    backgroundColor: Colors.neutral.background,
  },
  content: {
    flex: 1,
    paddingHorizontal: Spacing.md,
    paddingTop: Spacing.xxxl,
  },
  title: {
    ...Typography.h1,
    color: Colors.neutral.text.primary,
    textAlign: 'center',
    marginBottom: Spacing.xs,
  },
  titleSecondary: {
    ...Typography.body,
    color: Colors.neutral.text.secondary,
    textAlign: 'center',
    marginBottom: Spacing.xxxl,
  },
  languageList: {
    flex: 1,
  },
  languageOption: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: Spacing.lg,
    paddingHorizontal: Spacing.md,
    marginVertical: Spacing.sm,
    borderRadius: 16,
    borderWidth: 2,
    borderColor: Colors.neutral.text.muted + '30',
    backgroundColor: Colors.neutral.surface,
  },
  selectedOption: {
    borderColor: Colors.primary.main,
    backgroundColor: Colors.primary.main + '10',
  },
  languageContent: {
    flex: 1,
  },
  languageName: {
    ...Typography.h3,
    color: Colors.neutral.text.primary,
    marginBottom: Spacing.xs,
  },
  languageNative: {
    ...Typography.body,
    color: Colors.neutral.text.secondary,
  },
  selectedText: {
    color: Colors.primary.main,
  },
  selectedIndicator: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: Colors.primary.main,
  },
  footer: {
    paddingVertical: Spacing.lg,
  },
  setRegionButton: {
    alignItems: 'center',
    paddingVertical: Spacing.md,
  },
  setRegionText: {
    ...Typography.body,
    color: Colors.primary.main,
    fontWeight: '600',
  },
  modalContent: {
    alignItems: 'center',
  },
  modalTitle: {
    ...Typography.h2,
    color: Colors.neutral.text.primary,
    marginBottom: Spacing.lg,
    textAlign: 'center',
  },
});