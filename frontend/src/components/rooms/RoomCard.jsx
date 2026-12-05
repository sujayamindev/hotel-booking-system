import {
  Box,
  Card,
  CardContent,
  CardMedia,
  Typography,
  Button,
  Chip,
  Link
} from '@mui/material';
import BedIcon from '@mui/icons-material/Bed';
import SquareFootIcon from '@mui/icons-material/SquareFoot';
import AcUnitIcon from '@mui/icons-material/AcUnit';
import WifiIcon from '@mui/icons-material/Wifi';
import TvIcon from '@mui/icons-material/Tv';
import LocalBarIcon from '@mui/icons-material/LocalBar';
import BalconyIcon from '@mui/icons-material/Balcony';
import KitchenIcon from '@mui/icons-material/Kitchen';
import HotTubIcon from '@mui/icons-material/HotTub';
import LockIcon from '@mui/icons-material/Lock';
import PeopleAltIcon from '@mui/icons-material/PeopleAlt';
import { useTheme } from '@mui/material/styles';
import { useNavigate } from 'react-router-dom';

const RoomCard = ({ room, availableRooms, nights = 1 }) => {
  const theme = useTheme();
  const navigate = useNavigate();

  // Common styles for amenities
  const amenityStyles = {
    icon: {
      fontSize: '1.2rem',  // You can adjust this value to change icon size
      color: 'text.secondary'
    },
    text: {
      fontSize: '0.8rem',  // You can adjust this value to change text size
      color: 'text.secondary'
    },
    wrapper: {
      display: 'flex',
      alignItems: 'center',
      gap: 0.5
    }
  };

  return (
    <Card 
      elevation={0}
      sx={{ 
        display: 'flex',
        flexDirection: { xs: 'column', sm: 'row' },
        bgcolor: 'white',
        border: '1px solid',
        borderColor: 'border.main',
        borderRadius: 5,
        overflow: 'hidden',
        position: 'relative',
        width: '100%',
        margin: '0 auto',
        boxShadow: '0 0px 2px rgba(0, 0, 0, 0.1)',
      }}
    >
      <Box sx={{ position: 'relative'}}>
        <CardMedia
          component="img"
          sx={{ 
            width: { xs: '100%', sm: '300px' },
            height: { xs: '200px', sm: '300px' },
            objectFit: 'cover',
            borderRadius: 0
          }}
          image={`${room.imageUrl}?quality=80&auto=format&w=300&h=300&fit=crop`}
          alt={room.name}
        />
      </Box>

      <CardContent sx={{ p: 3, flex: 1, display: 'flex', flexDirection: 'column' }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
          <Typography variant="h5" 
          sx={{ 
            fontWeight: 600,
            color: '#1a1a1a',
          }}>
            {room.type}
          </Typography>
        </Box>

        <Typography
        sx={{ 
          fontWeight: 400,
          fontSize: '0.9rem',
          color: 'text.secondary',
        }}>
          {room.description}
        </Typography>

        <Box sx={{ flexGrow: 1 }} />
        <Box sx={{ mb: 'auto', mt: 2 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, flexWrap: 'wrap', mb: 1}}>          
            {/* Guests */}
            <Box sx={amenityStyles.wrapper}>
              <PeopleAltIcon sx={amenityStyles.icon} />
              <Typography sx={amenityStyles.text}>{room.capacity} Guests</Typography>
            </Box>  
            {/* Bed Type */}
            <Box sx={amenityStyles.wrapper}>
              <BedIcon sx={amenityStyles.icon} />
              <Typography sx={amenityStyles.text}>{room.bedType}</Typography>
            </Box>
            {/* Room Size */}
            <Box sx={amenityStyles.wrapper}>
              <SquareFootIcon sx={amenityStyles.icon} />
              <Typography sx={amenityStyles.text}>{room.roomSizeSqft} sqft</Typography>
            </Box>
            {/* AC */}
            {room.hasAc && (
              <Box sx={amenityStyles.wrapper}>
                <AcUnitIcon sx={amenityStyles.icon} />
                <Typography sx={amenityStyles.text}>AC</Typography>
              </Box>
            )}
            {/* Wifi */}
            {room.hasWifi && (
              <Box sx={amenityStyles.wrapper}>
                <WifiIcon sx={amenityStyles.icon} />
                <Typography sx={amenityStyles.text}>WiFi</Typography>
              </Box>
            )}
            {/* TV */}
            {room.hasTv && (
              <Box sx={amenityStyles.wrapper}>
                <TvIcon sx={amenityStyles.icon} />
                <Typography sx={amenityStyles.text}>TV</Typography>
              </Box>
            )}
            {/* Minibar */}
            {room.hasMinibar && (
              <Box sx={amenityStyles.wrapper}>
                <LocalBarIcon sx={amenityStyles.icon} />
                <Typography sx={amenityStyles.text}>Minibar</Typography>
              </Box>
            )}
            {/* Balcony */}
            {room.hasBalcony && (
              <Box sx={amenityStyles.wrapper}>
                <BalconyIcon sx={amenityStyles.icon} />
                <Typography sx={amenityStyles.text}>Balcony</Typography>
              </Box>
            )}
            {/* Kitchenette */}
            {room.hasKitchenette && (
              <Box sx={amenityStyles.wrapper}>
                <KitchenIcon sx={amenityStyles.icon} />
                <Typography sx={amenityStyles.text}>Kitchenette</Typography>
              </Box>
            )}
            {/* Jacuzzi */}
            {room.hasJacuzzi && (
              <Box sx={amenityStyles.wrapper}>
                <HotTubIcon sx={amenityStyles.icon} />
                <Typography sx={amenityStyles.text}>Jacuzzi</Typography>
              </Box>
            )}
            {/* Safe */}
            {room.hasSafe && (
              <Box sx={amenityStyles.wrapper}>
                <LockIcon sx={amenityStyles.icon} />
                <Typography sx={amenityStyles.text}>Safe</Typography>
              </Box>
            )}
          </Box>
        </Box>

        <Box sx={{ flexGrow: 1 }} />
        <Box sx={{ display: 'flex', alignItems: { xs: 'stretch', sm: 'center' }, justifyContent: 'space-between', flexDirection: { xs: 'column', sm: 'row' }, gap: 2, mt: 3 }}>
          <Box sx={{ display: 'flex', alignItems: 'baseline', flexWrap: 'wrap', columnGap: 1 }}>
            <Typography sx={{ fontWeight: 600, fontSize: '1.8rem', color: '#1a1a1a' }}>
              ${room.price * nights}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              USD
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ fontSize: '0.8rem' }}>
              {nights} night{nights > 1 ? 's' : ''} x ${room.price} per night
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ fontSize: '0.8rem' }}>
              *Taxes and all fees included
            </Typography>
          </Box>
          <Button
            variant="contained"
            sx={{
              bgcolor: availableRooms < 1 ? 'grey.400' : 'primary.main',
              color: availableRooms < 1 ? 'grey.700' : 'white',
              mt: 0,
              py: 0.8,
              fontSize: '1rem',
              '&:hover': {
                bgcolor: availableRooms < 1 ? 'grey.400' : 'primary.dark',
                color: availableRooms < 1 ? 'grey.700' : 'white',
                boxShadow: 'none',
              },
              textTransform: 'none',
              fontWeight: 600,
              borderRadius: 10,
              boxShadow: 'none',
              minWidth: 120
            }}
            disabled={availableRooms < 1}
            onClick={() => {
              navigate('/booking', {
                state: {
                  hotelId: room.hotelId,
                  destination: JSON.parse(window.sessionStorage.getItem('destination')),
                  room,
                  checkIn: window.sessionStorage.getItem('checkIn'),
                  checkOut: window.sessionStorage.getItem('checkOut'),
                  guests: window.sessionStorage.getItem('guests'),
                }
              });
            }}
          >
            {availableRooms < 1 ? 'Sold Out' : 'Select'}
          </Button>
        </Box>
      </CardContent>
    </Card>
  );
};

export default RoomCard;
