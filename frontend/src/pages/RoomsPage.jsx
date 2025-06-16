import { useState } from 'react';
import { Box, Container, Typography, Grid, Card, CardContent, CardMedia, Button, Chip, Rating } from '@mui/material';
import { useLocation } from 'react-router-dom';

const RoomsPage = () => {
  const location = useLocation();
  const searchParams = new URLSearchParams(location.search);
  
  // Get search parameters from URL
  const destination = searchParams.get('destination');
  const checkIn = searchParams.get('checkIn');
  const checkOut = searchParams.get('checkOut');
  const guests = searchParams.get('guests');

  // Dummy data for rooms (replace with API call later)
  const [rooms] = useState([
    {
      id: 1,
      name: 'Deluxe King Room',
      description: 'Spacious room with king-size bed and city view',
      price: 199,
      currency: 'USD',
      rating: 4.5,
      reviews: 128,
      image: 'https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=800&h=500',
      amenities: ['Free WiFi', 'Air Conditioning', 'Mini Bar', 'Room Service']
    },
    {
      id: 2,
      name: 'Premium Ocean View',
      description: 'Luxurious room with stunning ocean views',
      price: 299,
      currency: 'USD',
      rating: 4.8,
      reviews: 96,
      image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=800&h=500',
      amenities: ['Ocean View', 'Free WiFi', 'Balcony', 'Mini Bar']
    },
    {
      id: 3,
      name: 'Executive Suite',
      description: 'Elegant suite with separate living area',
      price: 399,
      currency: 'USD',
      rating: 4.9,
      reviews: 64,
      image: 'https://images.unsplash.com/photo-1591088398332-8a7791972843?auto=format&fit=crop&w=800&h=500',
      amenities: ['Living Room', 'Mini Kitchen', 'City View', 'Premium WiFi']
    }
  ]);

  return (
    <Box sx={{ py: 6, mt: '60px' }}>
      <Container maxWidth="lg">
        <Box sx={{ mb: 4 }}>
          <Typography variant="h4" component="h1" sx={{ 
            fontWeight: 600,
            color: '#1b3a36',
            mb: 1,
            fontFamily: "'DM Sans', sans-serif"
          }}>
            Available Rooms in {destination}
          </Typography>
          <Typography color="text.secondary" sx={{ mb: 2, fontFamily: "'DM Sans', sans-serif" }}>
            {checkIn} - {checkOut} · {guests} {parseInt(guests) === 1 ? 'guest' : 'guests'}
          </Typography>
        </Box>

        <Grid container spacing={3}>
          {rooms.map((room) => (
            <Grid item xs={12} md={4} key={room.id}>
              <Card 
                elevation={0}
                sx={{ 
                  borderRadius: 2,
                  border: '1px solid #e0e0e0',
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  transition: 'transform 0.2s ease-in-out',
                  '&:hover': {
                    transform: 'translateY(-4px)'
                  }
                }}
              >
                <CardMedia
                  component="img"
                  height="200"
                  image={room.image}
                  alt={room.name}
                  sx={{ objectFit: 'cover' }}
                />
                <CardContent sx={{ flexGrow: 1, p: 3 }}>
                  <Typography variant="h6" sx={{ 
                    fontWeight: 600,
                    mb: 1,
                    fontFamily: "'DM Sans', sans-serif"
                  }}>
                    {room.name}
                  </Typography>
                  <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                    <Rating value={room.rating} precision={0.5} readOnly size="small" />
                    <Typography variant="body2" color="text.secondary" sx={{ ml: 1 }}>
                      ({room.reviews} reviews)
                    </Typography>
                  </Box>
                  <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                    {room.description}
                  </Typography>
                  <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mb: 3 }}>
                    {room.amenities.map((amenity) => (
                      <Chip
                        key={amenity}
                        label={amenity}
                        size="small"
                        sx={{ 
                          bgcolor: '#f5f5f5',
                          fontFamily: "'DM Sans', sans-serif"
                        }}
                      />
                    ))}
                  </Box>
                  <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <Box>
                      <Typography variant="h6" component="span" sx={{ fontWeight: 600 }}>
                        ${room.price}
                      </Typography>
                      <Typography color="text.secondary" component="span"> /night</Typography>
                    </Box>
                    <Button
                      variant="contained"
                      sx={{
                        bgcolor: '#1b3a36',
                        color: 'white',
                        '&:hover': {
                          bgcolor: '#152b28'
                        },
                        textTransform: 'none',
                        fontFamily: "'DM Sans', sans-serif"
                      }}
                    >
                      Book Now
                    </Button>
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
};

export default RoomsPage;
