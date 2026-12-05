import { useState, useEffect } from 'react';
import { 
  AppBar,
  Box,
  Toolbar,
  IconButton,
  Typography,
  Container,
  Button,
  Drawer,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
} from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import { Link } from 'react-router-dom';
import AccountCircleIcon from '@mui/icons-material/AccountCircle';
import DashboardIcon from '@mui/icons-material/Dashboard';
import LogoutIcon from '@mui/icons-material/Logout';
import PersonIcon from '@mui/icons-material/Person';
import { getCurrentUser, logout } from '../../services/userService';
import { ThemeProvider } from '@mui/material/styles';
import theme from '../../theme/theme';
import LocationOnOutlinedIcon from '@mui/icons-material/LocationOnOutlined';
import LocalHotelOutlinedIcon from '@mui/icons-material/LocalHotelOutlined';
import { LoginOutlined, HomeOutlined } from '@mui/icons-material';


const Header = () => {
  const [user, setUser] = useState(null);
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [navOpen, setNavOpen] = useState(false);

  // Same links as the desktop menu, shown in a drawer below md
  const navLinks = [
    { label: 'Home', to: '/', icon: <HomeOutlined /> },
    { label: 'Locations', to: { pathname: '/', hash: '#locations' }, icon: <LocationOnOutlinedIcon /> },
    { label: 'Amenities', to: { pathname: '/', hash: '#amenities' }, icon: <LocalHotelOutlinedIcon /> },
  ];

  useEffect(() => {
    const handleScroll = () => {
      const isScrolled = window.scrollY > 800;
      setScrolled(isScrolled);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    getCurrentUser().then(setUser);
  }, []);

  // Helper for logout and reload
  const handleLogout = async () => {
    try {
      await logout();
    } catch {
      // Ignore errors, just clear user state
    }
    setUser(null); // Clear user state immediately
    window.location.href = '/'; // Redirect to home and reload
  };

  return (
    <ThemeProvider theme={theme}>
      <AppBar 
      position="fixed" 
      sx={{      
        backgroundColor: scrolled ? theme.palette.background.default : theme.palette.background.default,      
        boxShadow: scrolled ? 'none' : 'none', 
        borderBottom: scrolled ? '1px solid rgba(0, 0, 0, 0.1)' : 'none',
        height: 64,
        justifyContent: 'center',
        transition: 'all 0.3s ease-in-out'
        }}>
        <Container maxWidth="xl">
          <Toolbar 
            disableGutters
            sx={{ 
              minHeight: '64px !important',
              height: 64,
              display: 'flex',
              alignItems: 'center',
              px: { xs: 1, sm: 3, md: 6 }
            }}>
            {/* Logo */}
            <Typography
              variant="h6"
              noWrap
              component={Link}
              to="/"
              sx={{
                display: { xs: 'none', md: 'flex' },
                fontWeight: 600,
                color: scrolled ? theme.palette.text.dark : theme.palette.text.dark,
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
                fontSize: { xs: '1.25rem', sm: '1.5rem' },
                fontWeight: 700,
                color: '#1b3a36',
                textDecoration: 'none',
                letterSpacing: '-0.02em'
              }}
            >
              Sapphire Hotels
            </Typography>

            {/* Desktop Menu */}
            <Box sx={{ 
              position: 'absolute',
              left: '50%',
              transform: 'translateX(-50%)',
              display: { xs: 'none', md: 'flex' }, 
              gap: 6, 
              alignItems: 'center' 
            }}>
            <Button
                component={Link}
                to="/"
                startIcon={<HomeOutlined />}
                sx={{
                  color: scrolled ? theme.palette.text.dark : theme.palette.text.dark,
                  textTransform: 'none',
                  fontSize: '0.95rem',
                  fontWeight: 500,
                  p: 0,
                  height: '20px',
                }}
              >
                Home
              </Button>
              <Button
                component={Link}
                to={{ pathname: '/', hash: '#locations' }}
                startIcon={<LocationOnOutlinedIcon />}
                sx={{
                  color: scrolled ? theme.palette.text.dark : theme.palette.text.dark,
                  textTransform: 'none',
                  fontSize: '0.95rem',
                  fontWeight: 500,
                  p: 0,
                  height: '20px',
                }}
              >
                Locations
              </Button>
              <Button
                component={Link}
                to={{ pathname: '/', hash: '#amenities' }}
                startIcon={<LocalHotelOutlinedIcon />}
                sx={{
                  color: scrolled ? theme.palette.text.dark : theme.palette.text.dark,
                  textTransform: 'none',
                  fontSize: '0.95rem',
                  fontWeight: 500,
                  p: 0,
                  height: '20px',
                }}
              >
                Amenities
              </Button>
            </Box>
          
            <Box sx={{ 
              display: 'flex', 
              alignItems: 'center', 
              gap: 1, 
              height: '100%',
              marginLeft: 'auto'
            }}>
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
                  onClick={handleLogout}
                  startIcon={<LogoutIcon />}
                  sx={{
                    backgroundColor: 'transparent',
                    boxShadow: 'none',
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
                  <Button
                    component={Link}
                    to="/login"
                    startIcon={<LoginOutlined />}
                    sx={{
                      color: scrolled ? theme.palette.text.dark : theme.palette.text.dark,
                      textTransform: 'none',
                      fontSize: '0.95rem',
                      fontWeight: 500,
                      p: 0,
                      height: '20px',
                    }}
                  >
                    Login
                  </Button>
                </>
              )}
            </Box>

            {/* Menu button + drawer for tablets and phones */}
            <IconButton
              aria-label="Open menu"
              onClick={() => setNavOpen(true)}
              sx={{ display: { xs: 'inline-flex', md: 'none' }, ml: 1, color: theme.palette.text.dark }}
            >
              <MenuIcon />
            </IconButton>
            <Drawer anchor="right" open={navOpen} onClose={() => setNavOpen(false)}>
              <Box sx={{ width: 240, pt: 2 }} role="presentation">
                <Typography sx={{ px: 3, pb: 1, fontWeight: 700, color: 'primary.main' }}>Sapphire Hotels</Typography>
                <List>
                  {navLinks.map((link) => (
                    <ListItemButton key={link.label} component={Link} to={link.to} onClick={() => setNavOpen(false)}>
                      <ListItemIcon sx={{ minWidth: 40, color: 'primary.main' }}>{link.icon}</ListItemIcon>
                      <ListItemText primary={link.label} />
                    </ListItemButton>
                  ))}
                </List>
              </Box>
            </Drawer>
          </Toolbar>
        </Container>
      </AppBar>
    </ThemeProvider>
  );
};

export default Header;
