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
    totalPrice: 1226,
    rateType: 'Member Rate Prepay Non-refundable Non-changeable',
    details: '6+ Nights, prepay in full, non-refundable if cancelled more than 1 day after booking'
  }, {
    id: 2,
    name: 'Premium Ocean View',
    description: 'Luxurious room with stunning ocean views',
    price: 178,
    originalPrice: 210,
    bedType: 'Queen',
    maxOccupancy: '2 Adults',
    image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=800&h=500',
    totalPrice: 1251,
    rateType: 'Prepay Non-refundable Non-changeable',
    details: '6+ Nights, prepay in full, non-refundable if cancelled more than 1 day after booking'
  }, {
    id: 3,
    name: 'Executive Suite',
    description: 'Elegant suite with separate living area',
    price: 399,
    originalPrice: 450,
    bedType: 'King',
    maxOccupancy: '3 Adults',
    image: 'https://images.unsplash.com/photo-1591088398332-8a7791972843?auto=format&fit=crop&w=800&h=500',
    totalPrice: 2793,
    rateType: 'Prepay Non-refundable Non-changeable',
    details: '6+ Nights, prepay in full, non-refundable if cancelled more than 1 day after booking'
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

          <Grid container spacing={3} sx={{ maxWidth: '800px', mx: 'auto' }}>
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
