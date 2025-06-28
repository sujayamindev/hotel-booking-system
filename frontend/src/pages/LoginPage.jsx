import { useState } from 'react';
import { Box, Paper, Typography, TextField, Button, Link, Grid } from '@mui/material';
import { useNavigate, Link as RouterLink } from 'react-router-dom';

const LoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    // TODO: Implement login logic
    if (!email || !password) {
      setError('Please enter both email and password.');
      return;
    }
    setError('');
    // On success:
    // navigate('/');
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
          //height: '86%',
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
          Welcome Back!
        </Typography>
        <Typography variant="subtitle1"
          sx={{
            mb: 1,
            ml: 1.5,
            color: 'text.secondary',
            textAlign: 'left',
            alignSelf: 'flex-start'
          }}>
          Log in to continue booking your perfect stay
        </Typography>
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: '100%' }}>
          <Grid container spacing={2} sx={{ mb: 2 }}>
            <Grid item xs={12} width={415}>
              <TextField
                label="Email Address"
                type="email"
                size="small"
                value={email}
                onChange={e => setEmail(e.target.value)}
                fullWidth
                required
              />
            </Grid>
          </Grid>
          <Grid container spacing={2} sx={{ mb: 2 }}>
            <Grid item xs={12} width={415}>
              <TextField
                label="Password"
                type="password"
                size="small"
                value={password}
                onChange={e => setPassword(e.target.value)}
                fullWidth
                required
              />
            </Grid>
          </Grid>
          {error && <Typography color="error" sx={{ mt: 2 }}>{error}</Typography>}
          <Button type="submit" variant="contained" color="primary" sx={{ mt: 3, borderRadius: 2, width: '95%', py: 1 }}>
            Login
          </Button>
        </form>
        <Typography variant="body2" sx={{ mt: 2, textAlign: 'center' }}>
          Don&apos;t have an account?{' '}
          <Link component={RouterLink} to="/signup" sx={{ color: 'primary.main', fontWeight: 500 }}>
            Sign up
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
          alt="Login Cover"
          style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
        />
      </Box>
    </Box>
  );
};

export default LoginPage;
