import { Box, Container, Grid, Typography, Link } from '@mui/material';

const Footer = () => {
  return (
    <Box
      component="footer"
      sx={{
        backgroundColor: '#f8f8f8',
        py: 3,
        mt: 'auto',
      }}
    >
      <Container maxWidth="lg">
        <Grid container spacing={4} sx={{ justifyContent: 'space-between' }}>
          {/* Company Info */}
          <Grid xs={12} sm={3} sx={{ display: 'flex', flexDirection: 'column', alignItems: { xs: 'center', sm: 'flex-start' } }}>
            <Typography
              variant="h6"
              sx={{
                color: '#1b3a36',
                fontWeight: 600,
                mb: 2,
              }}
            >
              Sapphire Hotels
            </Typography>
            <Typography
              variant="body2"
              sx={{
                color: '#666',
                maxWidth: 300,
                textAlign: { xs: 'center', sm: 'left' }
              }}
            >
              More than just a room — it’s your gateway to comfort, adventure, and savings.
            </Typography>
          </Grid>

          {/* Social Media Icons */}
          <Grid xs={12} sm={3} sx={{ display: 'flex', justifyContent: { xs: 'center', sm: 'flex-end' }, alignItems: 'center', }}>
            <Box sx={{ display: 'flex', gap: 3 }}>
              <Link href="#" aria-label="Facebook" sx={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                width: 40,
                height: 40,
                borderRadius: '50%',
                transition: 'background 0.3s, color 0.3s',
                '&:hover': {
                  backgroundColor: 'rgb(255, 255, 255)',
                  color: '#fff',
                },
                color: '#666',
                p: 1
              }}>
                <img src="https://cdn-icons-png.flaticon.com/512/87/87399.png" alt="Facebook" width="24" height="24" style={{ display: 'block' }} />
              </Link>
              <Link href="#" aria-label="Twitter" 
              sx={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                width: 40,
                height: 40,
                borderRadius: '50%',
                transition: 'background 0.3s, color 0.3s',
                '&:hover': {
                  backgroundColor: 'rgb(255, 255, 255)',
                  color: '#fff',
                },
                color: ' #666666',
                p: 1
              }}>
                <img src="https://cdn-icons-png.flaticon.com/512/87/87406.png" alt="Twitter" width="24" height="24" style={{ display: 'block' }} />
              </Link>
              <Link href="#" aria-label="Instagram" sx={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                width: 40,
                height: 40,
                borderRadius: '50%',
                transition: 'background 0.3s, color 0.3s',
                '&:hover': {
                  backgroundColor: 'rgb(255, 255, 255)',
                  color: '#fff',
                },
                color: '#666',
                p: 1
              }}>
                <img src="https://cdn-icons-png.flaticon.com/512/87/87390.png" alt="Instagram" width="24" height="24" style={{ display: 'block' }} />
              </Link>
            </Box>
          </Grid>
        </Grid>

        {/* Copyright */}
        <Grid container sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
          <Box sx={{ pt: 3, borderTop: '1px solid #ddd', width: '100%' }}>
            <Typography variant="body2" sx={{ color: '#666', textAlign: 'center' }}>
              © {new Date().getFullYear()} Sapphire Hotels. All rights reserved.
            </Typography>
          </Box>
        </Grid>
      </Container>
    </Box>
  );
};

export default Footer;
