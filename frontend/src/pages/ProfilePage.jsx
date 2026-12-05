import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Box,
  Paper,
  Typography,
  Grid,
  TextField,
  Button,
  CircularProgress,
  Container,
  Tabs,
  Tab,
  Avatar,
  Card,
  CardContent,
  Chip,
  Alert
} from '@mui/material';
import {
  Edit as EditIcon,
  Save as SaveIcon,
  Person as PersonIcon,
  Hotel as HotelIcon,
  CalendarToday as CalendarIcon,
  People as PeopleIcon,
  Info as InfoIcon,
  MeetingRoom as RoomIcon,
  Bed as BedIcon,
  AttachMoney as MoneyIcon,
  CheckCircle as CheckIcon,
  Payment as PaymentIcon,
  LocationOn as LocationIcon
} from '@mui/icons-material';
import { getCurrentUser, updateUser } from '../services/userService';
import { getBookingsByUser } from '../services/bookingService';
import { getHotelById, getRoomTypeById } from '../services/roomService';

/**
 * Profile Page Component
 * Displays and allows editing of user profile information
 * Shows categorized booking history with details modal
 */
const ProfilePage = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [editMode, setEditMode] = useState(false);
  const [form, setForm] = useState({ firstName: '', lastName: '', email: '', phone_number: '' });
  const [bookings, setBookings] = useState([]);
  const [enrichedBookings, setEnrichedBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [bookingsLoading, setBookingsLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [activeTab, setActiveTab] = useState(0);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const userData = await getCurrentUser();
        setUser(userData);
        setForm({
          firstName: userData?.firstName || '',
          lastName: userData?.lastName || '',
          email: userData?.email || '',
          phone_number: userData?.phone_number || userData?.phoneNumber || '',
        });
        if (userData?.userId) {
          await fetchBookings(userData.userId);
        }
      } catch (err) {
        setError('Failed to load profile.');
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const fetchBookings = async (userId) => {
    try {
      setBookingsLoading(true);
      const bookingsData = await getBookingsByUser(userId);
      setBookings(bookingsData);

      // Enrich bookings with hotel and room type details
      const enriched = await Promise.all(
        bookingsData.map(async (booking) => {
          try {
            // Fetch hotel data
            const hotelData = await getHotelById(booking.hotelId);
            
            // Fetch room type data
            let roomTypeName = 'Room';
            let nightlyPrice = null;
            try {
              const roomTypeData = await getRoomTypeById(booking.roomTypeId);
              // The room-type entity calls its name "type"
              roomTypeName = roomTypeData.type || roomTypeData.name || 'Room';
              nightlyPrice = roomTypeData.price ?? null;
            } catch (roomErr) {
              console.error(`Failed to fetch room type ${booking.roomTypeId}:`, roomErr);
            }

            // Bookings don't store a price, so derive it from the nightly rate
            const nights = Math.max(1, Math.ceil((new Date(booking.checkOut) - new Date(booking.checkIn)) / 86400000));

            return {
              ...booking,
              hotelName: hotelData.name,
              hotelLocation: hotelData.city || hotelData.location,
              roomTypeName: roomTypeName,
              price: booking.price ?? (nightlyPrice != null ? nightlyPrice * nights : null)
            };
          } catch (err) {
            console.error(`Failed to fetch details for booking ${booking.bookingId}:`, err);
            return {
              ...booking,
              hotelName: booking.hotelName || `Hotel ${booking.hotelId}`,
              hotelLocation: 'Unknown',
              roomTypeName: 'Room'
            };
          }
        })
      );
      setEnrichedBookings(enriched);
    } catch (err) {
      console.error('Failed to load bookings:', err);
    } finally {
      setBookingsLoading(false);
    }
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleEdit = () => setEditMode(true);

  const handleCancel = () => {
    setEditMode(false);
    setForm({
      firstName: user?.firstName || '',
      lastName: user?.lastName || '',
      email: user?.email || '',
      phone_number: user?.phone_number || user?.phoneNumber || '',
    });
    setError('');
  };

  const handleSave = async () => {
    setSaving(true);
    setError('');
    try {
      const updated = await updateUser(user.userId, form);
      setUser(updated);
      setEditMode(false);
    } catch (err) {
      setError('Failed to update user details.');
    } finally {
      setSaving(false);
    }
  };

  const handleTabChange = (event, newValue) => {
    setActiveTab(newValue);
  };



  const getBookingStatus = (checkIn, checkOut) => {
    const now = new Date();
    const checkInDate = new Date(checkIn);
    const checkOutDate = new Date(checkOut);

    if (now < checkInDate) {
      return { label: 'Upcoming', color: 'primary' };
    } else if (now >= checkInDate && now <= checkOutDate) {
      return { label: 'Active', color: 'success' };
    } else {
      return { label: 'Completed', color: 'default' };
    }
  };

  const categorizeBookings = () => {
    const now = new Date();
    const upcoming = enrichedBookings.filter(b => new Date(b.checkIn) > now);
    const past = enrichedBookings.filter(b => new Date(b.checkOut) < now);
    return { upcoming, past };
  };

  const getUserInitials = () => {
    if (!user) return '?';
    const firstInitial = user.firstName?.charAt(0) || '';
    const lastInitial = user.lastName?.charAt(0) || '';
    return `${firstInitial}${lastInitial}`.toUpperCase() || '?';
  };

  const renderBookingCard = (booking) => {
    const status = getBookingStatus(booking.checkIn, booking.checkOut);
    
    // Calculate number of nights
    const checkIn = new Date(booking.checkIn);
    const checkOut = new Date(booking.checkOut);
    const nights = Math.ceil((checkOut - checkIn) / (1000 * 60 * 60 * 24));

    return (
      <Card
        key={booking.bookingId}
        sx={{
          mb: 2.5,
          border: '1px solid',
          borderColor: 'divider',
          borderRadius: '10px',
          boxShadow: 'none'
        }}
      >
        <CardContent sx={{ p: 3 }}>
          {/* Hotel Header */}
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 3 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
              <Box
                sx={{
                  bgcolor: 'secondary.main',
                  color: 'white',
                  p: 1,
                  borderRadius: '8px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  width: 40,
                  height: 40
                }}
              >
                <HotelIcon fontSize="small" />
              </Box>
              <Box>
                <Typography variant="h6" sx={{ fontWeight: 600, fontSize: '1.1rem', mb: 0.25 }}>
                  {booking.hotelName}
                </Typography>
                {booking.hotelLocation && (
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                    <LocationIcon sx={{ fontSize: 14, color: 'text.secondary' }} />
                    <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                      {booking.hotelLocation}
                    </Typography>
                  </Box>
                )}
              </Box>
            </Box>
            <Chip
              label={status.label}
              color={status.color}
              size="small"
              sx={{ fontWeight: 600, fontSize: '0.75rem', borderRadius: '6px' }}
            />
          </Box>

          {/* Main Booking Details - Horizontal Layout */}
          <Box 
            sx={{ 
              display: 'flex', 
              flexWrap: 'wrap',
              gap: 3,
              p: 2.5,
              bgcolor: 'background.default',
              borderRadius: '8px',
              mb: 2.5
            }}
          >
            {/* Check-in Date */}
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, minWidth: 'fit-content' }}>
              <CalendarIcon sx={{ fontSize: 20, color: 'text.secondary' }} />
              <Box>
                <Typography variant="caption" sx={{ color: 'text.secondary', display: 'block', fontSize: '0.7rem' }}>
                  Check-in
                </Typography>
                <Typography variant="body2" sx={{ fontWeight: 600, fontSize: '0.875rem' }}>
                  {new Date(booking.checkIn).toLocaleDateString('en-US', { 
                    month: 'short', 
                    day: 'numeric', 
                    year: 'numeric' 
                  })}
                </Typography>
              </Box>
            </Box>

            {/* Check-out Date */}
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, minWidth: 'fit-content' }}>
              <CalendarIcon sx={{ fontSize: 20, color: 'text.secondary' }} />
              <Box>
                <Typography variant="caption" sx={{ color: 'text.secondary', display: 'block', fontSize: '0.7rem' }}>
                  Check-out
                </Typography>
                <Typography variant="body2" sx={{ fontWeight: 600, fontSize: '0.875rem' }}>
                  {new Date(booking.checkOut).toLocaleDateString('en-US', { 
                    month: 'short', 
                    day: 'numeric', 
                    year: 'numeric' 
                  })}
                </Typography>
              </Box>
            </Box>

            {/* Number of Guests */}
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, minWidth: 'fit-content' }}>
              <PeopleIcon sx={{ fontSize: 20, color: 'text.secondary' }} />
              <Box>
                <Typography variant="caption" sx={{ color: 'text.secondary', display: 'block', fontSize: '0.7rem' }}>
                  Guests
                </Typography>
                <Typography variant="body2" sx={{ fontWeight: 600, fontSize: '0.875rem' }}>
                  {booking.guests} Guests
                </Typography>
              </Box>
            </Box>

            {/* Room Type */}
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, minWidth: 'fit-content' }}>
              <RoomIcon sx={{ fontSize: 20, color: 'text.secondary' }} />
              <Box>
                <Typography variant="caption" sx={{ color: 'text.secondary', display: 'block', fontSize: '0.7rem' }}>
                  Room Type
                </Typography>
                <Typography variant="body2" sx={{ fontWeight: 600, fontSize: '0.875rem' }}>
                  {booking.roomTypeName}
                </Typography>
              </Box>
            </Box>

            {/* Number of Rooms */}
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, minWidth: 'fit-content' }}>
              <BedIcon sx={{ fontSize: 20, color: 'text.secondary' }} />
              <Box>
                <Typography variant="caption" sx={{ color: 'text.secondary', display: 'block', fontSize: '0.7rem' }}>
                  Rooms
                </Typography>
                <Typography variant="body2" sx={{ fontWeight: 600, fontSize: '0.875rem' }}>
                  {booking.rooms || 1} {(booking.rooms || 1) === 1 ? 'Room' : 'Rooms'}
                </Typography>
              </Box>
            </Box>

            {/* Duration */}
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, minWidth: 'fit-content' }}>
              <BedIcon sx={{ fontSize: 20, color: 'text.secondary' }} />
              <Box>
                <Typography variant="caption" sx={{ color: 'text.secondary', display: 'block', fontSize: '0.7rem' }}>
                  Duration
                </Typography>
                <Typography variant="body2" sx={{ fontWeight: 600, fontSize: '0.875rem' }}>
                  {nights} Nights
                </Typography>
              </Box>
            </Box>
          </Box>

          {/* Payment Information - Horizontal Layout */}
          <Box 
            sx={{ 
              display: 'flex',
              flexWrap: 'wrap',
              gap: 3,
              p: 2.5, 
              bgcolor: 'background.default',
              borderRadius: '8px'
            }}
          >
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, minWidth: 'fit-content' }}>
              <MoneyIcon sx={{ fontSize: 20, color: 'success.main' }} />
              <Box>
                <Typography variant="caption" sx={{ color: 'text.secondary', display: 'block', fontSize: '0.7rem' }}>
                  Total Amount
                </Typography>
                <Typography variant="body1" sx={{ fontWeight: 700, color: 'success.main', fontSize: '1rem' }}>
                  ${booking.price ? booking.price.toFixed(2) : '0.00'}
                </Typography>
              </Box>
            </Box>
            
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, minWidth: 'fit-content' }}>
              <PaymentIcon sx={{ fontSize: 20, color: 'text.secondary' }} />
              <Box>
                <Typography variant="caption" sx={{ color: 'text.secondary', display: 'block', fontSize: '0.7rem' }}>
                  Payment Method
                </Typography>
                <Typography variant="body2" sx={{ fontWeight: 600, fontSize: '0.875rem' }}>
                  Credit Card
                </Typography>
              </Box>
            </Box>

            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, minWidth: 'fit-content' }}>
              <CheckIcon sx={{ fontSize: 20, color: 'success.main' }} />
              <Box>
                <Typography variant="caption" sx={{ color: 'text.secondary', display: 'block', fontSize: '0.7rem', mb: 0.25 }}>
                  Payment Status
                </Typography>
                <Chip 
                  label="PAID"
                  size="small"
                  sx={{ 
                    bgcolor: 'success.main', 
                    color: 'white',
                    borderRadius: '6px', 
                    fontWeight: 600,
                    fontSize: '0.7rem',
                    height: 22
                  }}
                />
              </Box>
            </Box>
          </Box>

          {/* Booking Reference */}
          <Box sx={{ mt: 2.5, pt: 2.5, borderTop: '1px solid', borderColor: 'divider' }}>
            <Typography variant="caption" sx={{ color: 'text.secondary', fontSize: '0.75rem' }}>
              Booking Reference: <strong style={{ color: '#000' }}>#{booking.bookingId}</strong>
            </Typography>
          </Box>
        </CardContent>
      </Card>
    );
  };

  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', mt: 10 }}>
        <CircularProgress />
      </Box>
    );
  }

  const { upcoming, past } = categorizeBookings();

  return (
    <Container maxWidth="lg" sx={{ py: 4, mt: 8 }}>
      <Paper sx={{ borderRadius: '10px', boxShadow: 'none', border: '1px solid #e0e0e0', overflow: 'hidden' }}>
        {/* User Avatar Header */}
        <Box
          sx={{
            bgcolor: 'secondary.main',
            color: 'white',
            p: 4,
            display: 'flex',
            alignItems: 'center',
            gap: 3
          }}
        >
          <Avatar
            sx={{
              width: 90,
              height: 90,
              fontSize: '2.2rem',
              bgcolor: 'secondary.dark',
              border: '3px solid rgba(255, 255, 255, 0.2)'
            }}
          >
            {getUserInitials()}
          </Avatar>
          <Box>
            <Typography variant="h4" sx={{ fontWeight: 700, mb: 0.5 }}>
              {user.firstName} {user.lastName}
            </Typography>
            <Typography variant="body1" sx={{ opacity: 0.9, fontSize: '1rem' }}>
              {user.email}
            </Typography>
          </Box>
        </Box>

        {/* Tabs */}
        <Tabs
          value={activeTab}
          onChange={handleTabChange}
          sx={{
            borderBottom: 1,
            borderColor: '#e0e0e0',
            bgcolor: 'background.paper',
            '& .MuiTab-root': {
              textTransform: 'none',
              fontWeight: 600,
              fontSize: '0.95rem',
              minHeight: 64,
              color: 'text.secondary',
              '&.Mui-selected': {
                color: 'primary.main',
              }
            }
          }}
        >
          <Tab label="Personal Information" icon={<PersonIcon />} iconPosition="start" />
          <Tab label="My Bookings" icon={<HotelIcon />} iconPosition="start" />
        </Tabs>

        {/* Tab Content */}
        <Box sx={{ p: 4 }}>
          {/* Personal Information Tab */}
          {activeTab === 0 && (
            <>
              {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

              <Grid container spacing={2}>
                <Grid size={{ xs: 12, sm: 6 }}>
                  <TextField
                    label="First Name"
                    name="firstName"
                    value={form.firstName}
                    onChange={handleChange}
                    fullWidth
                    disabled={!editMode}
                  />
                </Grid>
                <Grid size={{ xs: 12, sm: 6 }}>
                  <TextField
                    label="Last Name"
                    name="lastName"
                    value={form.lastName}
                    onChange={handleChange}
                    fullWidth
                    disabled={!editMode}
                  />
                </Grid>
                <Grid size={{ xs: 12, sm: 6 }}>
                  <TextField
                    label="Email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    fullWidth
                    disabled={!editMode}
                  />
                </Grid>
                <Grid size={{ xs: 12, sm: 6 }}>
                  <TextField
                    label="Phone Number"
                    name="phone_number"
                    value={form.phone_number}
                    onChange={handleChange}
                    fullWidth
                    disabled={!editMode}
                  />
                </Grid>
              </Grid>

              <Box sx={{ mt: 3 }}>
                {!editMode ? (
                  <Button
                    variant="contained"
                    startIcon={<EditIcon />}
                    onClick={handleEdit}
                    sx={{
                      bgcolor: 'primary.main',
                      color: 'white',
                      px: 3,
                      py: 1,
                      '&:hover': {
                        bgcolor: 'primary.dark',
                      }
                    }}
                  >
                    Edit Profile
                  </Button>
                ) : (
                  <>
                    <Button
                      variant="contained"
                      startIcon={<SaveIcon />}
                      onClick={handleSave}
                      disabled={saving}
                      sx={{
                        mr: 2,
                        bgcolor: 'primary.main',
                        color: 'white',
                        px: 3,
                        py: 1,
                        '&:hover': {
                          bgcolor: 'primary.dark',
                        }
                      }}
                    >
                      {saving ? 'Saving...' : 'Save Changes'}
                    </Button>
                    <Button
                      variant="outlined"
                      onClick={handleCancel}
                      sx={{
                        borderColor: '#e0e0e0',
                        color: 'text.primary',
                        px: 3,
                        py: 1,
                        '&:hover': {
                          borderColor: '#cccccc',
                          bgcolor: 'background.light'
                        }
                      }}
                    >
                      Cancel
                    </Button>
                  </>
                )}
              </Box>
            </>
          )}

          {/* My Bookings Tab */}
          {activeTab === 1 && (
            <>
              {bookingsLoading ? (
                <Box sx={{ display: 'flex', justifyContent: 'center', p: 3 }}>
                  <CircularProgress />
                </Box>
              ) : enrichedBookings.length === 0 ? (
                <Box sx={{ textAlign: 'center', py: 6 }}>
                  <Box
                    sx={{
                      width: 100,
                      height: 100,
                      borderRadius: '50%',
                      bgcolor: 'background.light',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      margin: '0 auto',
                      mb: 3
                    }}
                  >
                    <HotelIcon sx={{ fontSize: 50, color: 'text.secondary' }} />
                  </Box>
                  <Typography variant="h6" sx={{ fontWeight: 600, mb: 1, color: 'text.primary' }}>
                    No bookings yet
                  </Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
                    Start planning your next stay and create unforgettable memories!
                  </Typography>
                  <Button
                    variant="contained"
                    onClick={() => navigate('/')}
                    sx={{
                      bgcolor: 'primary.main',
                      color: 'white',
                      px: 3,
                      py: 1,
                      '&:hover': {
                        bgcolor: 'primary.dark',
                      }
                    }}
                  >
                    Browse Hotels
                  </Button>
                </Box>
              ) : (
                <>
                  {/* Upcoming Bookings */}
                  {upcoming.length > 0 && (
                    <>
                      <Typography variant="h6" sx={{ fontWeight: 700, mb: 2.5, fontSize: '1.1rem' }}>
                        Upcoming Bookings ({upcoming.length})
                      </Typography>
                      <Box sx={{ mb: 4 }}>
                        {upcoming.map(booking => renderBookingCard(booking))}
                      </Box>
                    </>
                  )}

                  {/* Past Bookings */}
                  {past.length > 0 && (
                    <>
                      {upcoming.length > 0 && (
                        <Box sx={{ my: 4, borderTop: '1px solid', borderColor: 'divider' }} />
                      )}
                      <Typography variant="h6" sx={{ fontWeight: 700, mb: 2.5, fontSize: '1.1rem' }}>
                        Past Bookings ({past.length})
                      </Typography>
                      <Box>
                        {past.map(booking => renderBookingCard(booking))}
                      </Box>
                    </>
                  )}
                </>
              )}
            </>
          )}
        </Box>
      </Paper>
    </Container>
  );
};

export default ProfilePage;
