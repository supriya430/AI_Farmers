import 'styled-components/native';

declare module 'styled-components/native' {
  export interface DefaultTheme {
    colors: {
      primary: string;
      secondary: string;
      accent: string;
      background: string;
      surface: string;
      text: string;
      muted: string;
      border: string;
      danger: string;
      info: string;
      success: string;
      warning: string;
    };
    spacing: (n: number) => number;
    radii: {
      sm: number;
      md: number;
      lg: number;
      xl: number;
    };
    shadow: {
      card: {
        elevation: number;
      };
    };
  }
}
