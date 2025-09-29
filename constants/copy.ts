import { Language } from '@/types';

export const languages: Language[] = [
  { code: 'en', name: 'English', nativeName: 'English' },
  { code: 'sw', name: 'Kiswahili', nativeName: 'Kiswahili' },
];

export const copy = {
  splash: {
    tagline: {
      en: 'Treeps — Trips by local guides',
      sw: 'Treeps — Safari za waongozaji wa eneo',
    },
  },
  languageSelect: {
    title: {
      en: 'Choose language',
      sw: 'Chagua lugha',
    },
    continue: {
      en: 'Continue',
      sw: 'Endelea',
    },
    setRegion: {
      en: 'Set region',
      sw: 'Weka eneo',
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
    },
    skip: {
      en: 'Skip',
      sw: 'Ruka',
    },
  },
  login: {
    title: {
      en: 'Continue with phone',
      sw: 'Endelea kwa simu',
    },
    phonePlaceholder: {
      en: 'Enter your phone number',
      sw: 'Ingiza nambari yako ya simu',
    },
    sendCode: {
      en: 'Send code',
      sw: 'Tuma msimbo',
    },
    orContinueWith: {
      en: 'Or continue with',
      sw: 'Au endelea na',
    },
    continueWithGoogle: {
      en: 'Continue with Google',
      sw: 'Endelea na Google',
    },
    continueWithApple: {
      en: 'Continue with Apple',
      sw: 'Endelea na Apple',
    },
    legal: {
      en: 'By continuing you agree to our Terms & Privacy.',
      sw: 'Kwa kuendelea unakubali Sheria & Sera zetu za Faragha.',
    },
    invalidPhone: {
      en: 'Invalid phone number',
      sw: 'Nambari ya simu si sahihi',
    },
  },
  signup: {
    title: {
      en: 'Create your account',
      sw: 'Unda akaunti yako',
    },
    fullName: {
      en: 'Full name',
      sw: 'Jina kamili',
    },
    email: {
      en: 'Email (optional)',
      sw: 'Barua pepe (si lazima)',
    },
    createAccount: {
      en: 'Create account',
      sw: 'Jisajili',
    },
  },
  otp: {
    title: {
      en: 'Verify your number',
      sw: 'Thibitisha nambari yako',
    },
    subtitle: {
      en: 'We sent a 6-digit code to',
      sw: 'Tumetuma msimbo wa tarakimu 6 kwa',
    },
    enterCode: {
      en: 'Enter the code to verify.',
      sw: 'Ingiza msimbo kuthibitisha nambari yako.',
    },
    verify: {
      en: 'Verify',
      sw: 'Thibitisha',
    },
    resendCodeIn: {
      en: 'Resend code in',
      sw: 'Tuma tena msimbo katika',
    },
    resendCode: {
      en: 'Resend code',
      sw: 'Tuma tena msimbo',
    },
    changeNumber: {
      en: 'Change number',
      sw: 'Badilisha nambari',
    },
    incorrectCode: {
      en: 'Incorrect code. Try again.',
      sw: 'Msimbo sio sahihi. Jaribu tena.',
    },
    tooManyAttempts: {
      en: 'Too many attempts. Try again in 15 minutes.',
      sw: 'Maombi mengi. Jaribu tena baada ya dakika 15.',
    },
  },
};