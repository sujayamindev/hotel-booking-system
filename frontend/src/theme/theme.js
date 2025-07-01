import { createTheme } from '@mui/material/styles';

// Color palette
const colors = {
  primary: {
    main: '#0a0a0a',  // Main brand color used in header, buttons, etc.
    dark: '#00464b',  // Darker version for hover states
    light: '#f8f8f8', // Light version used for backgrounds
  },
  secondary: {
    main: '#00464b',  // Used in hotel header background
    dark: '#003438',
    light: '#e0e0e0', // Used for borders
  },
  text: {
    primary: '#1a1a1a',
    secondary: '#666666',
  },
  background: {
    default: '#f5f5f5',
    paper: '#ffffff',
    light: '#f8f8f8',
  },
  border: {
    main: '#dddddd',
    light: '#e0e0e0',
  },
  action: {
    hover: '#e5e5e5',
  },
};

// Create theme
const theme = createTheme({
  palette: {
    primary: {
      main: colors.primary.main,
      dark: colors.primary.dark,
      light: colors.primary.light,
    },
    secondary: {
      main: colors.secondary.main,
      dark: colors.secondary.dark,
      light: colors.secondary.light,
    },
    text: {
      primary: colors.text.primary,
      secondary: colors.text.secondary,
    },
    background: {
      default: colors.background.default,
      paper: colors.background.paper,
      light: colors.background.light,
    },
    border: colors.border,
    action: {
      hover: colors.action.hover,
    },
  },
  typography: {
    fontFamily: "'DM Sans', sans-serif",
    h1: {
      fontWeight: 600,
      letterSpacing: '-0.02em',
    },
    h5: {
      fontWeight: 600,
    },
    h6: {
      fontWeight: 600,
    },
    button: {
      textTransform: 'none',
      fontWeight: 500,
    },
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 10,
          boxShadow: 'none',
          '&:hover': {
            boxShadow: 'none',
          },
        },
      },
    },
    MuiInputBase: {
      styleOverrides: {
        root: {
          fontFamily: "'DM Sans', sans-serif",
        },
      },
    },
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          borderRadius: 8,
          '& fieldset': {
            borderColor: colors.border.main,
          },
          '&:hover fieldset': {
            borderColor: colors.border.main,
          },
        },
      },
    },
  },
});

export default theme;
