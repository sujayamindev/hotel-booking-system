import { useState, useEffect } from 'react';
import { Box, Typography, Container, Paper, TextField, Button, IconButton, Autocomplete } from '@mui/material';
import { Search, Add, Remove, ArrowForward } from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { getHotels } from '../../services/roomService';
import { ThemeProvider } from '@mui/material/styles';
import theme from '../../theme/theme';
import { LocalizationProvider } from '@mui/x-date-pickers';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import dayjs from 'dayjs';
import PersonOutlinedIcon from '@mui/icons-material/PersonOutlined';
import ExploreOutlinedIcon from '@mui/icons-material/ExploreOutlined';


// Hero slideshow images (Image_1..N), bundled by Vite so they also work in production builds
const backgroundImages = Object.entries(
  import.meta.glob('../../assets/images/Image_*.webp', { eager: true, import: 'default' })
)
  .sort(([a], [b]) => Number(a.match(/Image_(\d+)/)[1]) - Number(b.match(/Image_(\d+)/)[1]))
  .map(([, url]) => url);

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
    <ThemeProvider theme={theme}>      
      <Box      
        sx={{
        position: 'relative',        
        minHeight: '90vh',
        display: 'flex',
        alignItems: 'center',
        bgcolor: theme.palette.background.default,
        mt: '0px',
        width: '100vw',
        left: '50%',
        right: '50%',
        marginLeft: '-50vw',
        marginRight: '-50vw',
        overflow: 'hidden',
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
          transition: 'all 1s ease-in-out',
          animation: 'fadeIn 1s ease-in-out',
          mx: { xs: 1.5, md: 10 },
          height: '80vh',
          borderBottomLeftRadius: { xs: '32px', md: '80px' },
          borderBottomRightRadius: { xs: '32px', md: '80px' },
          '@keyframes fadeIn': {
            '0%': {
              opacity: 0,
              transform: 'scale(1.1)',
            },
            '100%': {
              opacity: 0.9,
              transform: 'scale(1)',
            },
          },
        },
        '&::after': {
          content: '""',
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          pointerEvents: 'none',
          height: '80vh',
          zIndex: 1,
          // Dark scrim behind the headline so white text stays readable on bright slides
          mx: { xs: 1.5, md: 10 },
          borderBottomLeftRadius: { xs: '32px', md: '80px' },
          borderBottomRightRadius: { xs: '32px', md: '80px' },
          background: {
            xs: 'linear-gradient(180deg, rgba(0,0,0,0.25) 0%, rgba(0,0,0,0.45) 45%, rgba(0,0,0,0.2) 100%)',
            md: 'linear-gradient(90deg, rgba(0,0,0,0.6) 0%, rgba(0,0,0,0.35) 40%, rgba(0,0,0,0) 75%)',
          },
        }
      }}
    >      
      <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 2 }}>
        <Box sx={{ color: 'white', mb: 4, textAlign: 'left', px: { xs: 2, md: 8 }, textShadow: '0 2px 16px rgba(0,0,0,0.35)' }}>          
          <Typography
            variant="h1"
            sx={{
              fontSize: { xs: '2.5rem', md: '4rem' },
              mt: { xs: 20, md: 28 },
              mb: 2,
              maxWidth: '600px',
              color: 'text.light'
            }}
          >
            Stay Your Way
          </Typography>
          <Typography
            variant="h6"
            sx={{
              maxWidth: '500px',
              color: 'text.light',
              mb: { xs: 14, md: 30 },
            }}
          >
            More than just a room — it’s your gateway to comfort, adventure, and savings.
          </Typography>
        </Box>        
        
        <Paper
          id="search-bar"
          elevation={0}
          sx={{
            px: 2,
            py: { xs: 2, lg: 1 },
            maxWidth: { xs: '100%', md: 600, lg: '100%' },
            mx: 'auto',
            height: { xs: 'auto', lg: '80px' },
            display: 'flex',
            flexDirection: { xs: 'column', lg: 'row' },
            alignItems: { xs: 'stretch', lg: 'center' },
            gap: { xs: 1.5, lg: 0 },
            bgcolor: 'white',
            borderRadius: { xs: '24px', lg: 100 },
            background: theme.palette.background.default,
            border: '1px solid #e0e0e0',
            boxShadow: 'none',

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
            pr: { xs: 0, lg: 2 },
            borderRight: { xs: 'none', lg: '1px solid #e0e0e0' },
          }}>            
          <ExploreOutlinedIcon sx={{ ml: 1, mr: 1, color: theme.palette.text.dark }} />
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
                  label="Select a city"
                  sx={{
                    '& .MuiInputLabel-root': {
                      color: theme.palette.text.dark  
                    },
                    '& .MuiInputLabel-root.Mui-focused': {
                      color: theme.palette.text.dark
                    },
                    '& .MuiSvgIcon-root': {
                      color: theme.palette.text.dark
                    },
                    '& .MuiOutlinedInput-root': {
                      color: theme.palette.text.dark
                    }
                  }}
                />
              )}
              slotProps={{
                popper: {
                  sx: {
                    "& .MuiPaper-root": {
                      background: '#ffffff',
                      border: '1px solid #e0e0e0',
                      boxShadow: '0 4px 20px rgba(0, 0, 0, 0.1)',
                    }
                  }
                }
              }}
              renderOption={(props, option) => (
                <Box 
                  component="li" 
                  {...props}
                  sx={{
                    color: theme.palette.text.dark,
                    '&:hover': {
                      backgroundColor: 'rgba(0, 0, 0, 0.04) !important'
                    }
                  }}
                >
                  <Box>
                    <Typography variant="subtitle1" sx={{ color: theme.palette.text.dark }}>{option.city}</Typography>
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
              px: { xs: 0, lg: 2 },
              borderRight: { xs: 'none', lg: '1px solid #e0e0e0' },
            }}>              
            <Box sx={{ 
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                width: '100%',
              }}>                

              <DatePicker
                  label="Check-in"
                  value={checkIn}
                  onChange={(newValue) => setCheckIn(newValue)}
                  minDate={dayjs().startOf('day')}
                  slotProps={{
                    textField: {
                      size: "small",
                      sx: {
                        width: { xs: '100%', lg: '180px' },
                        '& .MuiInputLabel-root': { color: theme.palette.text.dark },
                        '& .MuiInputBase-input': { color: theme.palette.text.dark },
                        '& .MuiSvgIcon-root': { color: theme.palette.text.dark }
                      }
                    },
                    popper: {
                      sx: {
                        "& .MuiPaper-root": {
                          background: theme.palette.background.default,
                          backdropFilter: 'blur(6px)',
                          border: '1px solid rgba(255, 255, 255, 0.3)',
                          color: theme.palette.text.dark,
                        },
                        "& .MuiPickersDay-root": {
                          color: theme.palette.text.dark,
                          '&.Mui-selected': {
                            backgroundColor: `${theme.palette.primary.main} !important`,
                            color: '#ffffff',
                          }
                        },
                        "& .MuiPickersDay-today" : {
                          borderColor: theme.palette.primary.main
                        },
                        "& .MuiSvgIcon-root": {
                          color: theme.palette.text.dark
                        }
                      }
                    }
                  }}
                />
                <ArrowForward sx={{ mx: 1, color: theme.palette.text.dark }} />
                <DatePicker
                  label="Check-out"
                  value={checkOut}
                  onChange={(newValue) => setCheckOut(newValue)}
                  minDate={checkIn ? dayjs(checkIn).add(1, 'day') : dayjs().add(1, 'day').startOf('day')}
                  slotProps={{
                    textField: {
                      size: "small",
                      sx: {
                        width: { xs: '100%', lg: '180px' },
                        '& .MuiInputLabel-root': { color: theme.palette.text.dark },
                        '& .MuiInputBase-input': { color: theme.palette.text.dark },
                        '& .MuiSvgIcon-root': { color: theme.palette.text.dark }
                      }
                    },
                    popper: {
                      sx: {
                        "& .MuiPaper-root": {
                          background: theme.palette.background.default,
                          backdropFilter: 'blur(6px)',
                          border: '1px solid rgba(255, 255, 255, 0.3)',
                          color: theme.palette.text.dark,
                        },
                         "& .MuiPickersDay-root": {
                          color: theme.palette.text.dark,
                           '&.Mui-selected': {
                            backgroundColor: `${theme.palette.primary.main} !important`,
                            color: '#ffffff',
                          }
                        },
                        "& .MuiPickersDay-today" : {
                          borderColor: theme.palette.primary.main
                        },
                        "& .MuiSvgIcon-root": {
                          color: theme.palette.text.dark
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
            px: { xs: 0, lg: 1 },
            borderRight: { xs: 'none', lg: '1px solid #e0e0e0' },
          }}>
            <Box sx={{ 
              display: 'flex',
              alignItems: 'center',
              width: '100%',
              borderRadius: 1,
              height: '40px',
              px: 2
            }}>
              <PersonOutlinedIcon  sx={{ mr: 1, color: theme.palette.text.dark }} />
              <Box sx={{ 
                flex: 1,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                color: theme.palette.text.dark,
                gap: 2
              }}>
                <Box>Guests</Box>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                  <IconButton 
                    size="small"
                    onClick={() => setGuests(prev => Math.max(1, prev - 1))}
                      sx={{ color: theme.palette.text.dark }}
                  >
                    <Remove fontSize="small" />
                  </IconButton>
                  <Typography sx={{ color: theme.palette.text.dark }}>{guests}</Typography>
                  <IconButton
                    size="small"
                    onClick={() => setGuests(prev => prev + 1)}
                    sx={{ color: theme.palette.text.dark }}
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
            startIcon={<Search />}
            sx={{
              px: 3,
              py: 1.4,
              ml: { xs: 0, lg: 3 },
              whiteSpace: 'nowrap',
              mr: 0.3,
              boxShadow: '0 0 20px rgba(255, 255, 255, 0.1)',
              borderRadius: 99,
              background: theme.palette.primary.main,
              color: theme.palette.text.light,
              position: 'relative',
              overflow: 'hidden',
              fontWeight: 600,
              fontSize: '1.0rem',
              transition: 'all 0.3s ease-in-out, transform 0.2s ease-in-out',
              '&:hover': {
                background: theme.palette.background.default,
                color: theme.palette.primary.main,
                boxShadow: 'none',
                border: `${theme.palette.primary.main} 2px solid`,
              },
              '& .MuiButton-startIcon': {
                marginRight: '8px',
              }
            }}
          >
            Search Now
          </Button>
        </Paper>
      </Container>
    </Box>
    </ThemeProvider>
  );
};

export default HeroSection;