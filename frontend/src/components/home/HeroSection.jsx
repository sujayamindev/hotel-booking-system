import { useState } from 'react';
import { Box, Typography, Container, Paper, TextField, Button } from '@mui/material';
import { LocalizationProvider } from '@mui/x-date-pickers';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import PersonIcon from '@mui/icons-material/Person';

const HeroSection = () => {
  const [destination, setDestination] = useState('');
  const [checkIn, setCheckIn] = useState(null);
  const [checkOut, setCheckOut] = useState(null);
  const [guests, setGuests] = useState(1);

  return (      
    <Box      
      sx={{
        position: 'relative',        
        minHeight: 'calc(90vh - 60px)', // Account for header height
        display: 'flex',
        alignItems: 'center',
        bgcolor: '#f5f5f5',
        mt: '60px',
        width: '100vw',
        left: '50%',
        right: '50%',
        marginLeft: '-50vw',
        marginRight: '-50vw',
        '&::before': {
          content: '""',
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundImage: `url('https://images.sonder.com/image/upload/q_auto:best,f_auto,w_992,ar_16:9,c_fill//v1704838486/sondercom/homepage/hero_carousel/01_Sonder_The_Winfield___Los_Angeles.jpg')`,
          backgroundPosition: 'center',
          backgroundSize: 'cover',
          backgroundRepeat: 'no-repeat',
          opacity: 0.9,
          width: '100%',
        }
      }}
    >
      <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 1 }}>
        <Box sx={{ color: 'white', mb: 4, textAlign: 'left' }}>
          <Typography
            variant="h1"
            sx={{
              fontSize: { xs: '2.5rem', md: '4rem' },
              fontWeight: 600,
              color: '#1b3a36',
              mb: 2,
              maxWidth: '600px'
            }}
          >
            A better way to stay
          </Typography>
          <Typography
            variant="h5"
            sx={{
              color: '#1b3a36',
              maxWidth: '500px',
              lineHeight: 1.5
            }}
          >
            Inspiring, award-winning design meets modern, mobile-first service.
            Welcome to the future of hospitality.
          </Typography>
        </Box>

        <Paper
          elevation={3}
          sx={{
            p: 3,
            maxWidth: '100%',
            display: 'flex',
            flexDirection: { xs: 'column', md: 'row' },
            gap: 2,
            bgcolor: 'white',
            borderRadius: 2
          }}
        >
          <Box sx={{ flex: 1 }}>
            <TextField
              fullWidth
              placeholder="Select a city"
              value={destination}
              onChange={(e) => setDestination(e.target.value)}
              InputProps={{
                startAdornment: <LocationOnIcon sx={{ mr: 1, color: 'text.secondary' }} />,
              }}
            />
          </Box>

          <LocalizationProvider dateAdapter={AdapterDayjs}>
            <Box sx={{ flex: 1, display: 'flex', gap: 2 }}>
              <DatePicker
                label="Check-in"
                value={checkIn}
                onChange={(newValue) => setCheckIn(newValue)}
                sx={{ flex: 1 }}
              />
              <DatePicker
                label="Check-out"
                value={checkOut}
                onChange={(newValue) => setCheckOut(newValue)}
                sx={{ flex: 1 }}
              />
            </Box>
          </LocalizationProvider>

          <Box sx={{ flex: 0.5, display: 'flex', gap: 2 }}>
            <TextField
              fullWidth
              type="number"
              label="Guests"
              value={guests}
              onChange={(e) => setGuests(e.target.value)}
              InputProps={{
                startAdornment: <PersonIcon sx={{ mr: 1, color: 'text.secondary' }} />,
                inputProps: { min: 1 }
              }}
            />
          </Box>

          <Button
            variant="contained"
            sx={{
              bgcolor: '#1b3a36',
              color: 'white',
              px: 4,
              '&:hover': {
                bgcolor: '#152b28'
              }
            }}
          >
            Search
          </Button>
        </Paper>
      </Container>
    </Box>
  );
};

export default HeroSection;
