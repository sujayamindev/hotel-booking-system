import { useState, useEffect } from 'react';
import { 
  AppBar,
  Box,
  Toolbar,
  IconButton,
  Typography,
  Container,
  Button,
} from '@mui/material';
import { Link } from 'react-router-dom';
import AccountCircleIcon from '@mui/icons-material/AccountCircle';
import DashboardIcon from '@mui/icons-material/Dashboard';
import LogoutIcon from '@mui/icons-material/Logout';
import PersonIcon from '@mui/icons-material/Person';
import { getCurrentUser, logout } from '../../services/userService';

const Header = () => {
  const [user, setUser] = useState(null);
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);

  useEffect(() => {
    getCurrentUser().then(setUser);
  }, []);

  // Helper for logout and reload
  const handleLogout = async () => {
    try {
      await logout();
    } catch (e) {
      // Ignore errors, just clear user state
    }
    setUser(null); // Clear user state immediately
    window.location.href = '/'; // Redirect to home and reload
  };

  return (
    <AppBar 
    position="fixed" 
    sx={{      
      backgroundColor: 'white',      
      boxShadow: 'none', 
      borderBottom: '1px solid #e0e0e0',
      height: '60px'
      }}>
      <Container maxWidth="xl">
        <Toolbar 
          disableGutters
          sx={{ 
            minHeight: '60px !important',
            height: '60px',
            display: 'flex',
            alignItems: 'center'
          }}>
          {/* Logo */}
          <Typography
            variant="h6"
            noWrap
            component={Link}
            to="/"
            sx={{
              mr: 2,
              display: { xs: 'none', md: 'flex' },
              fontWeight: 600,
              color: '#1b3a36',
              textDecoration: 'none',
              letterSpacing: '-0.02em'
            }}
          >
            Sapphire Hotels
          </Typography>

          
          {/* Mobile Logo */}
          <Typography
            variant="h5"
            noWrap
            component={Link}
            to="/"
            sx={{
              mr: 2,
              display: { xs: 'flex', md: 'none' },
              flexGrow: 1,
              fontWeight: 700,
              color: '#1b3a36',
              textDecoration: 'none',
              letterSpacing: '-0.02em'
            }}
          >
            Sapphire Hotels
          </Typography>

          {/* Desktop Menu */}
          <Box sx={{ flexGrow: 1, display: { xs: 'none', md: 'flex' }, justifyContent: 'flex-end' }}></Box>
         
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, height: '100%' }}>
            {user && user.userType === 'admin' && (
              <>
              <Button
                variant="contained"
                color="primary"
                component={Link}
                to="/dashboard"
                startIcon={<DashboardIcon />}
                sx={{
                  color: 'white',
                  border: '2px solid transparent',
                  textTransform: 'none',
                  borderRadius: 99,
                  fontWeight: 600,
                  padding: '4px 16px',
                  '&:hover': {
                    backgroundColor: 'transparent',
                    border: '2px solid',
                    borderColor: 'primary.main',
                    color: 'primary.main',
                  },
                }}
              >
                Dashboard
              </Button>

              <Button
                variant="contained"
                color="transparent"
                onClick={handleLogout}
                startIcon={<LogoutIcon />}
                sx={{
                  border: '2px solid',
                  borderColor: 'primary.main',
                  color: 'primary.main',
                  textTransform: 'none',
                  borderRadius: 99,
                  fontWeight: 600,
                  padding: '4px 16px',
                  '&:hover': {
                    backgroundColor: 'primary.main',
                    border: '2px solid',
                    borderColor: 'primary.main',
                    color: 'white',
                  },
                }}
              >
                Logout
              </Button>
              </>
            )}
            {user && user.userType === 'guest' && (
              <Box sx={{ position: 'relative' }}>
                <IconButton
                  onClick={() => setProfileMenuOpen((open) => !open)}
                  sx={{ color: 'primary.main' }}
                >
                  <AccountCircleIcon fontSize="large" />
                </IconButton>
                {profileMenuOpen && (
                  <Box
                    sx={{
                      position: 'absolute',
                      top: '48px',
                      right: 0,
                      bgcolor: 'background.paper',
                      boxShadow: 3,
                      borderRadius: 2,
                      minWidth: 160,
                      zIndex: 10,
                      p: 1,
                    }}
                  >
                    <Button
                      component={Link}
                      to="/profile"
                      startIcon={<PersonIcon />}
                      sx={{
                        color: 'primary.main',
                        justifyContent: 'flex-start',
                        width: '100%',
                        textTransform: 'none',
                        mb: 0.5,
                      }}
                    >
                      My Profile
                    </Button>
                    <Button
                      onClick={handleLogout}
                      startIcon={<LogoutIcon />}
                      sx={{
                        color: 'error.main',
                        justifyContent: 'flex-start',
                        width: '100%',
                        textTransform: 'none',
                      }}
                    >
                      Logout
                    </Button>
                  </Box>
                )}
              </Box>
            )}
            {!user && (
              <>
                <Button type="submit" variant="contained" color="transparent"
                  component={Link}
                  to="/login"
                  sx={{
                    color: 'secondary.main',
                    border: '2px solid',
                    borderColor: 'secondary.main',
                    textTransform: 'none',
                    borderRadius: 99,
                    fontWeight: 600,
                    padding: '4px 16px',
                    '&:hover': {
                      backgroundColor: 'secondary.main',
                      border: '2px solid',
                      borderColor: 'transparent',
                      color: 'white'
                    },
                  }}
                >
                  Log in
                </Button>
                <Button type="submit" variant="contained" color="primary"
                  component={Link}
                  to="/signup"
                  sx={{
                    color: 'rgb(255, 255, 255)',
                    border: '2px solid transparent',
                    textTransform: 'none',
                    borderRadius: 99,
                    fontWeight: 600,
                    padding: '4px 16px',
                    '&:hover': {
                      backgroundColor: 'transparent',
                      border: '2px solid',
                      borderColor: 'primary.main',
                      color: 'primary.main'
                    },
                  }}
                >
                  Sign up
                </Button>
              </>
            )}
          </Box>
        </Toolbar>
      </Container>
    </AppBar>
  );
};

export default Header;
