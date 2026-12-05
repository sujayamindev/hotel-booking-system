import { Box, Container, Typography, Paper } from '@mui/material';
import { ThemeProvider } from '@mui/material/styles';
import theme from '../../theme/theme';

const AboutSection = () => {
  return (
    <ThemeProvider theme={theme}>
      <Box 
        sx={{ 
          pt: 4,
          pb: 10,
          background: theme.palette.background.default,
          position: 'relative',
          textAlign: 'center',
        }}
      >
      <Container maxWidth="lg">
        <Paper 
          elevation={0} 
          sx={{ 
            textAlign: 'center',
            position: 'relative',
            zIndex: 1,
            background: theme.palette.background.default,
          }}
        >
        <Typography 
          variant="overline" 
          sx={{
            color: theme.palette.accent.main,
            fontWeight: 600,
            letterSpacing: '0.1em',
            mb: 2,
            display: 'block'
          }}
        >
          Experience Luxury Redefined
        </Typography>
        <Typography 
          variant="h2" 
          component="h2" 
          sx={{ 
            fontSize: { xs: '2rem', md: '2.75rem' },
            fontWeight: 700,
            color: '#1b3a36',
            mb: 2,
            letterSpacing: '-0.02em'
          }}
        >
          Welcome to Sapphire Hotels
        </Typography>
        
        <Typography 
          sx={{ 
            fontSize: '1.1rem',
            color: '#1b3a36',
            maxWidth: '80vw',
            mx: 'auto',
            lineHeight: 1.8,
            mt: 4,
            opacity: 0.9,
            fontWeight: 400,
          }}
          >
            Sapphire Hotels, where exceptional hospitality meets timeless elegance. 
            Nestled in the most coveted locations, our collection of luxury properties offers more 
            than just a place to stay—it's an invitation to experience the extraordinary. 
            From bespoke services to world-class amenities, every detail is crafted to elevate 
            your journey into an unforgettable story of comfort, sophistication, and unparalleled luxury.
          </Typography>
        </Paper>
      </Container>
    </Box>
    </ThemeProvider>
  );
};

export default AboutSection;
