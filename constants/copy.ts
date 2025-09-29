import { Language } from '@/types';

export const languages: Language[] = [
  { code: 'en', name: 'English', nativeName: 'English' },
  { code: 'sw', name: 'Kiswahili', nativeName: 'Kiswahili' },
  { code: 'fr', name: 'Français', nativeName: 'Français' },
  { code: 'de', name: 'Deutsch', nativeName: 'Deutsch' },
];

export const copy = {
  splash: {
    tagline: {
      en: 'Malizana — Trips by local guides',
      sw: 'Malizana — Safari za waongozaji wa eneo',
    },
  },
  languageSelect: {
    title: {
      en: 'Choose language',
      sw: 'Chagua lugha',
      fr: 'Choisir la langue',
      de: 'Sprache wählen',
    },
    continue: {
      en: 'Continue',
      sw: 'Endelea',
      fr: 'Continuer',
      de: 'Weiter',
    },
    setRegion: {
      en: 'Set region',
      sw: 'Weka eneo',
      fr: 'Définir la région',
      de: 'Region festlegen',
    },
    selectCountry: {
      en: 'Select Country',
      sw: 'Chagua Nchi',
      fr: 'Sélectionner le pays',
      de: 'Land auswählen',
    },
    close: {
      en: 'Close',
      sw: 'Funga',
      fr: 'Fermer',
      de: 'Schließen',
    },
  },
  onboarding: {
    slides: [
      {
        id: 1,
        titleEn: 'Real trips. Local guides. Authentic experiences.',
        titleSw: 'Safari halisi. Waongozaji wa eneo. Uzoefu wa asili.',
        descriptionEn: 'Book curated safaris, beach getaways and cultural tours across Kenya & Tanzania.',
        descriptionSw: 'Weka safari zilizochaguliwa, mapumziko pwani na ziara za kitamaduni kote Kenya na Tanzania.',
      },
      {
        id: 2,
        titleEn: 'Transparent pricing. No hidden fees.',
        titleSw: 'Bei wazi. Hakuna ada zilizofichwa.',
        descriptionEn: 'See price breakdown including park fees, transport and accommodations.',
        descriptionSw: 'Tazama mgawanyiko wa bei, ikiwa ni pamoja na ada za hifadhi, usafiri na malazi.',
      },
      {
        id: 3,
        titleEn: 'Secure payments. M-Pesa ready.',
        titleSw: 'Malipo salama. Inaunga mkono M-Pesa.',
        descriptionEn: 'Pay with M-Pesa, card or PayPal. Instant confirmations and QR ticketing.',
        descriptionSw: 'Lipa kwa M-Pesa, kadi au PayPal. Uthibitisho wa papo hapo na tiketi za QR.',
      },
    ],
    getStarted: {
      en: 'Get started',
      sw: 'Anza sasa',
      fr: 'Commencer',
      de: 'Loslegen',
    },
    skip: {
      en: 'Skip',
      sw: 'Ruka',
      fr: 'Passer',
      de: 'Überspringen',
    },
    chooseAction: {
      en: 'How would you like to continue?',
      sw: 'Ungependa kuendelea vipi?',
      fr: 'Comment souhaitez-vous continuer?',
      de: 'Wie möchten Sie fortfahren?',
    },
    loginOption: {
      en: 'I have an account',
      sw: 'Nina akaunti',
      fr: 'J\'ai un compte',
      de: 'Ich habe ein Konto',
    },
    signupOption: {
      en: 'Create new account',
      sw: 'Unda akaunti mpya',
      fr: 'Créer un nouveau compte',
      de: 'Neues Konto erstellen',
    },
  },
  login: {
    title: {
      en: 'Continue with phone',
      sw: 'Endelea kwa simu',
      fr: 'Continuer avec le téléphone',
      de: 'Mit Telefon fortfahren',
    },
    phonePlaceholder: {
      en: 'Enter your phone number',
      sw: 'Ingiza nambari yako ya simu',
      fr: 'Entrez votre numéro de téléphone',
      de: 'Geben Sie Ihre Telefonnummer ein',
    },
    sendCode: {
      en: 'Send code',
      sw: 'Tuma msimbo',
      fr: 'Envoyer le code',
      de: 'Code senden',
    },
    orContinueWith: {
      en: 'Or continue with',
      sw: 'Au endelea na',
      fr: 'Ou continuer avec',
      de: 'Oder fortfahren mit',
    },
    continueWithGoogle: {
      en: 'Continue with Google',
      sw: 'Endelea na Google',
      fr: 'Continuer avec Google',
      de: 'Mit Google fortfahren',
    },
    continueWithApple: {
      en: 'Continue with Apple',
      sw: 'Endelea na Apple',
      fr: 'Continuer avec Apple',
      de: 'Mit Apple fortfahren',
    },
    legal: {
      en: 'By continuing you agree to our Terms & Privacy.',
      sw: 'Kwa kuendelea unakubali Sheria & Sera zetu za Faragha.',
      fr: 'En continuant, vous acceptez nos Conditions et notre Politique de confidentialité.',
      de: 'Durch Fortfahren stimmen Sie unseren Bedingungen und Datenschutzrichtlinien zu.',
    },
    invalidPhone: {
      en: 'Invalid phone number',
      sw: 'Nambari ya simu si sahihi',
      fr: 'Numéro de téléphone invalide',
      de: 'Ungültige Telefonnummer',
    },
    loginWithEmail: {
      en: 'Log in with email?',
      sw: 'Ingia kwa barua pepe?',
      fr: 'Se connecter avec l\'email?',
      de: 'Mit E-Mail anmelden?',
    },
  },
  signup: {
    title: {
      en: 'Create your account',
      sw: 'Unda akaunti yako',
      fr: 'Créez votre compte',
      de: 'Erstellen Sie Ihr Konto',
    },
    fullName: {
      en: 'Full name',
      sw: 'Jina kamili',
      fr: 'Nom complet',
      de: 'Vollständiger Name',
    },
    email: {
      en: 'Email (optional)',
      sw: 'Barua pepe (si lazima)',
      fr: 'Email (optionnel)',
      de: 'E-Mail (optional)',
    },
    createAccount: {
      en: 'Create account',
      sw: 'Jisajili',
      fr: 'Créer un compte',
      de: 'Konto erstellen',
    },
    uploadPhoto: {
      en: 'Upload profile photo',
      sw: 'Pakia picha ya wasifu',
      fr: 'Télécharger une photo de profil',
      de: 'Profilbild hochladen',
    },
  },
  otp: {
    title: {
      en: 'Verify your number',
      sw: 'Thibitisha nambari yako',
      fr: 'Vérifiez votre numéro',
      de: 'Verifizieren Sie Ihre Nummer',
    },
    subtitle: {
      en: 'We sent a 6-digit code to',
      sw: 'Tumetuma msimbo wa tarakimu 6 kwa',
      fr: 'Nous avons envoyé un code à 6 chiffres à',
      de: 'Wir haben einen 6-stelligen Code an',
    },
    enterCode: {
      en: 'Enter the code to verify.',
      sw: 'Ingiza msimbo kuthibitisha nambari yako.',
      fr: 'Entrez le code pour vérifier.',
      de: 'Geben Sie den Code zur Verifizierung ein.',
    },
    verify: {
      en: 'Verify',
      sw: 'Thibitisha',
      fr: 'Vérifier',
      de: 'Verifizieren',
    },
    resendCodeIn: {
      en: 'Resend code in',
      sw: 'Tuma tena msimbo katika',
      fr: 'Renvoyer le code dans',
      de: 'Code erneut senden in',
    },
    resendCode: {
      en: 'Resend code',
      sw: 'Tuma tena msimbo',
      fr: 'Renvoyer le code',
      de: 'Code erneut senden',
    },
    changeNumber: {
      en: 'Change number',
      sw: 'Badilisha nambari',
      fr: 'Changer de numéro',
      de: 'Nummer ändern',
    },
    incorrectCode: {
      en: 'Incorrect code. Try again.',
      sw: 'Msimbo sio sahihi. Jaribu tena.',
      fr: 'Code incorrect. Réessayez.',
      de: 'Falscher Code. Versuchen Sie es erneut.',
    },
    tooManyAttempts: {
      en: 'Too many attempts. Try again in 15 minutes.',
      sw: 'Maombi mengi. Jaribu tena baada ya dakika 15.',
      fr: 'Trop de tentatives. Réessayez dans 15 minutes.',
      de: 'Zu viele Versuche. Versuchen Sie es in 15 Minuten erneut.',
    },
    verificationSuccess: {
      en: 'Phone number verified successfully!',
      sw: 'Nambari ya simu imethibitishwa!',
      fr: 'Numéro de téléphone vérifié avec succès!',
      de: 'Telefonnummer erfolgreich verifiziert!',
    },
  },
  toast: {
    success: {
      en: 'Success!',
      sw: 'Mafanikio!',
      fr: 'Succès!',
      de: 'Erfolg!',
    },
    error: {
      en: 'Error',
      sw: 'Hitilafu',
      fr: 'Erreur',
      de: 'Fehler',
    },
    info: {
      en: 'Info',
      sw: 'Taarifa',
      fr: 'Info',
      de: 'Info',
    },
  },
};