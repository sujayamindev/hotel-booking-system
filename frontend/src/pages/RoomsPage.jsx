import { useState } from 'react';
import { useLocation } from 'react-router-dom';
import { 
  Box, 
  Container, 
  Grid, 
  Card, 
  CardContent, 
  CardMedia, 
  Typography, 
  Button, 
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
} from '@mui/material';
import WifiIcon from '@mui/icons-material/Wifi';
import AcUnitIcon from '@mui/icons-material/AcUnit';
import LocalBarIcon from '@mui/icons-material/LocalBar';
import RoomServiceIcon from '@mui/icons-material/RoomService';
import KitchenIcon from '@mui/icons-material/Kitchen';
import BalconyIcon from '@mui/icons-material/Balcony';
import WeekendIcon from '@mui/icons-material/Weekend';
import LocationCityIcon from '@mui/icons-material/LocationCity';
import HotelHeader from '../components/rooms/HotelHeader';

const RoomsPage = () => {
  const location = useLocation();
  const searchParams = new URLSearchParams(location.search);
  
  const destination = searchParams.get('destination') || '';
  const checkIn = searchParams.get('checkIn') || '';
  const checkOut = searchParams.get('checkOut') || '';
  const guests = searchParams.get('guests') || '1';

  const getAmenityIcon = (amenity) => {
    switch (amenity.toLowerCase()) {
      case 'free wifi':
      case 'premium wifi':
        return <WifiIcon />;
      case 'air conditioning':
        return <AcUnitIcon />;
      case 'mini bar':
        return <LocalBarIcon />;
      case 'room service':
        return <RoomServiceIcon />;
      case 'mini kitchen':
        return <KitchenIcon />;
      case 'balcony':
        return <BalconyIcon />;
      case 'living room':
        return <WeekendIcon />;
      case 'city view':
      case 'ocean view':
        return <LocationCityIcon />;
      default:
        return <RoomServiceIcon />;
    }
  };

  const [rooms] = useState([{
    id: 1,
    name: 'Deluxe King Room',
    description: 'Spacious room with king-size bed and city view',
    price: 199,
    currency: 'USD',
    rating: 4.5,
    reviews: 128,
    image: 'https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=800&h=500',
    amenities: ['Free WiFi', 'Air Conditioning', 'Mini Bar', 'Room Service'],
    size: '42 m²',
    bedType: 'King',
    maxOccupancy: '2 Adults',
    features: ['City View', 'Non-smoking', 'Soundproof']
  }, {
    id: 2,
    name: 'Premium Ocean View',
    description: 'Luxurious room with stunning ocean views',
    price: 299,
    currency: 'USD',
    rating: 4.8,
    reviews: 96,
    image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=800&h=500',
    amenities: ['Ocean View', 'Free WiFi', 'Balcony', 'Mini Bar'],
    size: '48 m²',
    bedType: 'King',
    maxOccupancy: '2 Adults',
    features: ['Ocean View', 'Private Balcony', 'Luxury Bath']
  }, {
    id: 3,
    name: 'Executive Suite',
    description: 'Elegant suite with separate living area',
    price: 399,
    currency: 'USD',
    rating: 4.9,
    reviews: 64,
    image: 'https://images.unsplash.com/photo-1591088398332-8a7791972843?auto=format&fit=crop&w=800&h=500',
    amenities: ['Living Room', 'Mini Kitchen', 'City View', 'Premium WiFi'],
    size: '65 m²',
    bedType: 'King',
    maxOccupancy: '3 Adults',
    features: ['Separate Living Area', 'Executive Lounge Access', 'City View']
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

          <Grid container spacing={2}>
            {rooms.map((room) => (
              <Grid item xs={12} key={room.id}>
                <Card 
                  elevation={0}
                  sx={{ 
                    display: 'flex',
                    flexDirection: { xs: 'column', md: 'row' },
                    bgcolor: 'white',
                    border: '1px solid #e0e0e0',
                  }}
                >
                  <CardMedia
                    component="img"
                    sx={{ 
                      width: { xs: '100%', md: '250px' },
                      height: { xs: '200px', md: '100%' },
                      objectFit: 'cover'
                    }}
                    image={room.image}
                    alt={room.name}
                  />
                  <Box sx={{ 
                    flex: 1, 
                    display: 'flex', 
                    flexDirection: 'column',
                  }}>
                    <CardContent sx={{ flex: '1 0 auto', p: 3 }}>
                      <Grid container spacing={2}>
                        <Grid item xs={12} md={8}>
                          <Typography variant="subtitle1" sx={{ 
                            fontWeight: 600,
                            mb: 1,
                            color: '#1a1a1a'
                          }}>
                            {room.name}
                          </Typography>
                          <Typography variant="body2" sx={{ 
                            mb: 2,
                            color: '#666'
                          }}>
                            {room.size} · {room.maxOccupancy}
                          </Typography>
                          <List dense sx={{ 
                            display: 'grid', 
                            gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' },
                            gap: 1,
                            mb: 2
                          }}>
                            {room.amenities.map((amenity) => (
                              <ListItem key={amenity} sx={{ px: 0 }}>
                                <ListItemIcon sx={{ minWidth: 36, color: '#666' }}>
                                  {getAmenityIcon(amenity)}
                                </ListItemIcon>
                                <ListItemText 
                                  primary={amenity}
                                  primaryTypographyProps={{ 
                                    variant: 'body2',
                                    color: '#666'
                                  }}
                                />
                              </ListItem>
                            ))}
                          </List>
                        </Grid>
                        <Grid item xs={12} md={4}>
                          <Box sx={{ 
                            height: '100%',
                            display: 'flex',
                            flexDirection: 'column',
                            justifyContent: 'center',
                            alignItems: 'flex-end',
                            pr: 2
                          }}>
                            <Typography variant="h6" sx={{ 
                              fontWeight: 600,
                              color: '#1a1a1a',
                              mb: 0.5
                            }}>
                              ${room.price}
                            </Typography>
                            <Typography variant="body2" sx={{ 
                              color: '#666',
                              mb: 2
                            }}>
                              per night
                            </Typography>
                            <Button
                              variant="contained"
                              sx={{
                                bgcolor: '#1c4f82',
                                color: 'white',
                                px: 4,
                                py: 1,
                                '&:hover': {
                                  bgcolor: '#153960'
                                },
                                textTransform: 'none',
                                fontWeight: 500,
                                fontSize: '0.95rem'
                              }}
                            >
                              Select
                            </Button>
                          </Box>
                        </Grid>
                      </Grid>
                    </CardContent>
                  </Box>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>
    </Box>
  );
};

export default RoomsPage;
