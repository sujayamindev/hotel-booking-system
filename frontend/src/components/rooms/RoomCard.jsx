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
import LocalOfferOutlinedIcon from '@mui/icons-material/LocalOfferOutlined';

const RoomCard = ({ room }) => {
  return (
    <Card 
      elevation={0}
      sx={{ 
        display: 'flex',
        flexDirection: 'row',
        bgcolor: 'white',
        border: '1px solid #e0e0e0',
        borderRadius: 7,
        overflow: 'visible',
        position: 'relative',
        width: '100%',
        maxWidth: '1000px',
        margin: '0 auto'
      }}
    >
      <Box sx={{ position: 'relative', width: '40%', minWidth: '350px' }}>
        <CardMedia
          component="img"
          sx={{ 
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            borderRadius: '15px 0 0 15px'
          }}
          image={room.image}
          alt={room.name}
        />
      </Box>

      <CardContent sx={{ p: 3, flex: 1 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
          <Typography variant="h5" 
          sx={{ 
            fontWeight: 600,
            color: '#1a1a1a',
          }}>
            {room.name}
          </Typography>
          <Button
            variant="outlined"
            size="small"
            sx={{
              textTransform: 'none',
              borderColor: ' #dddddd',
              color: 'rgb(50, 50, 50)',
              '&:hover': {
                borderColor: '#999',
                bgcolor: 'transparent'
              },
              fontSize: '0.85rem',
              fontWeight: 500,
              borderRadius: 5,
            }}
          >
            View Room Details
          </Button>
        </Box>

        <Typography
        sx={{ 
          fontWeight: 400,
          fontSize: '0.9rem',
          color: '#1a1a1a',
        }}>
          {room.description}
        </Typography>

        <Box sx={{ mb: 'auto', mt: 2 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
            <LocalOfferOutlinedIcon color="action" />
                <Typography variant="body2" color="text.secondary">
                    Prepay • Non-refundable • Non-changeable
                </Typography>
          </Box>
        </Box>

        <Box sx={{ mt: 3 }}>
          {room.originalPrice > room.price && (
            <Typography 
              variant="body2" 
              sx={{ 
                color: '#666',
                mb: 0.5,
                textDecoration: 'line-through',
              }}
            >
              was ${room.price + (room.price * 0.5)}
            </Typography>
          )}
          <Box sx={{ display: 'flex', alignItems: 'baseline', gap: 1, mb: 0.5 }}>
            <Typography variant="h4" sx={{ fontWeight: 600 }}>
              ${room.price}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              USD Avg/Night
            </Typography>
          </Box>
          <Typography variant="body2" color="text.secondary" sx={{ fontSize: '0.8rem' }}>
            *Taxes and all fees included
          </Typography>
        </Box>

        <Button
          variant="contained"
          fullWidth
          sx={{
            bgcolor: 'rgb(0, 0, 0)',
            color: 'white',
            py: 1.2,
            mt: 2,
            fontSize: '1rem',
            '&:hover': {
              bgcolor: 'rgb(92, 92, 92)',
              boxShadow: 'none',
            },
            textTransform: 'none',
            fontWeight: 600,
            borderRadius: 10,
            boxShadow: 'none',
          }}
        >
          Select
        </Button>
      </CardContent>
    </Card>
  );
};

export default RoomCard;
