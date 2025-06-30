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
import { useTheme } from '@mui/material/styles';

const HotelHeader = ({ hotelId }) => {
  const [hotel, setHotel] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const theme = useTheme();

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
    <Box>
      {/* Hotel Details */}
      <Box sx={{ 
        bgcolor: 'secondary.main', 
        color: 'white',
        py: 4,
        borderBottom: '1px solid rgba(255,255,255,0.1)',
        mt: 7
      }}>
        <Container>
          <Box sx={{ display: 'flex', gap: 2 }}>
            <Box
              component="img"
              src={logoSvg}
              alt="Hotel Logo"
              sx={{
                pl: 6,
                height: 75,
                objectFit: 'contain',
                filter: 'brightness(0) invert(1)'
              }}
            />
            <Stack spacing={1} sx={{ml: 2, alignSelf: 'center'}}>
              <Typography variant="h5" component="h1" 
              sx={{ 
                fontWeight: 600,
                letterSpacing: '-0.2px',
                fontFamily: "Old Standard TT",
              }}>
                {hotel?.name}
              </Typography>
              <Stack spacing={4} sx={{ color: 'rgba(255,255,255,0.9)' }}>
                <Stack direction="row" spacing={4}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <ApartmentIcon sx={{ fontSize: 20 }} />
                    <Typography variant="body2">Hotel Details</Typography>
                  </Box>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <PlaceIcon sx={{ fontSize: 20 }} />
                    <Typography variant="body2">{hotel?.address}</Typography>
                  </Box>
                  <Typography variant="body2"> | </Typography>
                  <Rating 
                    value={hotel?.rating} 
                    precision={0.1} 
                    readOnly 
                    sx={{ color: 'rgba(255,255,255,0.9)', fontSize: '1rem' }}
                  />
                  
                  </Box>
                </Stack>
              </Stack>
            </Stack>
          </Box>
        </Container>
      </Box>

      {/* Hotel Image */}
      <Box sx={{
        width: '100%',
        height: '350px',
        position: 'relative',
        '&::before': {
          content: '""',
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          height: '40%',
          background: 'linear-gradient(to top, rgba(0,0,0,0.5), transparent)',
        }
      }}>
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
      </Box>
    </Box>
  );
};

export default HotelHeader;
