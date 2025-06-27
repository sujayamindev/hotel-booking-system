import { Box, Container, Grid, Typography, Link } from '@mui/material';

const Footer = () => {
  return (
    <Box
      component="footer"
      sx={{
        backgroundColor: '#f8f8f8',
        py: 8,
        mt: 'auto',
      }}
    >
      <Container maxWidth="lg">
        <Grid container spacing={4}>
          {/* Company Info */}
          <Grid sx={{ gridColumn: { xs: 'span 12', md: 'span 3' } }}>
            <Typography
              variant="h6"
              sx={{
                color: '#1b3a36',
                fontWeight: 600,
                mb: 2,
              }}
            >
              LOGO
            </Typography>
            <Typography
              variant="body2"
              sx={{
                color: '#666',
                maxWidth: 300,
              }}
            >
              Inspiring, award-winning design meets modern, mobile-first service.
            </Typography>
          </Grid>

          {/* Company Links */}
          <Grid sx={{ gridColumn: { xs: 'span 6', md: 'span 3' } }}>
            <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 2, color: '#1b3a36' }}>
              Company
            </Typography>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
              {['About', 'Press', 'Careers', 'Blog', 'Partners'].map((item) => (
                <Link
                  key={item}
                  href="#"
                  underline="hover"
                  sx={{
                    color: '#666',
                    textDecoration: 'none',
                    '&:hover': { color: '#1b3a36' },
                  }}
                >
                  {item}
                </Link>
              ))}
            </Box>
          </Grid>

          {/* Guest Links */}
          <Grid sx={{ gridColumn: { xs: 'span 6', md: 'span 3' } }}>
            <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 2, color: '#1b3a36' }}>
              Guest
            </Typography>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
              {['Sign up', 'Book a stay', 'Help', 'FAQs'].map((item) => (
                <Link
                  key={item}
                  href="#"
                  underline="hover"
                  sx={{
                    color: '#666',
                    textDecoration: 'none',
                    '&:hover': { color: '#1b3a36' },
                  }}
                >
                  {item}
                </Link>
              ))}
            </Box>
          </Grid>

          {/* Legal Links */}
          <Grid sx={{ gridColumn: { xs: 'span 6', md: 'span 3' } }}>
            <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 2, color: '#1b3a36' }}>
              Legal
            </Typography>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
              {[
                'Terms & Conditions',
                'Privacy Policy',
                'Cookie Policy',
                'Modern Slavery Statement',
              ].map((item) => (
                <Link
                  key={item}
                  href="#"
                  underline="hover"
                  sx={{
                    color: '#666',
                    textDecoration: 'none',
                    '&:hover': { color: '#1b3a36' },
                  }}
                >
                  {item}
                </Link>
              ))}
            </Box>
          </Grid>
        </Grid>

        {/* Copyright */}
        <Box sx={{ mt: 6, pt: 3, borderTop: '1px solid #ddd' }}>
          <Typography variant="body2" sx={{ color: '#666' }}>
            © {new Date().getFullYear()} Your Company Name. All rights reserved.
          </Typography>
        </Box>
      </Container>
    </Box>
  );
};

export default Footer;
