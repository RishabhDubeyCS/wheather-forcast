import React from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Link from '@mui/material/Link';
import Grid from '@mui/material/Grid';
import Container from '@mui/material/Container';
import IconButton from '@mui/material/IconButton';
import Divider from '@mui/material/Divider';
import Stack from '@mui/material/Stack';

// Icons
import FacebookIcon from '@mui/icons-material/Facebook';
import TwitterIcon from '@mui/icons-material/Twitter';
import InstagramIcon from '@mui/icons-material/Instagram';
import CloudQueueIcon from '@mui/icons-material/CloudQueue'; // Added for logo effect

export default function Footer() {
  return (
    <Box
      component="footer"
      sx={{
        // 1. Atmospheric Gradient Background
        background: 'linear-gradient(135deg, #1e3c72 0%, #2a5298 100%)',
        color: '#ffffff',
        py: 6,
        mt: 'auto',
        borderTop: '1px solid rgba(255, 255, 255, 0.1)',
      }}
    >
      <Container maxWidth="lg">
        <Grid container spacing={4} justifyContent="space-between">
          
          {/* Section 1: Brand & Description */}
          <Grid item xs={12} md={5}>
            <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
              <CloudQueueIcon sx={{ mr: 1, fontSize: 30, color: '#4facfe' }} />
              <Typography variant="h6" sx={{ fontWeight: 700, letterSpacing: 1 }}>
                WeatherNow
              </Typography>
            </Box>
            <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.7)', maxWidth: '300px', lineHeight: 1.6 }}>
              Your daily forecast, delivered with precision. Stay ahead of the storm with real-time updates and global radar coverage.
            </Typography>
          </Grid>

          {/* Section 2: Quick Links */}
          <Grid item xs={12} sm={6} md={3}>
            <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 2, color: '#4facfe' }}>
              Quick Links
            </Typography>
            <Stack spacing={1}>
              {['Home', 'Live Radar', 'API Documentation', 'Contact Support'].map((item) => (
                <Link 
                  key={item} 
                  href="#" 
                  underline="none" 
                  sx={{ 
                    color: 'rgba(255,255,255,0.8)', 
                    transition: '0.3s',
                    '&:hover': { color: '#4facfe', transform: 'translateX(5px)' },
                    display: 'inline-block'
                  }}
                >
                  {item}
                </Link>
              ))}
            </Stack>
          </Grid>

          {/* Section 3: Socials & Credits */}
          <Grid item xs={12} sm={6} md={3}>
            <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 2, color: '#4facfe' }}>
              Connect with us
            </Typography>
            <Box sx={{ mb: 2 }}>
              <IconButton 
                href="https://facebook.com" target="_blank"
                sx={{ color: 'white', '&:hover': { bgcolor: 'rgba(255,255,255,0.1)', color: '#1877F2' } }}
              >
                <FacebookIcon />
              </IconButton>
              <IconButton 
                href="https://twitter.com" target="_blank"
                sx={{ color: 'white', '&:hover': { bgcolor: 'rgba(255,255,255,0.1)', color: '#1DA1F2' } }}
              >
                <TwitterIcon />
              </IconButton>
              <IconButton 
                href="https://instagram.com" target="_blank"
                sx={{ color: 'white', '&:hover': { bgcolor: 'rgba(255,255,255,0.1)', color: '#E1306C' } }}
              >
                <InstagramIcon />
              </IconButton>
            </Box>
            <Typography variant="caption" display="block" sx={{ color: 'rgba(255,255,255,0.5)' }}>
              Data: <Link href="https://openweathermap.org/" color="inherit">OpenWeather</Link> & NOAA
            </Typography>
          </Grid>
        </Grid>

        <Divider sx={{ my: 4, borderColor: 'rgba(255,255,255,0.1)' }} />

        {/* Bottom Copyright Section */}
        <Box sx={{ display: 'flex', flexDirection: { xs: 'column', sm: 'row' }, justifyContent: 'space-between', alignItems: 'center' }}>
          <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.6)' }}>
            © {new Date().getFullYear()} WeatherNow. All rights reserved.
          </Typography>
          <Box sx={{ mt: { xs: 2, sm: 0 } }}>
            <Link href="#" color="inherit" sx={{ mr: 2, fontSize: '0.875rem', opacity: 0.7, '&:hover': { opacity: 1 } }}>Privacy Policy</Link>
            <Link href="#" color="inherit" sx={{ fontSize: '0.875rem', opacity: 0.7, '&:hover': { opacity: 1 } }}>Terms of Service</Link>
          </Box>
        </Box>
      </Container>
    </Box>
  );
}