import { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { 
  Box, 
  Container, 
  Grid,
  Typography,
  CircularProgress,
} from '@mui/material';
import HotelHeader from '../components/rooms/HotelHeader';
import RoomCard from '../components/rooms/RoomCard';
import { getRoomTypesByIdAndCapacity } from '../services/roomService';

const formatDate = (dateString) => {
  const date = new Date(dateString);
  const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  
  return `${days[date.getDay()]}, ${date.getDate()} ${months[date.getMonth()]}`;
};

const RoomsPage = () => {
  const location = useLocation();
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
        const data = await getRoomTypesByIdAndCapacity(hotelId, parseInt(guests));
        setRooms(data);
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
  }, [hotelId, guests]);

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
    <Box sx={{ bgcolor: '#f5f5f5', minHeight: '100vh' }}>
      <HotelHeader hotelId={hotelId} />

      {/* Main Content */}
      <Box sx={{ py: 3 }}>
        <Container maxWidth="lg">
          <Box sx={{ 
            mb: 3, 
            display: 'flex',
            backgroundColor: 'white',
            border: '1px solid #ddd',
            borderRadius: 1,
            p: 2,
            px: 10,
          }}>
            <Box sx={{ 
              display: 'flex',
              alignItems: 'center',
              gap: 5
            }}>
              <Box>
                <Typography variant="caption" sx={{ 
                  color: '#666',
                  display: 'block',
                  mb: 0.5,
                  fontWeight: 500
                }}>
                  STAY DATES
                </Typography>
                <Typography variant="body1">
                  {formatDate(checkIn)} → {formatDate(checkOut)}
                </Typography>
              </Box>

              <Box sx={{ 
                borderLeft: '1px solid #ddd', 
                pl: 3,
              }}>
                <Typography variant="caption" sx={{ 
                  color: '#666',
                  display: 'block',
                  mb: 0.5,
                  fontWeight: 500
                }}>
                  ROOMS
                </Typography>
                <Typography variant="body1">
                  N/A
                </Typography>
              </Box>

              <Box sx={{ 
                borderLeft: '1px solid #ddd', 
                pl: 3,
              }}>
                <Typography variant="caption" sx={{ 
                  color: '#666',
                  display: 'block',
                  mb: 0.5,
                  fontWeight: 500
                }}>
                  GUESTS
                </Typography>
                <Typography variant="body1">
                  {guests} {parseInt(guests) === 1 ? 'Guest' : 'Guests'}
                </Typography>
              </Box>
            </Box>
          </Box>

          <Grid container spacing={3} 
          sx={{ 
            maxWidth: 'lg', 
            backgroundColor: 'white', 
            borderRadius: 2,
            border: '1px solid #ddd',
            py: 10,
            px: 10, 
            mx: 10
            }}>

            
            {rooms.map((room) => (
              <Grid item xs={12} key={room.id}>
                <RoomCard room={room} />
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>
    </Box>
  );
};

export default RoomsPage;
