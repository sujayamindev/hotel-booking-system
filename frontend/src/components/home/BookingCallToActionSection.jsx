import React from 'react';
import { Box, Container, Typography, Button } from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import { ThemeProvider } from '@mui/material/styles';
import theme from '../../theme/theme';

const BookingCallToActionSection = () => {
  const scrollToSearchBar = () => {
    const searchBar = document.getElementById('search-bar');
    if (searchBar) {
      searchBar.scrollIntoView({
        behavior: 'smooth',
        block: 'center'
      });
    }
  };

  return (
    <ThemeProvider theme={theme}>
      <Box 
        sx={{ 
          py: 10,
          pb: 12,
          background: theme.palette.background.default,
          position: 'relative',
          overflow: 'hidden',
          '&::before': {
            content: '""',
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            zIndex: 1
          }
        }}
      >
        <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 2 }}>
          <Box sx={{ textAlign: 'center' }}>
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
              READY TO EXPERIENCE LUXURY?
            </Typography>
            <Typography 
              variant="h2" 
              component="h2" 
              sx={{ 
                fontSize: { xs: '2rem', md: '2.75rem' },
                fontWeight: 700,
                color: theme.palette.primary.main,
                mb: 3,
                letterSpacing: '-0.02em'
              }}
            >
              Book Your Perfect Stay
            </Typography>
            <Typography
              variant="body1"
              sx={{
                color: theme.palette.text.secondary,
                margin: '0 auto',
                mb: 5,
                maxWidth: '60%',
                fontSize: '1.1rem',
                lineHeight: 1.6
              }}
            >
              Don't wait – your dream getaway is just a click away. Experience unparalleled comfort and luxury at our premium hotels.
            </Typography>
            <Button
              variant="contained"
              onClick={scrollToSearchBar}
              startIcon={<SearchIcon />}
              sx={{
                backgroundColor: theme.palette.primary.main,
                color: theme.palette.text.light,
                borderRadius: 50,
                px: 6,
                py: 2,
                fontSize: '1.1rem',
                fontWeight: 700,
                textTransform: 'none',
                boxShadow: '0',
                transition: 'all 0.3s ease-in-out',
                border: `3px solid ${theme.palette.primary.main}`,
                '&:hover': {
                  backgroundColor: theme.palette.background.default,
                  color: theme.palette.primary.main,
                  boxShadow: '0',
                  border: `3px solid ${theme.palette.primary.main}`
                },
                '& .MuiSvgIcon-root': {
                  fontSize: '1.3rem'
                }
              }}
            >
              Find Your Perfect Room
            </Button>
          </Box>
        </Container>
      </Box>
    </ThemeProvider>
  );
};

export default BookingCallToActionSection;
