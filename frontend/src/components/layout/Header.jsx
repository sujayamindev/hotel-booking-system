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
  const [currency, setCurrency] = useState('GBP');
  const [language, setLanguage] = useState('English');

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
              fontWeight: 700,
              color: '#1b3a36',
              textDecoration: 'none',
            }}
          >
            LOGO
          </Typography>

          {/* Mobile Menu */}
          <Box sx={{ flexGrow: 1, display: { xs: 'flex', md: 'none' } }}>
            <IconButton
              size="large"
              aria-controls="menu-appbar"
              aria-haspopup="true"
              onClick={handleOpenNavMenu}
              sx={{ color: '#1b3a36' }}
            >
              <MenuIcon />
            </IconButton>
            <Menu
              id="menu-appbar"
              anchorEl={anchorElNav}
              anchorOrigin={{
                vertical: 'bottom',
                horizontal: 'left',
              }}
              keepMounted
              transformOrigin={{
                vertical: 'top',
                horizontal: 'left',
              }}
              open={Boolean(anchorElNav)}
              onClose={handleCloseNavMenu}
              sx={{
                display: { xs: 'block', md: 'none' },
              }}
            >
              <MenuItem onClick={handleCloseNavMenu} component={Link} to="/search">
                <Typography textAlign="center">Find my stays</Typography>
              </MenuItem>
            </Menu>
          </Box>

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
            }}
          >
            LOGO
          </Typography>

          {/* Desktop Menu */}
          <Box sx={{ flexGrow: 1, display: { xs: 'none', md: 'flex' }, justifyContent: 'flex-end' }}>
            <Button
              component={Link}
              to="/search"
              sx={{ color: '#1b3a36', textTransform: 'none', mr: 2 }}
            >
              Find my stays
            </Button>
          </Box>

          {/* Currency and Language Selectors */}          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, height: '100%' }}>
            <FormControl size="small" sx={{ height: '100%' }}>
              <Select
                value={currency}
                onChange={(e) => setCurrency(e.target.value)}
                sx={{ 
                  minWidth: 100,
                  height: '100%',
                  '& .MuiSelect-select': { py: 1 },
                  '& fieldset': { border: 'none' },
                }}
              >
                <MenuItem value="GBP">GBP (£)</MenuItem>
                <MenuItem value="USD">USD ($)</MenuItem>
                <MenuItem value="EUR">EUR (€)</MenuItem>
              </Select>
            </FormControl>            <FormControl size="small" sx={{ height: '100%' }}>
              <Select
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
                sx={{ 
                  minWidth: 100,
                  height: '100%',
                  '& .MuiSelect-select': { py: 1 },
                  '& fieldset': { border: 'none' },
                }}
              >
                <MenuItem value="English">English</MenuItem>
                <MenuItem value="French">Français</MenuItem>
                <MenuItem value="Spanish">Español</MenuItem>
              </Select>
            </FormControl>

            <Button
              component={Link}
              to="/login"
              sx={{
                color: '#1b3a36',
                textTransform: 'none',
                '&:hover': {
                  backgroundColor: 'transparent',
                  textDecoration: 'underline',
                },
              }}
            >
              Log in
            </Button>
          </Box>
        </Toolbar>
      </Container>
    </AppBar>
  );
};

export default Header;
