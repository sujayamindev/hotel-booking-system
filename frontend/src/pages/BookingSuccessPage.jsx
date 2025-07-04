import { useLocation, useNavigate } from 'react-router-dom';
import { Box, Typography, Button, Paper, Divider, Grid } from '@mui/material';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';

const BookingSuccessPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { hotel, room, checkIn, checkOut, guests } = location.state || {};

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: '#f4f4f4', py: 8, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      <Paper sx={{ p: 5, borderRadius: 4, boxShadow: 3, maxWidth: 500, width: '100%', textAlign: 'center' }}>
        <CheckCircleIcon color="success" sx={{ fontSize: 60, mb: 2 }} />
        <Typography variant="h4" fontWeight={700} mb={2} color="success.main">
          Booking Confirmed!
        </Typography>
        <Typography variant="body1" mb={3}>
          Thank you for your reservation. Your booking has been successfully completed.
        </Typography>
        <Divider sx={{ my: 3 }} />
        <Grid container spacing={2} justifyContent="center">
          <Grid item xs={12}>
            <Typography variant="subtitle1" fontWeight={600}>Hotel</Typography>
            <Typography variant="body2">{hotel?.name}{hotel?.city ? `, ${hotel.city}` : ''}</Typography>
          </Grid>
          <Grid item xs={12}>
            <Typography variant="subtitle1" fontWeight={600}>Room</Typography>
            <Typography variant="body2">{room?.type}</Typography>
          </Grid>
          <Grid item xs={6}>
            <Typography variant="subtitle2">Check-in</Typography>
            <Typography variant="body2">{checkIn && new Date(checkIn).toLocaleDateString()}</Typography>
          </Grid>
          <Grid item xs={6}>
            <Typography variant="subtitle2">Check-out</Typography>
            <Typography variant="body2">{checkOut && new Date(checkOut).toLocaleDateString()}</Typography>
          </Grid>
          <Grid item xs={12}>
            <Typography variant="subtitle2">Guests</Typography>
            <Typography variant="body2">{guests}</Typography>
          </Grid>
        </Grid>
        <Button variant="contained" color="primary" sx={{ mt: 4 }} onClick={() => navigate('/')}>Back to Home</Button>
      </Paper>
    </Box>
  );
};

export default BookingSuccessPage;
