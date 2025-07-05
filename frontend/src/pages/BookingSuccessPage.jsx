import { useLocation, useNavigate } from 'react-router-dom';
import { Box, Typography, Button, Paper, Divider, Grid, useTheme } from '@mui/material';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import HotelIcon from '@mui/icons-material/Hotel';
import MeetingRoomIcon from '@mui/icons-material/MeetingRoom';
import CalendarTodayIcon from '@mui/icons-material/CalendarToday';
import PeopleAltIcon from '@mui/icons-material/PeopleAlt';
import AttachMoneyIcon from '@mui/icons-material/AttachMoney';
import CreditScoreIcon from '@mui/icons-material/CreditScore';

const BookingSuccessPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const theme = useTheme();
  const { hotel, room, checkIn, checkOut, guests, bookingResponse } = location.state || {};

  // Extract backend response details
  const booking = bookingResponse?.booking;
  const payment = bookingResponse?.payment;
  const bookedRoom = bookingResponse?.room;

  return (
    <Box
      sx={{
        minHeight: '100vh',
        bgcolor: 'linear-gradient(135deg, #f4f4f4 60%, #e0e7ff 100%)',
        py: 8,
        mt: 4,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        background: 'linear-gradient(135deg, #f4f4f4 60%, #e0e7ff 100%)',
      }}
    >
      <Paper
        sx={{
          p: { xs: 3, sm: 5 },
          borderRadius: 5,
          boxShadow: 2,
          maxWidth: 540,
          width: '100%',
          textAlign: 'center',
          borderTop: `8px solid rgb(0, 150, 72)`,
          background: '#fff',
        }}
      >
        <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', mb: 2 }}>
          <CheckCircleIcon sx={{ fontSize: 70, color: 'rgb(0, 150, 72)', mb: 1 }} />
          <Typography variant="h4" fontWeight={800} mb={0} color="primary.main" letterSpacing={1}>
            Booking Confirmed!
          </Typography>
        </Box>
        <Typography variant="body1" mb={0} color="text.secondary">
          Thank you for your reservation. Your booking has been <b>successfully completed</b>.
        </Typography>
        <Divider sx={{ my: 3 }} />
        <Box sx={{ maxWidth: 400, mx: 'auto', textAlign: 'left' }}>
          {/* Hotel & Room Section */}
          <Typography variant="subtitle1" fontWeight={700} color="primary" mb={1}>Hotel & Room</Typography>
          <Box sx={{ mb: 2 }}>
            <Box display="flex" alignItems="center" gap={1} mb={0.5}>
              <HotelIcon color="primary" fontSize="small" />
              <Typography variant="body2">{hotel?.name}{hotel?.city ? `, ${hotel.city}` : ''}</Typography>
            </Box>
            <Box display="flex" alignItems="center" gap={1} mb={0.5}>
              <MeetingRoomIcon color="primary" fontSize="small" />
              <Typography variant="body2">{room?.type}</Typography>
              {bookedRoom?.roomNumber && (
                <Typography variant="body2" color="text.secondary" ml={1}>Room Number: {bookedRoom.roomNumber}</Typography>
              )}
            </Box>
          </Box>
          <Divider sx={{ my: 2 }} />
          {/* Dates & Guests Section */}
          <Typography variant="subtitle1" fontWeight={700} color="primary" mb={1}>Stay Details</Typography>
          <Box sx={{ mb: 2 }}>
            <Box display="flex" alignItems="center" gap={1} mb={0.5}>
              <CalendarTodayIcon color="primary" fontSize="small" />
              <Typography variant="body2">Check-in:</Typography>
              <Typography variant="body2" fontWeight={600}>{checkIn && new Date(checkIn).toLocaleDateString()}</Typography>
            </Box>
            <Box display="flex" alignItems="center" gap={1} mb={0.5}>
              <CalendarTodayIcon color="primary" fontSize="small" />
              <Typography variant="body2">Check-out:</Typography>
              <Typography variant="body2" fontWeight={600}>{checkOut && new Date(checkOut).toLocaleDateString()}</Typography>
            </Box>
            <Box display="flex" alignItems="center" gap={1} mb={0.5}>
              <PeopleAltIcon color="primary" fontSize="small" />
              <Typography variant="body2">Guests:</Typography>
              <Typography variant="body2" fontWeight={600}>{guests}</Typography>
            </Box>
          </Box>
          <Divider sx={{ my: 2 }} />
          {/* Booking & Payment Section */}
          <Typography variant="subtitle1" fontWeight={700} color="primary" mb={1}>Booking & Payment</Typography>
          <Box>
            {payment && (
              <>
                <Box display="flex" alignItems="center" gap={1} mb={0.5}>
                  <AttachMoneyIcon color="primary" fontSize="small" />
                  <Typography variant="body2">Amount Paid:</Typography>
                  <Typography variant="body2" fontWeight={600}>${payment.amount}</Typography>
                </Box>
                <Box display="flex" alignItems="center" gap={1} mb={0.5}>
                  <CreditScoreIcon color="primary" fontSize="small" />
                  <Typography variant="body2">Payment Date:</Typography>
                  <Typography variant="body2" fontWeight={600}>{payment.paymentDate && new Date(payment.paymentDate).toLocaleString()}</Typography>
                </Box>
              </>
            )}
          </Box>
        </Box>
        <Button
          variant="contained"
          color="primary"
          sx={{
            mt: 5,
            px: 5,
            py: 1.5,
            borderRadius: 99,
            fontWeight: 700,
            fontSize: 18,
            boxShadow: 0,
            textTransform: 'none',
            transition: 'background 0.2s',
            '&:hover': {
              background: theme.palette.primary.dark,
            },
          }}
          onClick={() => navigate('/')}
        >
          Back to Home
        </Button>
      </Paper>
    </Box>
  );
};

export default BookingSuccessPage;
