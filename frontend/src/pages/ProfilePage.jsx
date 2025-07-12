import { useEffect, useState } from 'react';
import { Box, Paper, Typography, Divider, Grid, TextField, Button, CircularProgress, Container, Table, TableBody, TableCell, TableHead, TableRow, IconButton } from '@mui/material';
import EditIcon from '@mui/icons-material/Edit';
import SaveIcon from '@mui/icons-material/Save';
import { getCurrentUser, updateUser } from '../services/userService';
import { getBookingsByUser } from '../services/bookingService';

const ProfilePage = () => {
  const [user, setUser] = useState(null);
  const [editMode, setEditMode] = useState(false);
  const [form, setForm] = useState({ firstName: '', lastName: '', email: '', phone_number: '' });
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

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
          const bookingsData = await getBookingsByUser(userData.userId);
          setBookings(bookingsData);
        }
      } catch (err) {
        setError('Failed to load profile.');
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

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

  if (loading) return <Box sx={{ display: 'flex', justifyContent: 'center', mt: 10 }}><CircularProgress /></Box>;
  if (error) return <Typography color="error" sx={{ mt: 10, textAlign: 'center' }}>{error}</Typography>;

  return (
    <Container maxWidth="md" sx={{ py: 6 }}>
      <Typography variant="h4" fontWeight={700} mb={4} textAlign="center">My Profile</Typography>
      <Paper sx={{ p: 4, borderRadius: 4, boxShadow: 2, mb: 4 }}>
        <Typography variant="h6" fontWeight={600} mb={2}>User Details</Typography>
        <Grid container spacing={2}>
          <Grid item xs={12} sm={6}>
            <TextField label="First Name" name="firstName" value={form.firstName} onChange={handleChange} fullWidth disabled={!editMode} />
          </Grid>
          <Grid item xs={12} sm={6}>
            <TextField label="Last Name" name="lastName" value={form.lastName} onChange={handleChange} fullWidth disabled={!editMode} />
          </Grid>
          <Grid item xs={12} sm={6}>
            <TextField label="Email" name="email" value={form.email} onChange={handleChange} fullWidth disabled={!editMode} />
          </Grid>
          <Grid item xs={12} sm={6}>
            <TextField label="Phone Number" name="phone_number" value={form.phone_number} onChange={handleChange} fullWidth disabled={!editMode} />
          </Grid>
        </Grid>
        <Box sx={{ mt: 3 }}>
          {!editMode ? (
            <Button variant="outlined" startIcon={<EditIcon />} onClick={handleEdit}>Edit</Button>
          ) : (
            <>
              <Button variant="contained" startIcon={<SaveIcon />} onClick={handleSave} disabled={saving} sx={{ mr: 2 }}>{saving ? 'Saving...' : 'Save'}</Button>
              <Button variant="text" onClick={handleCancel}>Cancel</Button>
            </>
          )}
        </Box>
      </Paper>
      <Paper sx={{ p: 4, borderRadius: 4, boxShadow: 2 }}>
        <Typography variant="h6" fontWeight={600} mb={2}>My Bookings</Typography>
        {bookings.length === 0 ? (
          <Typography>No bookings found.</Typography>
        ) : (
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Hotel</TableCell>
                <TableCell>Room</TableCell>
                <TableCell>Check-In</TableCell>
                <TableCell>Check-Out</TableCell>
                <TableCell>Guests</TableCell>
                <TableCell>Status</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {bookings.map((b) => (
                <TableRow key={b.bookingId}>
                  <TableCell>{b.hotelName}</TableCell>
                  <TableCell>{b.roomType}</TableCell>
                  <TableCell>{b.checkIn && new Date(b.checkIn).toLocaleDateString()}</TableCell>
                  <TableCell>{b.checkOut && new Date(b.checkOut).toLocaleDateString()}</TableCell>
                  <TableCell>{b.guests}</TableCell>
                  <TableCell>{b.status || 'Confirmed'}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}
      </Paper>
    </Container>
  );
};

export default ProfilePage;
