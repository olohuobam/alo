import { Platform } from 'react-native';

// ALO palette — earth, clay, gold, night fire
export const Colors = {
  light: {
    text: '#1C1410',
    textSecondary: '#6B5D52',
    background: '#FBF5EC',
    card: '#FFFFFF',
    border: '#EADFCF',
    primary: '#B9461C',
    primaryText: '#FFFFFF',
    accent: '#D4A017',
    muted: '#F3E9DA',
  },
  dark: {
    text: '#F8EFE3',
    textSecondary: '#B8A898',
    background: '#15100C',
    card: '#221A14',
    border: '#3A2D22',
    primary: '#E0642E',
    primaryText: '#FFFFFF',
    accent: '#E8B82A',
    muted: '#2C221A',
  },
} as const;

export type ThemeColors = { [K in keyof typeof Colors.light]: string };

export const Fonts = Platform.select({
  ios: { sans: 'system-ui', serif: 'ui-serif' },
  web: { sans: 'system-ui, sans-serif', serif: 'Georgia, serif' },
  default: { sans: 'normal', serif: 'serif' },
})!;

export const Spacing = { xs: 4, sm: 8, md: 16, lg: 24, xl: 32 } as const;
export const Radius = { sm: 8, md: 14, lg: 22, pill: 999 } as const;
