import { Box } from '@mui/material';
import HeroSection from '../components/home/HeroSection';

const Home = () => {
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
    </Box>
  );
};

export default Home;
