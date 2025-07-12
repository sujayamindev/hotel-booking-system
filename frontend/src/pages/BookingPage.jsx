import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import {
  Box, Paper, Typography, Divider, Grid, TextField, Button, CircularProgress, Container, Checkbox, FormControlLabel, Radio, RadioGroup
} from '@mui/material';
import { getHotelById } from '../services/roomService';
import { getCurrentUser } from '../services/userService';
import { createBooking } from '../services/bookingService';
import PeopleAltIcon from '@mui/icons-material/PeopleAlt';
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
import ArrowBackIcon from '@mui/icons-material/ArrowBack';

const BookingPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const {
    destination,
    hotelId,
    room,
    checkIn,
    checkOut,
    guests
  } = location.state || {};

  const [hotel, setHotel] = useState(null);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [guest, setGuest] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone_number: '',
    sms: false
  });
  const [payment, setPayment] = useState({
    cardNumber: '4016 5996 3810 2793',
    expiry: '12/34',
    cvc: '123',
    name: 'John Doe'
  });
  const [paymentMethod, setPaymentMethod] = useState('card');
  const [error, setError] = useState('');
  const [showLoginRedirectMessage, setShowLoginRedirectMessage] = useState(false);

  // Check login status on mount
  useEffect(() => {
    const checkLogin = async () => {
      const user = await getCurrentUser();
      if (!user) {
        setShowLoginRedirectMessage(true);
        // Store booking data in sessionStorage
        sessionStorage.setItem('pendingBooking', JSON.stringify({
          destination,
          hotelId,
          room,
          checkIn,
          checkOut,
          guests
        }));
        setTimeout(() => {
          navigate('/login');
        }, 5000); // Show redirect message for 5 seconds
        return;
      }
      setUser(user);
    };
    if (!room || !hotelId) return; // Don't check if no booking data
    checkLogin();
  }, [hotelId, room, checkIn, checkOut, guests, navigate]);

  // On mount, if redirected from login, restore booking data
  useEffect(() => {
    if (!room || !hotelId) {
      const pending = sessionStorage.getItem('pendingBooking');
      if (pending) {
        const data = JSON.parse(pending);
        sessionStorage.removeItem('pendingBooking');
        navigate('/booking', { state: data, replace: true });
      }
    }
  }, [room, hotelId, navigate]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const [hotelData, userData] = await Promise.all([
          getHotelById(hotelId),
          getCurrentUser()
        ]);
        setHotel(hotelData);
        setUser(userData);
        setGuest(g => ({
          ...g,
          firstName: userData?.firstName || '',
          lastName: userData?.lastName || '',
          email: userData?.email || '',
          phone_number: userData?.phone_number || userData?.phoneNumber || '',
        }));
      } catch (err) {
        setError('Failed to load booking details.');
      } finally {
        setLoading(false);
      }
    };
    if (hotelId && room) fetchData();
    else setLoading(false);
  }, [hotelId, room]);

  const handleGuestChange = (e) => {
    const { name, value, type, checked } = e.target;
    setGuest({ ...guest, [name]: type === 'checkbox' ? checked : value });
  };

  const handlePaymentChange = (e) => {
    setPayment({ ...payment, [e.target.name]: e.target.value });
  };

  const handlePaymentMethodChange = (e) => {
    setPaymentMethod(e.target.value);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    if (!user) {
      setError("You must be logged in to book a room.");
      return;
    }
    if (!payment.name || !payment.cardNumber || !payment.expiry || !payment.cvc) {
      setError("Please fill in all payment details.");
      return;
    }
    try {
      setLoading(true);
      const bookingResponse = await createBooking(
        user.userId,
        hotelId,
        room.roomTypeId,
        checkIn,
        checkOut,
        guests,
        payment.name,
        room.price * nights // Pass total price for all nights
      );
      navigate("/booking-success", {
        state: {
          hotel,
          room,
          checkIn,
          checkOut,
          guests,
          bookingResponse // Pass the full backend response
        }
      });
    } catch (err) {
      setError(err?.message || err || "Failed to complete booking.");
    } finally {
      setLoading(false);
    }
  };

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

  if (loading) return <Box sx={{ display: 'flex', justifyContent: 'center', mt: 10 }}><CircularProgress /></Box>;
  if (error) return <Typography color="error" sx={{ mt: 10, textAlign: 'center' }}>{error}</Typography>;
  if (!room || !hotel) return <Typography sx={{ mt: 10, textAlign: 'center' }}>Missing booking data.</Typography>;
  if (showLoginRedirectMessage) {
    return (
      <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', mt: 10 }}>
        <Typography variant="h6" color="primary" sx={{ mb: 2 }}>
          Please log in to continue with your booking.
        </Typography>
        <Typography variant="body2" color="text.secondary">
          You will be redirected to the login page shortly.
        </Typography>
      </Box>
    );
  }

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: '#f4f4f4', py: 6, mt: 6 }}>
      <Container maxWidth="lg">
        {/* Back to Room Listing Button */}
        <Button
          variant="outlined"
          startIcon={<ArrowBackIcon />}
          sx={{ mb: 3 }}
          onClick={() => {
            const params = new URLSearchParams();
            if (destination) params.append('destination', destination);
            if (hotelId) params.append('hotelId', hotelId);
            if (checkIn) params.append('checkIn', checkIn);
            if (checkOut) params.append('checkOut', checkOut);
            if (guests) params.append('guests', guests);
            navigate(`/rooms?${params.toString()}`);
          }}
        >
          Back to Room Listing
        </Button>
        <Grid container spacing={4} alignItems="flex-start">
          {/* Left side: Guest Info + Payment */}
          <Grid item xs={12} md={3} lg={2} xl={2} sx={{ width: 600 }}> {/* Fixed width for left */}
            <Box>
              {/* Guest Info Card */}
              <Paper sx={{ p: 4, borderRadius: 4, mb: 4, boxShadow: 2 }}>
                <Typography variant="h5" fontWeight={600} mb={2}>
                  Guest Information
                </Typography>
                <Grid container spacing={2}>
                    <Grid item xs={12} sm={6}>
                        <TextField
                        label="First Name"
                        name="firstName"
                        value={guest.firstName}
                        onChange={handleGuestChange}
                        fullWidth
                        sx={{width: 260}}
                        slotProps={{ input: { readOnly: true } }}
                        />
                    </Grid>
                    <Grid item xs={12} sm={6}>
                        <TextField
                        label="Last Name"
                        name="lastName"
                        value={guest.lastName}
                        onChange={handleGuestChange}
                        fullWidth
                        sx={{width: 260}}
                        slotProps={{ input: { readOnly: true } }}
                        />
                    </Grid>
                  </Grid>
                  <Grid container spacing={2} sx={{ mt: 2 }}>
                    <Grid item xs={12} sm={6}>
                        <TextField
                        label="Email Address"
                        name="email"
                        value={guest.email}
                        onChange={handleGuestChange}
                        fullWidth
                        sx={{width: 260}}
                        slotProps={{ input: { readOnly: true } }}
                        />
                    </Grid>
                    <Grid item xs={12} sm={6}>
                        <TextField
                        label="Phone Number"
                        name="phone_number"
                        value={guest.phone_number}
                        onChange={handleGuestChange}
                        fullWidth
                        sx={{width: 260}}
                        slotProps={{ input: { readOnly: true } }}
                        />
                    </Grid>
                </Grid>
                <Typography variant="caption" color="text.secondary" mt={2} display="block">
                  Please review your information carefully before proceeding with your booking. Your details have been retrieved from your account.
                </Typography>
              </Paper>
              {/* Payment Info Card */}
              <Paper sx={{ p: 4, borderRadius: 4, boxShadow: 2 }}>
                <Typography variant="h5" fontWeight={600} mb={1}>
                  Payment Information
                </Typography>
                <Typography variant="body2" color="text.secondary" mb={2}>
                  A valid form of payment must be presented at check-in.
                </Typography>
                <TextField
                  value="This is a mock payment section. Dummy data is used."
                  InputProps={{ readOnly: true, disableUnderline: true }}
                  variant="filled"
                  fullWidth
                  sx={{ mb: 2, borderRadius: 2, backgroundColor: ' #f4f4f4', '& .MuiInputBase-input': { color: 'rgba(0, 0, 0, 0.5)', fontWeight: 500, fontSize: 15 }, '& .MuiFilledInput-root': { borderRadius: 2, backgroundColor: '#f4f4f4' }, boxShadow: 0 }}
                />
                <RadioGroup value={paymentMethod} onChange={handlePaymentMethodChange} sx={{ mb: 2 }}>
                  <FormControlLabel value="card" control={<Radio />} label="Pay Using Credit/Debit Card" />
                </RadioGroup>
                <form onSubmit={handleSubmit}>
                  <Grid container spacing={2}>
                    <Grid item xs={12}>
                      <TextField
                        label="Cardholder Name"
                        name="name"
                        value={payment.name}
                        onChange={handlePaymentChange}
                        fullWidth
                        margin="normal"
                        required
                        sx={{width: 260}}
                        slotProps={{ input: { readOnly: true } }}
                      />
                    </Grid>
                    <Grid item xs={12}>
                      <TextField
                        label="Card Number"
                        name="cardNumber"
                        value={payment.cardNumber}
                        onChange={handlePaymentChange}
                        fullWidth
                        margin="normal"
                        required
                        sx={{width: 260}}
                        slotProps={{ input: { readOnly: true } }}
                      />
                    </Grid>
                    </Grid>
                    <Grid container spacing={2} sx={{ mt: -1 }}>
                    <Grid item xs={6}>
                      <TextField
                        label="Expiry Date (MM/YY)"
                        name="expiry"
                        value={payment.expiry}
                        onChange={handlePaymentChange}
                        fullWidth
                        margin="normal"
                        required
                        sx={{width: 260}}
                        slotProps={{ input: { readOnly: true } }}
                      />
                    </Grid>
                    <Grid item xs={6}>
                      <TextField
                        label="CVC/CVV"
                        name="cvc"
                        value={payment.cvc}
                        onChange={handlePaymentChange}
                        fullWidth
                        margin="normal"
                        required
                        sx={{width: 260}}
                        slotProps={{ input: { readOnly: true } }}
                      />
                    </Grid>
                  </Grid>
                  <Button type="submit" variant="contained" color="primary" 
                  sx={{ mt: 3, width: '100%', height: 40, fontSize: 16, fontWeight: 600 }}>
                    Pay & Book
                  </Button>
                </form>
              </Paper>
            </Box>
          </Grid>
          {/* Right side: hotel and room info */}
          <Grid item xs={12} md={9} lg={10} xl={10} sx={{ flexGrow: 1,  }}> 
            {/* Center right side */}
            <Paper sx={{ p: 3, borderRadius: 4, boxShadow: 2, position: 'sticky', top: 32, maxWidth: 520, width: '100%' }}>
              {/* Hotel image */}
              {room.imageUrl && (
                <Box sx={{ mb: 2, borderRadius: 2, overflow: 'hidden' }}>
                  <img src={`${room.imageUrl}?q=60`} alt={room.type} style={{ width: '100%', borderRadius: 12, objectFit: 'cover', maxHeight: 300 }} />
                </Box>
              )}
              {/* Hotel name and city */}
              <Typography variant="h5" fontWeight={600} mb={0.5}>
                {room.type}
              </Typography>
              {/* Room type */}
              <Typography variant="subtitle1" fontWeight={500} mb={1}>
                {hotel.name}{hotel.city ? `, ${hotel.city}` : ''}
              </Typography>
              {/* Dates and guests */}
              <Typography variant="body2" color="text.secondary" mb={1}>
                {checkIn && checkOut && `From ${new Date(checkIn).toLocaleDateString()} - To ${new Date(checkOut).toLocaleDateString()}`}
              </Typography>
              <Typography variant="body2" color="text.secondary" mb={1}>
                {guests} Guest{guests > 1 ? 's' : ''}
              </Typography>
              <Divider sx={{ my: 2 }} />
              {/* Room details (amenities, bed, capacity, etc.) */}
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, flexWrap: 'wrap', mb: 1 }}>
                {/* Guests */}
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                  <PeopleAltIcon sx={{ fontSize: '1.2rem', color: 'text.secondary' }} />
                  <Typography sx={{ fontSize: '0.8rem', color: 'text.secondary' }}>{room.capacity} Guests</Typography>
                </Box>
                {/* Bed Type */}
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                  <BedIcon sx={{ fontSize: '1.2rem', color: 'text.secondary' }} />
                  <Typography sx={{ fontSize: '0.8rem', color: 'text.secondary' }}>{room.bedType}</Typography>
                </Box>
                {/* Room Size */}
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                  <SquareFootIcon sx={{ fontSize: '1.2rem', color: 'text.secondary' }} />
                  <Typography sx={{ fontSize: '0.8rem', color: 'text.secondary' }}>{room.roomSizeSqft} sqft</Typography>
                </Box>
                {/* AC */}
                {room.hasAc && (
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                    <AcUnitIcon sx={{ fontSize: '1.2rem', color: 'text.secondary' }} />
                    <Typography sx={{ fontSize: '0.8rem', color: 'text.secondary' }}>AC</Typography>
                  </Box>
                )}
                {/* Wifi */}
                {room.hasWifi && (
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                    <WifiIcon sx={{ fontSize: '1.2rem', color: 'text.secondary' }} />
                    <Typography sx={{ fontSize: '0.8rem', color: 'text.secondary' }}>WiFi</Typography>
                  </Box>
                )}
                {/* TV */}
                {room.hasTv && (
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                    <TvIcon sx={{ fontSize: '1.2rem', color: 'text.secondary' }} />
                    <Typography sx={{ fontSize: '0.8rem', color: 'text.secondary' }}>TV</Typography>
                  </Box>
                )}
                {/* Minibar */}
                {room.hasMinibar && (
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                    <LocalBarIcon sx={{ fontSize: '1.2rem', color: 'text.secondary' }} />
                    <Typography sx={{ fontSize: '0.8rem', color: 'text.secondary' }}>Minibar</Typography>
                  </Box>
                )}
                {/* Balcony */}
                {room.hasBalcony && (
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                    <BalconyIcon sx={{ fontSize: '1.2rem', color: 'text.secondary' }} />
                    <Typography sx={{ fontSize: '0.8rem', color: 'text.secondary' }}>Balcony</Typography>
                  </Box>
                )}
                {/* Kitchenette */}
                {room.hasKitchenette && (
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                    <KitchenIcon sx={{ fontSize: '1.2rem', color: 'text.secondary' }} />
                    <Typography sx={{ fontSize: '0.8rem', color: 'text.secondary' }}>Kitchenette</Typography>
                  </Box>
                )}
                {/* Jacuzzi */}
                {room.hasJacuzzi && (
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                    <HotTubIcon sx={{ fontSize: '1.2rem', color: 'text.secondary' }} />
                    <Typography sx={{ fontSize: '0.8rem', color: 'text.secondary' }}>Jacuzzi</Typography>
                  </Box>
                )}
                {/* Safe */}
                {room.hasSafe && (
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                    <LockIcon sx={{ fontSize: '1.2rem', color: 'text.secondary' }} />
                    <Typography sx={{ fontSize: '0.8rem', color: 'text.secondary' }}>Safe</Typography>
                  </Box>
                )}
              </Box>
              <Divider sx={{ my: 2 }} />
              {/* Room price and summary */}
              <Typography variant="subtitle2" color="text.secondary" mb={1}>
                Summary of Charges
              </Typography>
              <Box sx={{ display: 'flex', alignItems: 'baseline', mb: 1, gap: 1 }}>
                <Typography variant="h4" fontWeight={700}>${room.price * nights}</Typography>
                <Typography variant="body2" color="text.secondary">USD Subtotal | </Typography>
                <Typography variant="body2" color="text.secondary" mb={1}>
                {nights} night{nights > 1 ? 's' : ''} x ${room.price} per night
                </Typography>
              </Box>
            </Paper>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default BookingPage;
