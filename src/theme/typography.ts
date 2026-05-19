import { TextStyle } from 'react-native';

export const typography: Record<string, TextStyle> = {
  h1: {
    fontFamily: 'Figtree',
    fontSize: 30,
    fontWeight: '700',
    lineHeight: 36,
  },
  h2: {
    fontFamily: 'Figtree',
    fontSize: 24,
    fontWeight: '700',
    lineHeight: 28,
  },
  h3: {
    fontFamily: 'Figtree',
    fontSize: 20,
    fontWeight: '600',
    lineHeight: 26,
  },
  body: {
    fontFamily: 'Noto Sans',
    fontSize: 16,
    fontWeight: '400',
    lineHeight: 24,
  },
  bodySmall: {
    fontFamily: 'Noto Sans',
    fontSize: 14,
    fontWeight: '400',
    lineHeight: 21,
  },
  caption: {
    fontFamily: 'Noto Sans',
    fontSize: 12,
    fontWeight: '400',
    lineHeight: 17,
  },
  button: {
    fontFamily: 'Noto Sans',
    fontSize: 16,
    fontWeight: '600',
    lineHeight: 20,
  },
};