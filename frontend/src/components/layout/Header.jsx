import { useState } from 'react';
import { 
  AppBar,
  Box,
  Toolbar,
  IconButton,
  Typography,
  Menu,
  Container,
  Button,
  MenuItem,
  Select,
  FormControl,
} from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import { Link } from 'react-router-dom';

const Header = () => {
  const [anchorElNav, setAnchorElNav] = useState(null);
  const handleOpenNavMenu = (event) => {
    setAnchorElNav(event.currentTarget);
  };

  const handleCloseNavMenu = () => {
    setAnchorElNav(null);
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
              to="/login"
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
          </Box>
        </Toolbar>
      </Container>
    </AppBar>
  );
};

export default Header;
