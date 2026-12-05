import { Box, Container, Typography, Card, CardMedia } from '@mui/material';
import { useEffect, useState } from 'react';
import { getHotels } from '../../services/roomService';
import { getHotelImage } from '../../utils/hotelImages';
import GradeIcon from '@mui/icons-material/Grade';
import { ThemeProvider } from '@mui/material/styles';
import theme from '../../theme/theme';

const HotelsSection = () => {
  const [hotels, setHotels] = useState([]);

  useEffect(() => {
    const fetchHotels = async () => {
      try {
        const hotelData = await getHotels();
        setHotels(hotelData);
      } catch (error) {
        console.error('Error fetching hotels:', error);
      }
    };

    fetchHotels();
  }, []);

  return (
    <ThemeProvider theme={theme}>
      <Box 
        sx={{ 
          py: 10,
          background: theme.palette.background.default,
          position: 'relative',
          textAlign: 'center',
        }}
      >
        <Container maxWidth="xl">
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
                LOCATIONS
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
                Our Hotels
              </Typography>
              <Typography
                variant="body1"
                sx={{
                  color: 'text.secondary',
                  margin: '0 auto',
                  mb: 6
                }}
              >
                Discover luxury and comfort across our collection of premium hotels
              </Typography>
          {/* 1 / 2 / 3 / 5 columns as the screen widens */}
          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', md: 'repeat(3, 1fr)', lg: 'repeat(5, 1fr)' },
              gap: 3,
              maxWidth: { xs: 420, sm: '100%' },
              mx: 'auto',
            }}
          >
            {hotels.map((hotel) => (
              <Box key={hotel.hotelId}>
                <Card 
                  sx={{ 
                    position: 'relative',
                    width: '100%',
                    height: { xs: 360, md: 400 },
                    borderRadius: 2,
                    border: 0,
                    boxShadow: 'none',
                    overflow: 'hidden',
                    '&:hover img': {
                      transform: 'scale(1.1)',
                    }
                  }}
                >
                  <CardMedia
                    component="img"
                    height="100%"
                    image={getHotelImage(hotel.hotelId)}
                    alt={hotel.name}
                    sx={{
                      objectFit: 'cover',
                      transition: 'transform 0.6s ease-in-out',
                      opacity: 0.9,
                    }}
                  />
                  {/* Rating display in top right corner */}
                  <Box
                    sx={{
                      position: 'absolute',
                      top: 16,
                      right: 16,
                      backgroundColor: 'rgba(0, 0, 0, 0.45)',
                      backdropFilter: 'blur(4px)',
                      borderRadius: 2,
                      px: 1.5,
                      py: 0.5,
                      display: 'flex',
                      alignItems: 'center',
                      gap: 0.5,
                      zIndex: 2,
                    }}
                  >
                    <GradeIcon 
                      sx={{ 
                        color: '#FFD700',
                        fontSize: '1rem',
                        mt: -0.1,
                      }} 
                    />
                    <Typography 
                      variant="body2"
                      sx={{ 
                        color: theme.palette.text.light,
                        fontWeight: 600,
                        fontSize: '0.875rem'
                      }}
                    >
                      {hotel.rating ? hotel.rating.toFixed(1) : 'N/A'}
                    </Typography>
                  </Box>

                  <Box
                    className="hotel-name"
                    sx={{
                      position: 'absolute',
                      top: 0,
                      bottom: 0,
                      left: 0,
                      right: 0,
                      p: 3,
                      pb: 4,
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'flex-end',
                      // Strong scrim at the bottom where the name sits, so it reads on bright photos
                      background: 'linear-gradient(to top, rgba(0,0,0,0.8) 0%, rgba(0,0,0,0.45) 35%, rgba(0,0,0,0) 65%)',
                      opacity: 1,
                      transition: 'opacity 0.3s ease-in-out',
                    }}
                  >
                    
                    <Typography 
                      variant="h5"
                      sx={{ 
                        color: '#ffffff',
                        fontWeight: 600,
                        textAlign: 'center',
                        lineHeight: 1.2,
                        mb: 0.5
                      }}
                    >
                      {hotel.name}
                    </Typography>
                    <Typography 
                      variant="subtitle1"
                      sx={{ 
                        color: '#ffffff',
                        textAlign: 'center',
                        opacity: 0.9
                      }}
                    >
                      {hotel.city}
                    </Typography>
                  </Box>
                </Card>
              </Box>
            ))}
          </Box>
        </Container>
      </Box>
    </ThemeProvider>
  );
};

export default HotelsSection;
