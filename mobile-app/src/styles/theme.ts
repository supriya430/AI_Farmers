import { DefaultTheme } from 'styled-components/native';

export const theme: DefaultTheme = {
  colors: {
    primary: '#2E7D32',
    secondary: '#8BC34A',
    accent: '#FFB300',
    background: '#F9FBF7',
    surface: '#FFFFFF',
    text: '#1B1B1B',
    muted: '#4E5A52',
    border: '#E1E6E0',
    danger: '#D32F2F',
    info: '#0288D1',
    success: '#2E7D32',
    warning: '#FFB300'
  },
  spacing: (n: number) => n * 8,
  radii: {
    sm: 8,
    md: 12,
    lg: 16,
    xl: 24
  },
  shadow: {
    card: {
      elevation: 2
    }
  }
};
