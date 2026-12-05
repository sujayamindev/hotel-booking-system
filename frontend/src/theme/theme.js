import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  palette: {
    primary: {
      main: '#1b3a36',
      light: '#e6efed',
      lighter: '#f0f5f4',
      dark: '#0f2421',
      contrastText: '#ffffff',
    },
    // Strong accent used by pages (profile header, 404 actions)
    secondary: {
      main: '#2f6b63',
      light: '#e6efed',
      dark: '#1b3a36',
      contrastText: '#ffffff',
    },
    // Section labels on the homepage (About, Hotels, Amenities, call-to-action)
    accent: {
      main: '#fb8500',
    },
    background: {
      default: '#FFFDF6',
      paper: '#ffffff',
      light: '#f8f8f8',
    },
    text: {
      primary: 'rgba(0, 0, 0, 0.87)',
      secondary: 'rgba(0, 0, 0, 0.5)',
      dark: 'rgba(0, 0, 0, 0.7)',
      light: 'rgba(255, 255, 255, 1)',
      hint: 'rgba(255, 255, 255, 0.5)',
    },
    // Used for dividers/borders (e.g. the dashboard sidebar)
    border: {
      main: '#e0e0e0',
    },
  },
  typography: {
    fontFamily: "'DM Sans', sans-serif",
    h1: {
      fontWeight: 600,
      letterSpacing: '-0.02em',
    },
    h6: {
      fontWeight: 400,
      lineHeight: 1.5,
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
          borderRadius: 100,
          whiteSpace: 'nowrap',
        },
        // Pill buttons on normal-size buttons only, so small/dense buttons (dialogs, dashboard) keep their size
        sizeMedium: {
          fontSize: '1rem',
          padding: '12px 32px',
          // Side-by-side full-width buttons (e.g. dashboard Go Back / Logout) need less side padding
          '&.MuiButton-fullWidth': {
            paddingLeft: 12,
            paddingRight: 12,
          },
        },
      },
    }
  },
});

export default theme;
