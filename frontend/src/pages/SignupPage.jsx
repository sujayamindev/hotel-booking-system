import { useState } from 'react';
import { Box, Paper, Typography, TextField, Button, Grid, Link } from '@mui/material';
import { useNavigate, Link as RouterLink } from 'react-router-dom';

const initialState = {
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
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
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Basic validation
    if (Object.values(form).some(v => !v)) {
      setError('Please fill in all fields.');
      return;
    }
    if (form.password !== form.confirmPassword) {
      setError('Passwords do not match.');
      return;
    }
    setError('');
    // TODO: Implement signup logic
    // On success:
    // navigate('/login');
  };

  return (
    <Box sx={{
      height: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      bgcolor: 'background.default',
    }}>
      <Paper elevation={3} 
      sx={{ 
        p: 4, 
        borderRadius: 4, 
        width: 500,
        mt: 8,
        display: 'flex', 
        flexDirection: 'column', 
        alignItems: 'center', 
        position: 'relative', 
        zIndex: 1, 
        background: 'rgb(255, 255, 255)', 
        boxShadow: 0 
        }}>
        <Typography variant="h4" 
        sx={{ 
          mb: 0, 
          ml: 1.5, 
          fontWeight: 700, 
          color: 'primary.main', 
          textAlign: 'left', 
          alignSelf: 'flex-start' 
          }}>
            Create Account
        </Typography>
        <Typography variant="subtitle1" 
        sx={{ 
          mb: 1, 
          ml: 1.5, 
          color: 'text.secondary', 
          textAlign: 'left', 
          alignSelf: 'flex-start' 
          }}>
          Sign up to start booking your perfect stay
        </Typography>
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: '100%' }}>
          <Typography variant="h6" sx={{ mt: 1, mb: 1, ml: 1.5, textAlign: 'left', alignSelf: 'flex-start' }}>Personal Information</Typography>
          <Grid container spacing={2} sx={{ mb: 2 }}>
            <Grid item xs={12} sm={4} width={200}>
              <TextField size="small" label="First Name" name="firstName" value={form.firstName} onChange={handleChange} fullWidth required />
            </Grid>
            <Grid item xs={12} sm={4} width={200}>
              <TextField size="small" label="Last Name" name="lastName" value={form.lastName} onChange={handleChange} fullWidth required />
            </Grid>
          </Grid>
          <Grid container spacing={2} sx={{ mb: 2 }}>
            <Grid item xs={12} sm={4} width={415}>
              <TextField size="small" label="Email Address" name="email" type="email" value={form.email} onChange={handleChange} fullWidth required />
            </Grid>
          </Grid>
          <Grid container spacing={2} sx={{ mb: 2 }}>
            <Grid item xs={12} sm={4}>
              <TextField size="small" label="Phone Number 1" name="phone1" value={form.phone1} onChange={handleChange} fullWidth required />
            </Grid>
            <Grid item xs={12} sm={4}>
              <TextField size="small" label="Phone Number 2" name="phone2" value={form.phone2} onChange={handleChange} fullWidth required />
            </Grid>
          </Grid>

          <Typography variant="h6" sx={{ mt: 1, mb: 1, ml: 1.5, textAlign: 'left', alignSelf: 'flex-start' }}>Address Information</Typography>
          <Grid container spacing={2} width={415}>
            <Grid item xs={12} sm={4}>
              <TextField size="small" label="Street Address Line 1" name="street1" value={form.street1} onChange={handleChange} fullWidth required />
            </Grid>
            <Grid item xs={12} sm={4}>
              <TextField size="small" label="Street Address Line 2" name="street2" value={form.street2} onChange={handleChange} fullWidth />
            </Grid>
            <Grid item xs={12} sm={4}>
              <TextField size="small" label="City" name="city" value={form.city} onChange={handleChange} fullWidth required />
            </Grid>
            <Grid item xs={12} sm={4}>
              <TextField size="small" label="State/Province" name="state" value={form.state} onChange={handleChange} fullWidth required />
            </Grid>
            <Grid item xs={12} sm={4}>
              <TextField size="small" label="Postal Code" name="postalCode" value={form.postalCode} onChange={handleChange} fullWidth required />
            </Grid>
            <Grid item xs={12} sm={4}>
              <TextField size="small" label="Country" name="country" value={form.country} onChange={handleChange} fullWidth required />
            </Grid>
          </Grid>

          <Typography variant="h6" sx={{ mt: 3, mb: 1, ml: 1.5, textAlign: 'left', alignSelf: 'flex-start' }}>Security Information</Typography>
          <Grid container spacing={2}>
            <Grid item xs={12} sm={6}>
              <TextField size="small" label="Password" name="password" type="password" value={form.password} onChange={handleChange} fullWidth required />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField size="small" label="Confirm Password" name="confirmPassword" type="password" value={form.confirmPassword} onChange={handleChange} fullWidth required />
            </Grid>
          </Grid>
          {error && <Typography color="error" sx={{ mt: 2 }}>{error}</Typography>}
          <Button type="submit" variant="contained" color="primary" sx={{ mt: 3, borderRadius: 2, width: '95%', py: 1 }}>
            Sign up
          </Button>
        </form>
        <Typography variant="body2" sx={{ mt: 2, textAlign: 'center' }}>
          Already have an account?{' '}
          <Link component={RouterLink} to="/login" sx={{ color: 'primary.main', fontWeight: 500 }}>
            Log in
          </Link>
        </Typography>
      </Paper>
      <Box sx={{
        display: { xs: 'none', md: 'block' },
        width: 800,
        height: 761,
        borderRadius: 4,
        overflow: 'hidden',
        boxShadow: 0,
        ml: 4,
        mt: 8,
        background: '#fff',
      }}>
        <img
          src={'https://images.unsplash.com/photo-1506059612708-99d6c258160e'}
          alt="Signup Cover"
          style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
        />
      </Box>
    </Box>
  );
};

export default SignupPage;
