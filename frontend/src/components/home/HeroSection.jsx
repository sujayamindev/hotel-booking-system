import { useState, useEffect } from 'react';
import { Box, Typography, Container, Paper, TextField, Button, IconButton, Autocomplete } from '@mui/material';
import { Search, Add, Remove, ArrowForward } from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { getHotels } from '../../services/roomService';
import hero1 from '../../assets/images/hero_01.webp';
import hero2 from '../../assets/images/hero_02.webp';
import hero3 from '../../assets/images/hero_03.webp';
import hero4 from '../../assets/images/hero_04.webp';
import hero5 from '../../assets/images/hero_05.webp';
import { LocalizationProvider } from '@mui/x-date-pickers';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import dayjs from 'dayjs';
import PersonIcon from '@mui/icons-material/Person';

const HeroSection = () => {
  const navigate = useNavigate();
  const [destination, setDestination] = useState(null);
  const [checkIn, setCheckIn] = useState(null);
  const [checkOut, setCheckOut] = useState(null);
  const [guests, setGuests] = useState(1);
  const [hotels, setHotels] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchHotels = async () => {
      try {
        setLoading(true);
        const data = await getHotels();
        setHotels(data);
      } catch (error) {
        console.error('Error fetching hotels:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchHotels();
  }, []);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const backgroundImages = [
    hero1,
    hero2,
    hero3,
    hero4,
    hero5
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) => 
        prevIndex === backgroundImages.length - 1 ? 0 : prevIndex + 1
      );
    }, 5000); // Change image every 5 seconds

    return () => clearInterval(interval);
  }, []);
  const handleSearch = () => {
    if (!destination || !checkIn || !checkOut) {
      return; // Add error handling here if needed
    }

    const searchParams = new URLSearchParams({
      destination: destination.city,
      hotelId: destination.hotelId.toString(),
      checkIn: dayjs(checkIn).format('YYYY-MM-DD'),
      checkOut: dayjs(checkOut).format('YYYY-MM-DD'),
      guests: guests.toString()
    });

    navigate(`/rooms?${searchParams.toString()}`);
  };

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
          backgroundImage: `url(${backgroundImages[currentImageIndex]})`,
          backgroundPosition: 'center',
          backgroundSize: 'cover',
          backgroundRepeat: 'no-repeat',
          opacity: 0.9,
          width: '100%',
          transition: 'background-image 0.5s ease-in-out',
        },
        '&::after': {
          content: '""',
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'linear-gradient(90deg,rgba(255, 251, 246, 0.6) 0%, rgba(255,255,255,0) 100%)',
          pointerEvents: 'none',
          zIndex: 1
        }
      }}
    >
      {/* Carousel Navigation */}
      <Box sx={{ 
        position: 'absolute', 
        bottom: 20, 
        left: '50%', 
        transform: 'translateX(-50%)',
        zIndex: 2,
        display: 'flex',
        gap: 1
      }}>
        {backgroundImages.map((_, index) => (
          <Box
            key={index}
            onClick={() => setCurrentImageIndex(index)}
            sx={{
              width: 8,
              height: 8,
              borderRadius: '50%',
              backgroundColor: currentImageIndex === index ? 'white' : 'rgba(255,255,255,0.5)',
              cursor: 'pointer',
            }}
          />
        ))}
      </Box>
      
      <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 2 }}>
        <Box sx={{ color: 'white', mb: 4, textAlign: 'left' }}>          
          <Typography
            variant="h1"
            sx={{
              fontSize: { xs: '2.5rem', md: '4rem' },
              fontWeight: 600,
              color: '#1b3a36',
              mb: 2,
              maxWidth: '600px',
              fontFamily: "'DM Sans', sans-serif",
              letterSpacing: '-0.02em'
            }}
          >
            Stay Your Way
          </Typography>
          <Typography
            variant="h6"
            sx={{
              color: '#1b3a36',
              maxWidth: '500px',
              lineHeight: 1.5,
              fontFamily: "'DM Sans', sans-serif",
              fontWeight: 400
            }}
          >
            More than just a room — it’s your gateway to comfort, adventure, and savings.
          </Typography>
        </Box>        
        
        <Paper
          elevation={0}
          sx={{
            p: 1,
            mt: 10,
            maxWidth: '100%',
            display: 'flex',
            flexDirection: { xs: 'column', md: 'row' },
            alignItems: 'center',
            gap: 0,
            bgcolor: 'white',
            borderRadius: 100,
            '& .MuiOutlinedInput-root': {
              borderRadius: 2,
              '& fieldset': {
                border: 'none',
              },
              '&:hover fieldset': {
                border: 'none',
              },
            },            
            '& .MuiInputBase-root': {
              height: '40px',
              fontFamily: "'DM Sans', sans-serif",
            },
            '& .MuiInputLabel-root': {
              fontFamily: "'DM Sans', sans-serif",
              transform: 'translate(14px, 8px) scale(1)',
              '&.MuiInputLabel-shrink': {
                transform: 'translate(14px, -9px) scale(0.75)'
              }
            }
          }}
        >          
        <Box sx={{ 
            flex: 1.2,
            display: 'flex',
            alignItems: 'center',
            borderRight: { xs: 'none', md: '1px solid #e0e0e0' },
            pr: { xs: 0, md: 2 },
            ml: 1
          }}>            
          <Search sx={{ ml: 1, mr: 1, color: '#666' }} />
            <Autocomplete
              fullWidth
              options={hotels}
              value={destination}
              onChange={(_, newValue) => setDestination(newValue)}
              getOptionLabel={(option) => option ? `${option.city}` : ''}
              loading={loading}
              renderInput={(params) => (
                <TextField
                  {...params}
                  placeholder="Select a city"
                  sx={{ 
                    '& .MuiOutlinedInput-root': {
                      backgroundColor: 'transparent',
                    }
                  }}
                />
              )}
              renderOption={(props, option) => (
                <Box component="li" {...props}>
                  <Box>
                    <Typography variant="subtitle1">{option.city}</Typography>
                  </Box>
                </Box>
              )}
            />
          </Box>          
          <LocalizationProvider dateAdapter={AdapterDayjs}>
            <Box sx={{
              flex: 1,
              display: 'flex',
              gap: 1,
              borderRight: { xs: 'none', md: '1px solid #e0e0e0' },
              px: { xs: 0, md: 2 }
            }}>              
            <Box sx={{ 
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                width: '100%'
              }}>                
              <DatePicker
                  label="Check-in"
                  value={checkIn}
                  onChange={(newValue) => setCheckIn(newValue)}
                  minDate={dayjs().startOf('day')}
                  slotProps={{
                    textField: {
                      placeholder: 'Check-in',
                      size: "small",
                      sx: {
                        width: '180px',
                        '& .MuiInputBase-root': {
                          backgroundColor: '#f8f8f8'
                        },
                        '& .MuiInputLabel-root': { 
                          color: '#666'
                        }
                      }
                    }
                  }}
                />
                <ArrowForward sx={{ mx: 1, color: '#666' }} />                
                <DatePicker
                  label="Check-out"
                  value={checkOut}
                  onChange={(newValue) => setCheckOut(newValue)}
                  minDate={checkIn ? dayjs(checkIn).add(1, 'day') : dayjs().add(1, 'day').startOf('day')}
                  slotProps={{
                    textField: {
                      placeholder: 'Check-out',
                      size: "small",
                      sx: {
                        width: '180px',
                        '& .MuiInputBase-root': {
                          backgroundColor: '#f8f8f8'
                        },
                        '& .MuiInputLabel-root': { 
                          color: '#666'
                        }
                      }
                    }
                  }}
                />
              </Box>
            </Box>
          </LocalizationProvider>          
          <Box sx={{ 
            flex: 0.8,
            display: 'flex',
            alignItems: 'center',
            borderRight: { xs: 'none', md: '1px solid #e0e0e0' },
            px: { xs: 0, md: 2 }
          }}>
            <Box sx={{ 
              display: 'flex',
              alignItems: 'center',
              width: '100%',
              backgroundColor: '#f8f8f8',
              borderRadius: 1,
              height: '40px',
              px: 2
            }}>
              <PersonIcon sx={{ mr: 1, color: 'text.secondary' }} />
              <Box sx={{ 
                flex: 1,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between'
              }}>
                <Box>Guests</Box>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                  <IconButton 
                    size="small"
                    onClick={() => setGuests(prev => Math.max(1, prev - 1))}
                  >
                    <Remove fontSize="small" />
                  </IconButton>
                  <Typography>{guests}</Typography>
                  <IconButton
                    size="small"
                    onClick={() => setGuests(prev => prev + 1)}
                  >
                    <Add fontSize="small" />
                  </IconButton>
                </Box>
              </Box>
            </Box>
          </Box>          
          <Button
            variant="contained"
            onClick={handleSearch}
            sx={{
              height: '48px',
              bgcolor: '#1b3a36',
              color: 'white',
              px: 4,
              borderRadius: 100,
              textTransform: 'none',
              fontFamily: "'DM Sans', sans-serif",
              fontWeight: 500,
              fontSize: '1rem',
              ml: 1,
              mr: 1,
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
