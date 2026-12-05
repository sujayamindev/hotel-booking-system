import { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { 
  Box, 
  Container, 
  Grid,
  Typography,
  CircularProgress,
  Button
} from '@mui/material';
import HotelHeader from '../components/rooms/HotelHeader';
import RoomCard from '../components/rooms/RoomCard';
import { getRoomAvailability } from '../services/roomService';

const formatDate = (dateString) => {
  const date = new Date(dateString);
  const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  
  return `${days[date.getDay()]}, ${date.getDate()} ${months[date.getMonth()]}`;
};

const RoomsPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const searchParams = new URLSearchParams(location.search);
  const hotelId = searchParams.get('hotelId') || '';
  const destination = searchParams.get('destination') || '';
  const checkIn = searchParams.get('checkIn') || '';
  const checkOut = searchParams.get('checkOut') || '';
  const guests = searchParams.get('guests') || '1';

  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchRoomTypes = async () => {
      try {
        setLoading(true);
        const roomsWithAvailability = await getRoomAvailability(hotelId, guests, checkIn, checkOut);
        setRooms(roomsWithAvailability);
        setError(null);
      } catch (err) {
        setError('Failed to load room types. Please try again later.');
        console.error('Error loading room types:', err);
      } finally {
        setLoading(false);
      }
    };

    if (hotelId) {
      fetchRoomTypes();
    }
  }, [hotelId, guests, checkIn, checkOut]);

  useEffect(() => {
    // Store search params in sessionStorage for booking page
    window.sessionStorage.setItem('destination', JSON.stringify(destination));
    window.sessionStorage.setItem('hotelId', hotelId);
    window.sessionStorage.setItem('checkIn', checkIn);
    window.sessionStorage.setItem('checkOut', checkOut);
    window.sessionStorage.setItem('guests', guests);
  }, [destination, hotelId, checkIn, checkOut, guests]);

  // Calculate number of nights between checkIn and checkOut
  const getNights = (start, end) => {
    if (!start || !end) return 1;
    const startDate = new Date(start);
    const endDate = new Date(end);
    const diffTime = endDate - startDate;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays > 0 ? diffDays : 1;
  };
  const nights = getNights(checkIn, checkOut);

  if (loading) {
    return (
      <Box sx={{ 
        display: 'flex', 
        justifyContent: 'center', 
        alignItems: 'center', 
        minHeight: '100vh' 
      }}>
        <CircularProgress />
      </Box>
    );
  }

  if (error) {
    return (
      <Box sx={{ 
        display: 'flex', 
        justifyContent: 'center', 
        alignItems: 'center', 
        minHeight: '100vh',
        color: 'error.main'
      }}>
        <Typography variant="h6">{error}</Typography>
      </Box>
    );
  }

  return (
    <Box sx={{ bgcolor: 'background.default', minHeight: '100vh' }}>
      <HotelHeader hotelId={hotelId} />

      {/* Main Content */}
      <Box sx={{ py: 3 }}>
        <Container maxWidth="lg">
          <Box sx={{ 
            mb: 3, 
            display: 'flex',
            backgroundColor: 'white',
            border: '1px solid',
            borderColor: 'border.main',
            borderRadius: 5,
            p: 2,
            px: { xs: 2.5, md: 5 },
            mx: { xs: 0, md: 10 },
            boxShadow: '0 0px 2px rgba(0, 0, 0, 0.1)',
          }}>
            <Box sx={{ 
              display: 'flex',
              alignItems: 'center',
              flexWrap: 'wrap',
              width: '100%',
              gap: { xs: 2, md: 5 }
            }}>
              <Box>
                <Typography variant="caption" 
                sx={{ 
                  color: '#666',
                  display: 'block',
                  mb: 0.5,
                  fontWeight: 500,
                  minWidth: { md: 150 }
                }}>
                  CITY
                </Typography>
                <Typography variant="body1">
                  {destination}
                </Typography>
              </Box>

              <Box sx={{ 
                borderLeft: { xs: 'none', sm: '1px solid #ddd' }, 
                pl: { xs: 0, sm: 3 },
              }}>
                <Typography variant="caption" sx={{ 
                  color: '#666',
                  display: 'block',
                  mb: 0.5,
                  fontWeight: 500,
                  minWidth: { md: 250 },
                }}>
                  STAY DATES
                </Typography>
                <Typography variant="body1">
                  {formatDate(checkIn)} → {formatDate(checkOut)}
                </Typography>
              </Box>

              <Box sx={{ 
                borderLeft: { xs: 'none', sm: '1px solid #ddd' }, 
                pl: { xs: 0, sm: 3 },
              }}>
                <Typography variant="caption" sx={{ 
                  color: '#666',
                  display: 'block',
                  mb: 0.5,
                  fontWeight: 500,
                  minWidth: { md: 150 },
                }}>
                  GUESTS
                </Typography>
                <Typography variant="body1">
                  {guests} {parseInt(guests) === 1 ? 'Guest' : 'Guests'}
                </Typography>
              </Box>

              <Box sx={{ ml: { xs: 0, md: 'auto' }, width: { xs: '100%', sm: 'auto' } }}>
                
              <Button
                variant="outlined"
                sx={{
                  bgcolor: 'rgba(0, 0, 0, 0)',
                  border: '2px solid',
                  borderColor: 'primary.main',
                  color: 'primary.main',
                  mt: 0,
                  py: 0.5,
                  px: 3,
                  whiteSpace: 'nowrap',
                  width: { xs: '100%', sm: 'auto' },
                  fontSize: '1rem',
                  '&:hover': {
                    bgcolor: 'rgb(229, 229, 229)',
                    boxShadow: 'none',
                  },
                  textTransform: 'none',
                  fontWeight: 600,
                  borderRadius: 10,
                  boxShadow: 'none',
                  minWidth: 120,
                }}
                onClick={() => navigate(-1)}
              >
                Go Back
              </Button>
              </Box>              
            </Box>
          </Box>

          <Grid container spacing={3} 
          sx={{ 
            borderRadius: 2,
            backgroundColor: 'transparent',
            mx: { xs: 0, md: 10 },
            // MUI 7 Grid ignores item xs={12}; make each room card take the full row
            '& > .MuiGrid-root': { width: '100%' },
            }}>
            {rooms.map((room) => (
              <Grid size={{ xs: 12 }} key={room.id || room.roomTypeId}>
                <RoomCard room={room} availableRooms={room.availableRooms} nights={nights} />
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>
    </Box>
  );
};

export default RoomsPage;
