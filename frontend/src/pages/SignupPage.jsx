import { useState } from 'react';
import { Box, Paper, Typography, TextField, Button, Grid, Link, Divider, Checkbox, FormControlLabel } from '@mui/material';
import { useNavigate, Link as RouterLink } from 'react-router-dom';
import GoogleIcon from '@mui/icons-material/Google';
import { signup } from '../services/userService';

const initialState = {
  firstName: '',
  lastName: '',
  email: '',
  phone1: '',
  phone2: '',
  street1: '',
  street2: '',
  city: '',
  state: '',
  postalCode: '',
  country: '',
  password: '',
  confirmPassword: '',
};

const SignupPage = () => {
  const [form, setForm] = useState(initialState);
  const [error, setError] = useState('');
  const [agree, setAgree] = useState(false);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    // Only require fields that are actually required in the form
    const requiredFields = [
      'firstName', 'lastName', 'email', 'phone1', 'street1', 'city', 'state', 'postalCode', 'country', 'password', 'confirmPassword'
    ];
    if (requiredFields.some(field => !form[field])) {
      setError('Please fill in all fields.');
      return;
    }
    if (form.password !== form.confirmPassword) {
      setError('Passwords do not match.');
      return;
    }
    if (!agree) {
      setError('You must agree to the terms and conditions.');
      return;
    }
    setError('');
    setLoading(true);
    try {
      // Prepare user object for backend
      const user = {
        firstName: form.firstName,
        lastName: form.lastName,
        email: form.email,
        phoneNumber: form.phone1, // Only one phone number supported in backend
        address1: form.street1,
        address2: form.street2,
        city: form.city,
        state: form.state,
        postalCode: form.postalCode,
        country: form.country,
        password: form.password
      };
      // Call backend signup API via userService
      await signup(user);
      // On success, redirect to login
      navigate('/login');
    } catch (err) {
      setError(typeof err === 'string' ? err : (err && err.message) || 'Signup failed.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box sx={{
      position: 'relative',
      width: '100%',
      minHeight: '100vh',
      overflow: 'hidden',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      bgcolor: 'background.default',
      // Space for the fixed header above and the footer below
      pt: 12,
      pb: 8,
    }}>
      {/* Left panel with image and message + signup card */}
      <Box
        sx={{
          // The form is always shown; the photo panel only appears from md up
          display: 'flex',
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'flex-start',
          width: { xs: 'calc(100% - 32px)', md: 950 },
          maxWidth: 950,
          backgroundImage: { xs: 'none', md: 'linear-gradient(90deg, rgba(0, 0, 0, 0.65) 0%, rgba(0, 0, 0, 0.3) 70%, rgba(0, 0, 0, 0.2) 100%), url(https://images.unsplash.com/photo-1506059612708-99d6c258160e)' },
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          borderRadius: { xs: '20px', md: '20px 40px 40px 20px' },
          mr: 0,
          boxShadow: '0px 4px 20px rgba(0, 0, 0, 0)',
          position: 'relative',
        }}
      >
        {/* Optional: left message overlay */}
        <Box sx={{ flex: 1, display: { xs: 'none', md: 'flex' }, flexDirection: 'column', alignItems: 'flex-start', justifyContent: 'center', pl: 6 }}>
          <Typography variant="h3" sx={{ color: ' #ffffff', fontWeight: 700, mb: 2}}>
            Join Us!
          </Typography>
          <Typography variant="h6" sx={{ color: ' #ffffff', fontWeight: 400, mb: 2, textAlign: 'left', px: 0, maxWidth: 320 }}>
            Create your account and unlock exclusive hotel deals, rewards, and more.
          </Typography>
        </Box>
        {/* Signup card aligned right */}
        <Paper elevation={6}
          sx={{
            p: 4,
            px: 5,
            borderRadius: { xs: '20px', md: '0 20px 20px 0' },
            width: { xs: '100%', md: 500 },
            maxWidth: '100%',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'stretch',
            position: 'relative',
            zIndex: 1,
            background: 'rgb(255, 255, 255)',
            border: '1px solid rgba(0, 0, 0, 0.1)',
            boxShadow: '0px 4px 20px rgba(0, 0, 0, 0)',
            ml: { xs: 0, md: 'auto' },
          }}>
          <Typography variant="h4" sx={{ mb: 0, fontWeight: 700, color: 'primary.main', textAlign: 'left', alignSelf: 'flex-start' }}>
            Create Account
          </Typography>
          <Typography variant="subtitle1" sx={{ mb: 1, color: 'text.secondary', textAlign: 'left', alignSelf: 'flex-start' }}>
            Sign up to start booking your perfect stay
          </Typography>
          <Divider sx={{ width: '100%', my: 2 }}></Divider>
          <form onSubmit={handleSubmit} style={{ width: '100%' }}>
            <Typography variant="h6" sx={{ mt: 1, mb: 1, ml: 0, textAlign: 'left', alignSelf: 'flex-start', color: 'primary.main' }}>Personal Information</Typography>
            <Grid container spacing={2} sx={{ mb: 2 }}>
              <Grid size={{ xs: 12, sm: 6 }}>
                <TextField size="small" label="First Name" name="firstName" value={form.firstName} onChange={handleChange} fullWidth required />
              </Grid>
              <Grid size={{ xs: 12, sm: 6 }}>
                <TextField size="small" label="Last Name" name="lastName" value={form.lastName} onChange={handleChange} fullWidth required />
              </Grid>
              <Grid size={{ xs: 12, sm: 6 }}>
                <TextField size="small" label="Email Address" name="email" type="email" value={form.email} onChange={handleChange} fullWidth required />
              </Grid>
              <Grid size={{ xs: 12, sm: 6 }}>
                <TextField size="small" label="Phone Number" name="phone1" type="tel" value={form.phone1} onChange={handleChange} fullWidth required />
              </Grid>
            </Grid>
            <Typography variant="h6" sx={{ mt: 1, mb: 1, ml: 0, textAlign: 'left', alignSelf: 'flex-start', color: 'primary.main' }}>Address Information</Typography>
            <Grid container spacing={2} sx={{ mb: 2 }}>
              <Grid size={{ xs: 12, sm: 6 }}>
                <TextField size="small" label="Street Address Line 1" name="street1" value={form.street1} onChange={handleChange} fullWidth required />
              </Grid>
              <Grid size={{ xs: 12, sm: 6 }}>
                <TextField size="small" label="Street Address Line 2" name="street2" value={form.street2} onChange={handleChange} fullWidth />
              </Grid>
              <Grid size={{ xs: 12, sm: 4 }}>
                <TextField size="small" label="City" name="city" value={form.city} onChange={handleChange} fullWidth required />
              </Grid>
              <Grid size={{ xs: 12, sm: 4 }}>
                <TextField size="small" label="State/Province" name="state" value={form.state} onChange={handleChange} fullWidth required />
              </Grid>
              <Grid size={{ xs: 12, sm: 4 }}>
                <TextField size="small" label="Postal Code" name="postalCode" value={form.postalCode} onChange={handleChange} fullWidth required />
              </Grid>
              <Grid size={{ xs: 12, sm: 12 }}>
                <TextField size="small" label="Country" name="country" value={form.country} onChange={handleChange} fullWidth required />
              </Grid>
            </Grid>
            <Typography variant="h6" sx={{ mt: 1, mb: 1, ml: 0, textAlign: 'left', alignSelf: 'flex-start', color: 'primary.main' }}>Security Information</Typography>
            <Grid container spacing={2} sx={{ mb: 2 }}>
              <Grid size={{ xs: 12, sm: 6 }}>
                <TextField size="small" label="Password" name="password" type="password" value={form.password} onChange={handleChange} fullWidth required />
              </Grid>
              <Grid size={{ xs: 12, sm: 6 }}>
                <TextField size="small" label="Confirm Password" name="confirmPassword" type="password" value={form.confirmPassword} onChange={handleChange} fullWidth required />
              </Grid>
            </Grid>
            <FormControlLabel
              control={<Checkbox checked={agree} onChange={e => setAgree(e.target.checked)} color="primary" />}
              label={<span>I agree to the <Link href="#" sx={{ color: 'primary.main', fontWeight: 500 }}>Terms & Conditions</Link></span>}
              sx={{ alignSelf: 'flex-start', mb: 1}}
            />
            {error && <Typography color="error" sx={{ mt: 1 }}>{error}</Typography>}
            <Button type="submit" variant="contained" color="primary" sx={{ mt: 2, borderRadius: 2, width: '99%', py: 1, fontWeight: 600, fontSize: '1rem' }} disabled={loading}>
              {loading ? 'Signing up...' : 'Sign up'}
            </Button>
          </form>
          <Typography variant="body2" sx={{ mt: 2, textAlign: 'center' }}>
            Already have an account?{' '}
            <Link component={RouterLink} to="/login" sx={{ color: 'primary.main', fontWeight: 500 }}>
              Log in
            </Link>
          </Typography>
        </Paper>
      </Box>
    </Box>
  );
};

export default SignupPage;
