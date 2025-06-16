import { 
  Box, 
  Container, 
  Typography, 
  Stack, 
  Rating 
} from '@mui/material';
import PlaceIcon from '@mui/icons-material/Place';
import ApartmentIcon from '@mui/icons-material/Apartment';
import logoSvg from '../../assets/images/mandala.svg'; 

const HotelHeader = ({ destination }) => {
  return (
    <Box>
      {/* Hotel Details */}
      <Box sx={{ 
        bgcolor: '#00464b', 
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
                height: 70,
                objectFit: 'contain',
                filter: 'brightness(0) invert(1)'
              }}
            />
            <Stack spacing={1} sx={{ml: 2, alignSelf: 'center'}}>
              <Typography variant="h5" component="h1" sx={{ 
                fontWeight: 600,
                letterSpacing: '-0.5px'
              }}>
                Beachside Resort {destination}
              </Typography>
              <Stack direction="row" spacing={4} sx={{ color: 'rgba(255,255,255,0.9)' }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <ApartmentIcon sx={{ fontSize: 20 }} />
                  <Typography variant="body2">Hotel Details</Typography>
                </Box>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <PlaceIcon sx={{ fontSize: 20 }} />
                  <Typography variant="body2">123 Beach Road, {destination}, Sri Lanka</Typography>
                </Box>
              </Stack>
            </Stack>
          </Box>
        </Container>
      </Box>

      {/* Banner Image */}
      <Box sx={{
        width: '100%',
        height: '300px',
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
          src="https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=2000&h=800"
          alt="Hotel Exterior"
          sx={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
          }}
        />
      </Box>
    </Box>
  );
};

export default HotelHeader;
