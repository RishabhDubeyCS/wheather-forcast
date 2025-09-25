import React from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Link from '@mui/material/Link';
import Grid from '@mui/material/Grid';
import FacebookIcon from '@mui/icons-material/Facebook';
import TwitterIcon from '@mui/icons-material/Twitter';
import InstagramIcon from '@mui/icons-material/Instagram';

export default function Footer() {
  return (
    <Box component="footer" sx={{
      bgcolor: '#f8f9fa',
      color: '#333',
      py: 4,
      px: 2,
      mt: 6,
      borderTop: '1px solid #e0e0e0',
      fontSize: { xs: '0.95rem', sm: '1rem' },
    }}>
      <Grid container spacing={2} justifyContent="space-between" alignItems="center">
        <Grid item xs={12} md={4} sx={{ textAlign: { xs: 'center', md: 'left' } }}>
          <Typography variant="body2" sx={{ fontWeight: 500 }}>
            © 2025 WeatherNow
          </Typography>
          <Typography variant="caption" sx={{ display: 'block', mt: 1, color: '#666' }}>
            Data provided by <Link href="https://openweathermap.org/" target="_blank" rel="noopener" underline="hover">OpenWeatherMap</Link> and <Link href="https://www.noaa.gov/" target="_blank" rel="noopener" underline="hover">NOAA</Link>.
          </Typography>
          <Typography variant="caption" sx={{ display: 'block', mt: 1, color: '#888' }}>
            Forecasts may change. Check official sources for emergencies.
          </Typography>
        </Grid>
      
        <Grid item xs={12} md={4} sx={{ textAlign: { xs: 'center', md: 'right' }, mt: { xs: 2, md: 0 } }}>
          <Box>
            <Link href="https://facebook.com" target="_blank" rel="noopener" aria-label="Facebook" sx={{ mx: 0.5, color: '#4267B2' }}>
              <FacebookIcon fontSize="medium" />
            </Link>
            <Link href="https://twitter.com" target="_blank" rel="noopener" aria-label="Twitter" sx={{ mx: 0.5, color: '#1DA1F2' }}>
              <TwitterIcon fontSize="medium" />
            </Link>
            <Link href="https://instagram.com" target="_blank" rel="noopener" aria-label="Instagram" sx={{ mx: 0.5, color: '#E1306C' }}>
              <InstagramIcon fontSize="medium" />
            </Link>
          </Box>
        </Grid>
      </Grid>
    </Box>
  );
}
