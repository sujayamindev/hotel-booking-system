import React, { useState, useEffect } from 'react';
import { Box, Container, Typography, Paper, Icon } from '@mui/material';
import AcUnitIcon from '@mui/icons-material/AcUnit';
import WifiIcon from '@mui/icons-material/Wifi';
import TvIcon from '@mui/icons-material/Tv';
import LocalBarIcon from '@mui/icons-material/LocalBar';
import BalconyIcon from '@mui/icons-material/Balcony';
import KitchenIcon from '@mui/icons-material/Kitchen';
import HotTubIcon from '@mui/icons-material/HotTub';
import LockIcon from '@mui/icons-material/Lock';
import { getAvailableAmenities } from '../../services/roomService';
import { ThemeProvider } from '@mui/material/styles';
import theme from '../../theme/theme';

const AmenitiesSection = () => {
  const [amenities, setAmenities] = useState([]);
  
  const amenityIcons = {
    hasAc: AcUnitIcon,
    hasWifi: WifiIcon,
    hasTv: TvIcon,
    hasMinibar: LocalBarIcon,
    hasBalcony: BalconyIcon,
    hasKitchenette: KitchenIcon,
    hasJacuzzi: HotTubIcon,
    hasSafe: LockIcon
  };

  const amenityTitles = {
    hasAc: 'Air Conditioning',
    hasWifi: 'High-Speed WiFi',
    hasTv: 'Smart TV',
    hasMinibar: 'Mini Bar',
    hasBalcony: 'Private Balcony',
    hasKitchenette: 'Kitchenette',
    hasJacuzzi: 'Jacuzzi',
    hasSafe: 'In-Room Safe'
  };

  useEffect(() => {
    const fetchAmenities = async () => {
      try {
        const response = await getAvailableAmenities();
        setAmenities(response);
      } catch (error) {
        console.error('Failed to fetch amenities:', error);
        // Use default amenities if API fails
        setAmenities([
          { hasAc: true, hasWifi: true, hasTv: true, hasMinibar: true }
        ]);
      }
    };

    fetchAmenities();
  }, []);

  return (
    <ThemeProvider theme={theme}>   
      <Box 
        sx={{ 
          py: 10,
          background: theme.palette.background.default,
          position: 'relative',
        }}
      >
        <Container maxWidth="lg">
          <Box sx={{ textAlign: 'center', mb: { xs: 6, md: 8 } }}>
            <Typography 
              variant="overline" 
              sx={{
                color: theme.palette.accent.main,
                fontWeight: 600,
                letterSpacing: '0.1em',
                mb: 2,
                display: 'block'
              }}
            >
              COMFORT & LUXURY
            </Typography>
            <Typography 
              variant="h2" 
              component="h2" 
              sx={{ 
                fontSize: { xs: '2rem', md: '2.75rem' },
                fontWeight: 700,
                color: '#1b3a36',
                mb: 2,
                letterSpacing: '-0.02em'
              }}
            >
              Our Amenities
            </Typography>
            <Typography
              variant="body1"
              sx={{
                color: 'text.secondary',
                margin: '0 auto',
                mb: 6
              }}
            >
              Experience luxury living with our carefully curated selection of premium amenities
            </Typography>
          </Box>
          {/* 2 / 4 / 8 per row so the 8 amenities always fill whole rows */}
          <Box sx={{ display: 'grid', gridTemplateColumns: { xs: 'repeat(2, 1fr)', sm: 'repeat(4, 1fr)', lg: 'repeat(8, 1fr)' }, gap: 3 }}>
            {Object.entries(amenityTitles).map(([key, title]) => {
              const hasAmenity = amenities.some(room => room[key]);
              if (!hasAmenity) return null;

              const IconComponent = amenityIcons[key];
              return (
                <Box key={key}>
                  <Paper 
                    elevation={0}
                    sx={{ 
                      p: 0,
                      width: '100%',
                      height: '100%',
                      textAlign: 'center',
                      bgcolor: 'rgba(255, 255, 255, 0)',
                      backdropFilter: 'blur(10px)',
                      WebkitBackdropFilter: 'blur(10px)',
                      borderRadius: 2,
                      border: '1px solid rgba(0, 0, 0, 0.0)',
                      transition: 'all 0.3s ease-in-out',
                      '&:hover': {
                        transform: 'scale(1.05)',
                      }
                    }}
                  >
                    <Box 
                      sx={{ 
                        color: theme.palette.primary.main,
                        mb: 2,
                        '& .MuiSvgIcon-root': {
                          fontSize: 40,
                          transition: 'transform 0.3s ease-in-out',
                        },
                        '&:hover .MuiSvgIcon-root': {
                          transform: 'scale(1.1)',
                        }
                      }}
                    >
                      <IconComponent />
                    </Box>
                    <Typography 
                      component="h3" 
                      gutterBottom
                      sx={{ 
                        fontSize: 16,
                        fontWeight: 500,
                        color: '#1b3a36',
                        mb: 0
                      }}
                    >
                      {title}
                    </Typography>
                  </Paper>
                </Box>
              );
            })}
          </Box>
        </Container>
      </Box>
    </ThemeProvider>
  );
};

export default AmenitiesSection;
