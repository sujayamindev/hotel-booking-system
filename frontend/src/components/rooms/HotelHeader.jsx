import { 
  Box, 
  Container, 
  Typography, 
  Stack, 
  Rating,
  CircularProgress
} from '@mui/material';
import { useState, useEffect } from 'react';
import PlaceIcon from '@mui/icons-material/Place';
import ApartmentIcon from '@mui/icons-material/Apartment';
import logoSvg from '../../assets/images/lotus.svg';
import { getHotelById } from '../../services/roomService';
import { getHotelImage } from '../../utils/hotelImages';
import { ThemeProvider } from '@mui/material/styles';
import theme from '../../theme/theme';

const HotelHeader = ({ hotelId }) => {
  const [hotel, setHotel] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchHotelDetails = async () => {
      try {
        const data = await getHotelById(hotelId);
        setHotel(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchHotelDetails();
  }, [hotelId]);

  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', mt: 10 }}>
        <CircularProgress />
      </Box>
    );
  }

  if (error) {
    return (
      <Box sx={{ mt: 10, textAlign: 'center' }}>
        <Typography color="error">Error loading hotel details: {error}</Typography>
      </Box>
    );
  }

  return (
    <ThemeProvider theme={theme}>
      <Box sx={{ mx: { xs: 1.5, md: 9 }, mt: 7 }}>
        {/* Combined Hotel Image with Overlay Details */}
        <Box sx={{
          width: '100%',
          height: { xs: '280px', md: '400px' },
          position: 'relative',
          overflow: 'hidden',
          borderBottomLeftRadius: { xs: '32px', md: '80px' },
          borderBottomRightRadius: { xs: '32px', md: '80px' },
          '&::before': {
            content: '""',
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            // Darker on the left where the name and address sit
            background: 'linear-gradient(90deg, rgba(0,0,0,0.65) 0%, rgba(0,0,0,0.35) 55%, rgba(0,0,0,0.15) 100%)',
            zIndex: 1,
          }
        }}>
          {/* Background Image */}
          <Box
            component="img"
            src={getHotelImage(hotel?.hotelId)}
            alt={`${hotel?.name} Exterior`}
            sx={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              filter: 'saturate(1.1)',
            }}
          />
          
          {/* Hotel Details Overlay */}
          <Container sx={{ 
            position: 'absolute', 
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            zIndex: 2, 
            height: '100%',
            display: 'flex',
            alignItems: 'center',
            color: 'white'
          }}>
            <Box sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
              <Box
                component="img"
                src={logoSvg}
                alt="Hotel Logo"
                sx={{
                  display: { xs: 'none', sm: 'block' },
                  pl: { sm: 2, md: 6 },
                  mt: 0.5,
                  height: 100,
                  objectFit: 'contain',
                  filter: 'brightness(0) invert(1)',
                  dropShadow: '0 2px 4px rgba(0,0,0,0.3)'
                }}
              />
              <Stack spacing={1} sx={{ ml: { xs: 0, sm: 2 } }}>
                <Typography variant="h4" component="h1" 
                sx={{ 
                  fontWeight: 700,
                  letterSpacing: '-0.2px',
                  fontSize: { xs: '1.6rem', md: '2.125rem' },
                  textShadow: '0 2px 4px rgba(0,0,0,0.5)',
                  mb: 1
                }}>
                  {hotel?.name}
                </Typography>
                <Stack spacing={1} sx={{ color: 'rgba(255,255,255,0.95)' }}>
                  <Stack direction={{ xs: 'column', sm: 'row' }} spacing={{ xs: 1, sm: 4 }} sx={{ alignItems: { xs: 'flex-start', sm: 'center' } }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <PlaceIcon sx={{ fontSize: 20, filter: 'drop-shadow(0 1px 2px rgba(0,0,0,0.3))' }} />
                      <Typography variant="body1" sx={{ textShadow: '0 1px 2px rgba(0,0,0,0.5)' }}>
                        {hotel?.address}
                      </Typography>
                    </Box>

                    <Rating 
                      value={hotel?.rating} 
                      precision={0.1} 
                      readOnly 
                      sx={{ 
                        color: 'rgba(255,255,255,0.95)', 
                        fontSize: '1rem',
                        filter: 'drop-shadow(0 1px 2px rgba(0,0,0,0.3))'
                      }}
                    />
                  </Stack>
                </Stack>
              </Stack>
            </Box>
          </Container>
        </Box>
      </Box>
    </ThemeProvider>
  );
};

export default HotelHeader;
