import { Box, Container, Grid, Typography, Link, Divider } from '@mui/material';
import { Email, Phone, LocationOn, Facebook, Twitter, Instagram, LinkedIn } from '@mui/icons-material';
import { ThemeProvider } from '@mui/material/styles';
import theme from '../../theme/theme';

// Translucent white for borders/hover on the dark footer
const FOOTER_HOVER = 'rgba(255, 255, 255, 0.1)';

const Footer = () => {
  return (
    <ThemeProvider theme={theme}>
      <Box
        component="footer"
        sx={{
          background: theme.palette.primary.main,
          color: theme.palette.text.light,
          mt: 'auto',
          position: 'relative',
          '&::before': {
            content: '""',
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            height: '1px',
            background: 'rgba(255, 255, 255, 0.1)',
          }
        }}
      >
        <Container maxWidth="lg">
          {/* Main Footer Content */}
          <Box sx={{ py: { xs: 4, md: 3 } }}>
            <Grid container spacing={4} sx={{ justifyContent: 'space-between', alignItems: 'flex-start' }}>
              {/* Company Info */}
              <Grid size={{ xs: 12, md: 6 }}>
                <Box sx={{ mb: 0 }}>
                  <Typography
                    variant="h6"
                    sx={{
                      fontWeight: 600,
                      mb: 2,
                      color: theme.palette.text.light,
                      fontFamily: theme.typography.fontFamily,
                    }}
                  >
                    Sapphire Hotels
                  </Typography>
                  <Typography
                    sx={{
                      color: theme.palette.text.hint,
                      mb: 0,
                      lineHeight: 1.6,
                      maxWidth: 600,
                      fontSize: '0.95rem',
                    }}
                  >
                    More than just a room — it's your gateway to comfort, adventure, and unforgettable experiences.
                  </Typography>
                </Box>
              </Grid>

              {/* Social Media */}
              <Grid size={{ xs: 12, md: 6 }} sx={{ display: 'flex', flexDirection: 'column', alignItems: { xs: 'center', md: 'flex-end' }, justifyContent: { xs: 'center', md: 'flex-start' } }}>
                <Typography
                  variant="h6"
                  sx={{
                    fontWeight: 600,
                    mb: 2,
                    color: theme.palette.text.light,
                    fontSize: '1.1rem',
                    textAlign: { xs: 'center', md: 'right' }
                  }}
                >
                  Follow Us
                </Typography>
                <Box sx={{ display: 'flex', gap: 1.5, flexWrap: 'wrap', justifyContent: { xs: 'center', md: 'flex-end' } }}>
                  <Link
                    href="#"
                    aria-label="Facebook"
                    sx={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      width: 40,
                      height: 40,
                      borderRadius: '50%',
                      border: `1px solid ${FOOTER_HOVER}`,
                      transition: 'all 0.3s ease',
                      color: theme.palette.text.hint,
                      '&:hover': {
                        backgroundColor: FOOTER_HOVER,
                        color: theme.palette.text.light,
                        transform: 'translateY(-2px)',
                        borderColor: theme.palette.text.light,
                      }
                    }}
                  >
                    <Facebook sx={{ fontSize: 20 }} />
                  </Link>
                  <Link
                    href="#"
                    aria-label="Twitter"
                    sx={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      width: 40,
                      height: 40,
                      borderRadius: '50%',
                      border: `1px solid ${FOOTER_HOVER}`,
                      transition: 'all 0.3s ease',
                      color: theme.palette.text.hint,
                      '&:hover': {
                        backgroundColor: FOOTER_HOVER,
                        color: theme.palette.text.light,
                        transform: 'translateY(-2px)',
                        borderColor: theme.palette.text.light,
                      }
                    }}
                  >
                    <Twitter sx={{ fontSize: 20 }} />
                  </Link>
                  <Link
                    href="#"
                    aria-label="Instagram"
                    sx={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      width: 40,
                      height: 40,
                      borderRadius: '50%',
                      border: `1px solid ${FOOTER_HOVER}`,
                      transition: 'all 0.3s ease',
                      color: theme.palette.text.hint,
                      '&:hover': {
                        backgroundColor: FOOTER_HOVER,
                        color: theme.palette.text.light,
                        transform: 'translateY(-2px)',
                        borderColor: theme.palette.text.light,
                      }
                    }}
                  >
                    <Instagram sx={{ fontSize: 20 }} />
                  </Link>
                  <Link
                    href="#"
                    aria-label="LinkedIn"
                    sx={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      width: 40,
                      height: 40,
                      borderRadius: '50%',
                      border: `1px solid ${FOOTER_HOVER}`,
                      transition: 'all 0.3s ease',
                      color: theme.palette.text.hint,
                      '&:hover': {
                        backgroundColor: FOOTER_HOVER,
                        color: theme.palette.text.light,
                        transform: 'translateY(-2px)',
                        borderColor: theme.palette.text.light,
                      }
                    }}
                  >
                    <LinkedIn sx={{ fontSize: 20 }} />
                  </Link>
                </Box>
              </Grid>
            </Grid>
          </Box>

          {/* Bottom Section */}
          <Divider sx={{ borderColor: 'rgba(255, 255, 255, 0.1)' }} />
          <Box
            sx={{
              py: 3,
              display: 'flex',
              flexDirection: { xs: 'column', sm: 'row' },
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: 2
            }}
          >
            <Typography
              variant="body2"
              sx={{
                color: theme.palette.text.hint,
                textAlign: { xs: 'center', sm: 'left' }
              }}
            >
              © {new Date().getFullYear()} Sapphire Hotels. All rights reserved.
            </Typography>
            <Box
              sx={{
                display: 'flex',
                gap: 3,
                flexWrap: 'wrap',
                justifyContent: { xs: 'center', sm: 'flex-end' }
              }}
            >
              <Link
                href="/privacy"
                sx={{
                  color: theme.palette.text.hint,
                  textDecoration: 'none',
                  fontSize: '0.875rem',
                  transition: 'color 0.3s ease',
                  '&:hover': {
                    color: theme.palette.text.light,
                  }
                }}
              >
                Privacy Policy
              </Link>
              <Link
                href="/terms"
                sx={{
                  color: theme.palette.text.hint,
                  textDecoration: 'none',
                  fontSize: '0.875rem',
                  transition: 'color 0.3s ease',
                  '&:hover': {
                    color: theme.palette.text.light,
                  }
                }}
              >
                Terms of Service
              </Link>
              <Link
                href="/cookies"
                sx={{
                  color: theme.palette.text.hint,
                  textDecoration: 'none',
                  fontSize: '0.875rem',
                  transition: 'color 0.3s ease',
                  '&:hover': {
                    color: theme.palette.text.light,
                  }
                }}
              >
                Cookie Policy
              </Link>
            </Box>
          </Box>
        </Container>
      </Box>
    </ThemeProvider>
  );
};

export default Footer;
