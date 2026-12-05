import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Box } from '@mui/material';
import HeroSection from '../components/home/HeroSection';
import AboutSection from '../components/home/AboutSection';
import HotelsSection from '../components/home/HotelsSection';
import AmenitiesSection from '../components/home/AmenitiesSection';
import BookingCallToActionSection from '../components/home/BookingCallToActionSection';

const Home = () => {
  const { hash } = useLocation();

  // Header links like /#locations scroll to the matching section
  useEffect(() => {
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: 'smooth' });
  }, [hash]);

  return (    
    <Box
      component="main"
      sx={{
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        width: '100%',
        maxWidth: '100%',
        overflow: 'hidden'
      }}
    >
      <HeroSection />
      <AboutSection />
      <Box id="locations"><HotelsSection /></Box>
      <Box id="amenities"><AmenitiesSection /></Box>
      <BookingCallToActionSection />
    </Box>
  );
};

export default Home;
