import { useState } from 'react';
import { Box, Paper, Typography, TextField, Button, Link, Divider } from '@mui/material';
import { useNavigate, Link as RouterLink } from 'react-router-dom';
import { login } from '../services/userService';

const LoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const userData = await login(email, password);
      // After login, check for pending booking
      const pending = sessionStorage.getItem('pendingBooking');
      if (pending) {
        const data = JSON.parse(pending);
        sessionStorage.removeItem('pendingBooking');
        navigate('/booking', { state: data });
        window.location.reload();
        return;
      }
      navigate('/');
      window.location.reload();
    } catch (err) {
      // Show a user-friendly error message
      if (typeof err === 'string') {
        setError(err);
      } else if (err && err.message) {
        setError(err.message);
      } else {
        setError('Invalid email or password.');
      }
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
    }}>
      {/* Left panel with image and message + login card */}
      <Box
        sx={{
          display: { xs: 'none', md: 'flex' },
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'flex-start',
          width: 950,
          background: 'linear-gradient(rgba(0, 0, 0, 0.1),rgba(0, 0, 0, 0.6)), url(https://images.unsplash.com/photo-1610641818989-c2051b5e2cfd)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          borderRadius: '20px 40px 40px 20px',
          mr: 0,
          mt: 7,
          boxShadow: '0px 4px 20px rgba(0, 0, 0, 0)',
          position: 'relative',
        }}
      >
        {/* Optional: left message overlay */}
        <Box sx={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'flex-start', justifyContent: 'center', pl: 6 }}>
          <Typography variant="h3" sx={{ color: ' #ffffff', fontWeight: 700, mb: 2}}>
            Welcome Back!
          </Typography>
          <Typography variant="h6" sx={{ color: ' #ffffff', fontWeight: 400, mb: 2, textAlign: 'left', px: 0, maxWidth: 320 }}>
            Book your next stay with ease and comfort. Discover the best hotels at the best prices.
          </Typography>
        </Box>
        {/* Login card aligned right */}
        <Paper elevation={6}
          sx={{
            p: 4,
            px: 5,
            borderRadius: '0 20px 20px 0',
            width: 500,
            maxWidth: '100%',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'stretch',
            position: 'relative',
            zIndex: 1,
            background: 'rgb(255, 255, 255)',
            border: '1px solid rgba(0, 0, 0, 0.1)',
            boxShadow: '0px 4px 20px rgba(0, 0, 0, 0)',
            ml: 'auto',
          }}>
          <Typography variant="h4" sx={{ mb: 0, fontWeight: 700, color: 'primary.main', textAlign: 'left', alignSelf: 'flex-start' }}>
            Sign In
          </Typography>
          <Typography variant="subtitle1" sx={{ mb: 1, color: 'text.secondary', textAlign: 'left', alignSelf: 'flex-start' }}>
            Access your account to manage bookings and more.
          </Typography>
          <Divider sx={{ width: '100%', my: 2 }}></Divider>
          <form onSubmit={handleSubmit} style={{ width: '100%' }}>
            {error && <Typography color="error" sx={{ mt: 1 }}>{error}</Typography>}
            <TextField
              label="Email"
              type="email"
              size="small"
              value={email}
              onChange={e => setEmail(e.target.value)}
              fullWidth
              margin="normal"
              required
            />
            <TextField
              label="Password"
              type="password"
              size="small"
              value={password}
              onChange={e => setPassword(e.target.value)}
              fullWidth
              margin="normal"
              required
            />
            <Box sx={{ display: 'flex', justifyContent: 'flex-end', mt: 1 }}>
              <Link component={RouterLink} to="/forgot-password" sx={{ fontSize: 14 }}>
                Forgot password?
              </Link>
            </Box>
            <Button type="submit" variant="contained" color="primary" 
            sx={{ 
              mt: 2, 
              borderRadius: 2, 
              width: '99%', 
              py: 1, 
              fontWeight: 600, 
              fontSize: '1rem' 
              }} 
              disabled={loading}>
              {loading ? 'Signing in...' : 'Login'}
            </Button>
          </form>
          
          <Typography variant="body2" sx={{ mt: 2, textAlign: 'center' }}>
            Don&apos;t have an account?{' '}
            <Link component={RouterLink} to="/signup" sx={{ color: 'primary.main', fontWeight: 500 }}>
              Sign up
            </Link>
          </Typography>
        </Paper>
      </Box>
    </Box>
  );
};

export default LoginPage;
