export interface User {
  id: string;
  name: string;
  phone: string;
  email?: string;
  avatar?: string;
}

export interface Language {
  code: 'en' | 'sw';
  name: string;
  nativeName: string;
}

export interface Country {
  code: string;
  name: string;
  dialCode: string;
  flag: string;
}

export interface OnboardingSlide {
  id: number;
  titleEn: string;
  titleSw: string;
  descriptionEn: string;
  descriptionSw: string;
  image: string;
}