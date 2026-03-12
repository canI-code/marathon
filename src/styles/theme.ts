// Chakra UI v3 compatible theme tokens — ATAL RUN clean design system

export const colors = {
  /** Deep ocean blue — primary brand color */
  brand: {
    50:  '#E8F1F5',
    100: '#C6DAE5',
    200: '#9BBFCF',
    300: '#6FA3B9',
    400: '#4D8EAA',
    500: '#1B4965',  // primary
    600: '#163C54',
    700: '#113042',
    800: '#0B2330',
    900: '#06151D',
  },
  /** Warm gold — accent, used sparingly */
  accent: {
    50:  '#FAF4E8',
    100: '#F2E4C4',
    200: '#E8D09A',
    300: '#DCBB70',
    400: '#CAA968',  // accent
    500: '#B39259',
    600: '#9A7A4A',
    700: '#7C623C',
    800: '#5E4A2E',
    900: '#403220',
  },
  /** Neutral grays */
  neutral: {
    50:  '#FFFFFF',
    100: '#F8F9FA',
    200: '#E8E8ED',
    300: '#D0D0D8',
    400: '#8A8AA3',
    500: '#4A4A68',
    600: '#1A1A2E',
  },
};

export const fonts = {
  heading: `'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif`,
  body:    `'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif`,
};

export const fontSizes = {
  hero: 'clamp(3rem, 6vw, 5rem)',
  h2:   'clamp(2rem, 4vw, 3rem)',
  h3:   '1.5rem',
  body: '1.05rem',
  sm:   '0.875rem',
};

export const fontWeights = {
  regular: 400,
  semibold: 600,
};

export const radii = {
  sm: '8px',
  md: '12px',
  lg: '16px',
  full: '9999px',
};

export const shadows = {
  card:      '0 4px 20px rgba(27, 73, 101, 0.08)',
  cardHover: '0 8px 32px rgba(27, 73, 101, 0.14)',
};

export const breakpoints = {
  sm:   '480px',
  md:   '768px',
  lg:   '1024px',
  xl:   '1200px',
  '2xl': '1440px',
};
