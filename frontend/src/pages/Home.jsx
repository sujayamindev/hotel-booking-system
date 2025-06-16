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
      }}
    >
      <HeroSection />
    </Box>
  );
};

export default Home;
