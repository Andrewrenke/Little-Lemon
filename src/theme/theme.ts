import { createTheme } from '@mui/material/styles';

// Little Lemon brand colors
const littleLemonColors = {
  primary: '#F4CE14', // Yellow
  secondary: '#495E57', // Dark Green
  white: '#FFFFFF',
  darkGray: '#333333',
};

export const theme = createTheme({
  palette: {
    primary: {
      main: littleLemonColors.primary,
      contrastText: littleLemonColors.darkGray,
    },
    secondary: {
      main: littleLemonColors.secondary,
      contrastText: littleLemonColors.white,
    },
    background: {
      default: littleLemonColors.white,
      paper: littleLemonColors.white,
    },
    text: {
      primary: littleLemonColors.darkGray,
      secondary: 'rgba(51, 51, 51, 0.7)',
    },
    grey: {
      50: '#fafafa',
      100: '#f5f5f5',
      200: '#eeeeee',
      300: '#e0e0e0',
    },
  },
  typography: {
    fontFamily: '"Inter", "Roboto", sans-serif',
    h1: {
      fontSize: '2rem',
      fontWeight: 600,
      color: littleLemonColors.darkGray,
    },
    h2: {
      fontSize: '1.5rem',
      fontWeight: 600,
      color: littleLemonColors.darkGray,
    },
    h3: {
      fontSize: '1.25rem',
      fontWeight: 600,
      color: littleLemonColors.darkGray,
    },
    h4: {
      fontSize: '1.125rem',
      fontWeight: 600,
      color: littleLemonColors.darkGray,
    },
    h5: {
      fontSize: '1rem',
      fontWeight: 500,
      color: littleLemonColors.darkGray,
    },
    body1: {
      fontSize: '1rem',
      lineHeight: 1.5,
      color: littleLemonColors.darkGray,
    },
    body2: {
      fontSize: '0.875rem',
      lineHeight: 1.5,
      color: 'rgba(51, 51, 51, 0.7)',
    },
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 16,
          textTransform: 'none',
          fontSize: '1rem',
          fontWeight: 500,
          padding: '12px 24px',
          boxShadow: 'none',
          '&:hover': {
            boxShadow: '0 4px 8px rgba(0,0,0,0.12)',
          },
        },
        containedPrimary: {
          backgroundColor: littleLemonColors.primary,
          color: littleLemonColors.darkGray,
          '&:hover': {
            backgroundColor: `${littleLemonColors.primary}E6`, // 90% opacity
          },
        },
        containedSecondary: {
          backgroundColor: littleLemonColors.secondary,
          color: littleLemonColors.white,
          '&:hover': {
            backgroundColor: `${littleLemonColors.secondary}E6`,
          },
        },
        outlined: {
          borderColor: littleLemonColors.secondary,
          color: littleLemonColors.secondary,
          '&:hover': {
            backgroundColor: littleLemonColors.secondary,
            color: littleLemonColors.white,
          },
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 16,
          boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
          border: 'none',
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: {
          borderRadius: 12,
        },
        colorPrimary: {
          backgroundColor: littleLemonColors.primary,
          color: littleLemonColors.darkGray,
        },
        colorSecondary: {
          backgroundColor: littleLemonColors.secondary,
          color: littleLemonColors.white,
        },
      },
    },
    MuiRadio: {
      styleOverrides: {
        root: {
          color: littleLemonColors.secondary,
          '&.Mui-checked': {
            color: littleLemonColors.primary,
          },
        },
      },
    },
    MuiTextField: {
      styleOverrides: {
        root: {
          '& .MuiOutlinedInput-root': {
            borderRadius: 12,
            '&:hover fieldset': {
              borderColor: littleLemonColors.primary,
            },
            '&.Mui-focused fieldset': {
              borderColor: littleLemonColors.primary,
            },
          },
        },
      },
    },
  },
  breakpoints: {
    values: {
      xs: 0,
      sm: 600,
      md: 960,
      lg: 1280,
      xl: 1920,
    },
  },
});

export {};