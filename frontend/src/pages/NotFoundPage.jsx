import { Box, Button, Container, Typography } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { Home as HomeIcon, Hotel as HotelIcon, Search as SearchIcon } from '@mui/icons-material';

const NotFoundPage = () => {
  const navigate = useNavigate();

  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        bgcolor: 'background.default',
        pt: { xs: 10, md: 12 },
        pb: 4
      }}
    >
      <Container maxWidth="md">
        <Box
          sx={{
            textAlign: 'center',
            py: { xs: 6, md: 8 },
            px: { xs: 3, md: 6 },
            bgcolor: 'white',
            borderRadius: '10px',
            border: '1px solid',
            borderColor: 'divider',
          }}
        >
          {/* Decorative Icon */}
          <Box
            sx={{
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: 120,
              height: 120,
              borderRadius: '50%',
              bgcolor: 'rgba(0, 70, 75, 0.1)',
              mb: 3
            }}
          >
            <HotelIcon sx={{ fontSize: 60, color: 'secondary.main' }} />
          </Box>

          {/* 404 Text */}
          <Typography
            variant="h1"
            sx={{
              fontSize: { xs: '5rem', sm: '7rem', md: '8rem' },
              fontWeight: 700,
              color: 'primary.main',
              mb: 2,
              lineHeight: 1
            }}
          >
            404
          </Typography>

          {/* Heading */}
          <Typography
            variant="h4"
            sx={{
              mb: 2,
              fontWeight: 600,
              fontSize: { xs: '1.5rem', md: '2rem' }
            }}
          >
            Room Not Found
          </Typography>

          {/* Description */}
          <Typography
            variant="body1"
            color="text.secondary"
            sx={{ 
              mb: 4, 
              maxWidth: '500px', 
              mx: 'auto',
              lineHeight: 1.7,
              fontSize: '1rem'
            }}
          >
            Oops! The page you're looking for seems to have checked out. 
            The URL might be incorrect or the page may have been moved.
          </Typography>

          {/* Action Buttons */}
          <Box 
            sx={{ 
              display: 'flex', 
              gap: 2, 
              justifyContent: 'center',
              flexWrap: 'wrap'
            }}
          >
            <Button
              variant="contained"
              size="large"
              startIcon={<HomeIcon />}
              onClick={() => navigate('/')}
              sx={{
                px: 4,
                py: 1.5,
                borderRadius: '10px',
                bgcolor: 'secondary.main',
                fontWeight: 600,
                '&:hover': {
                  bgcolor: 'secondary.dark',
                }
              }}
            >
              Go to Homepage
            </Button>
            <Button
              variant="outlined"
              size="large"
              startIcon={<SearchIcon />}
              onClick={() => navigate('/rooms')}
              sx={{
                px: 4,
                py: 1.5,
                borderRadius: '10px',
                borderColor: 'divider',
                color: 'text.primary',
                fontWeight: 600,
                '&:hover': {
                  borderColor: 'secondary.main',
                  bgcolor: 'rgba(0, 70, 75, 0.04)',
                }
              }}
            >
              Browse Rooms
            </Button>
          </Box>

          {/* Additional Help Text */}
          <Typography
            variant="caption"
            color="text.secondary"
            sx={{ 
              display: 'block',
              mt: 4,
              fontSize: '0.875rem'
            }}
          >
            Need help? <Box component="span" sx={{ color: 'secondary.main', fontWeight: 600, cursor: 'pointer' }} onClick={() => navigate('/')}>Contact Support</Box>
          </Typography>
        </Box>
      </Container>
    </Box>
  );
};

export default NotFoundPage;
