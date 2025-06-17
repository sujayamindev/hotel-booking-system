import { useState } from 'react';
import { useLocation } from 'react-router-dom';
import { 
  Box, 
  Container, 
  Grid,
  Typography,
} from '@mui/material';
import HotelHeader from '../components/rooms/HotelHeader';
import RoomCard from '../components/rooms/RoomCard';

const RoomsPage = () => {
  const location = useLocation();
  const searchParams = new URLSearchParams(location.search);
  const hotelId = searchParams.get('hotelId') || '';
  const destination = searchParams.get('destination') || '';
  const checkIn = searchParams.get('checkIn') || '';
  const checkOut = searchParams.get('checkOut') || '';
  const guests = searchParams.get('guests') || '1';

  const [rooms] = useState([{
    id: 1,
    name: 'Deluxe King Room',
    description: 'Spacious room with king-size bed and city view',
    price: 175,
    originalPrice: 210,
    bedType: 'King',
    maxOccupancy: '2 Adults',
    image: 'https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=800&h=500',
  }, {
    id: 2,
    name: 'Premium Ocean View',
    description: 'Luxurious room with stunning ocean views',
    price: 178,
    originalPrice: 210,
    bedType: 'Queen',
    maxOccupancy: '2 Adults',
    image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=800&h=500',
  }, {
    id: 3,
    name: 'Executive Suite',
    description: 'Elegant suite with separate living area',
    price: 399,
    originalPrice: 450,
    bedType: 'King',
    maxOccupancy: '3 Adults',
    image: 'https://images.unsplash.com/photo-1591088398332-8a7791972843?auto=format&fit=crop&w=800&h=500',
  }]);

  return (
    <Box sx={{ bgcolor: '#f5f5f5', minHeight: '100vh' }}>
      <HotelHeader destination={destination} />

      {/* Main Content */}
      <Box sx={{ py: 3 }}>
        <Container maxWidth="lg">
          <Box sx={{ mb: 3, display: 'flex', alignItems: 'center' }}>
            <Typography variant="body2" sx={{ 
              color: '#666',
              border: '1px solid #ddd',
              px: 2,
              py: 1,
              borderRadius: 1,
              bgcolor: 'white'
            }}>
              {checkIn} - {checkOut} · {guests} {parseInt(guests) === 1 ? 'guest' : 'guests'}
            </Typography>
          </Box>

          <Grid container spacing={3} 
          sx={{ 
            maxWidth: '70vw', 
            mx: 'auto', 
            backgroundColor: 'white', 
            borderRadius: 2,
            p: 4,
            px: 10, 
            }}>

            <Box sx={{ width: '100%', display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
              <Typography 
                sx={{ 
                  bgcolor: '#f5f5f5',
                  px: 1.5,
                  py: 0.5,
                  borderRadius: 1,
                  color: '#666',
                  fontWeight: 600,
                  fontSize: 16,
                  mb: -2
                }}
              >
                {rooms.length} Room {rooms.length === 1 ? 'Type' : 'Types'} Available 
              </Typography>
            </Box>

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
