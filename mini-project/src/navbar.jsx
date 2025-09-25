import React from 'react';
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import MenuIcon from '@mui/icons-material/Menu';

export default function Navbar() {
  return (
    <Box sx={{ flexGrow: 1 }}>
      <AppBar position="static" sx={{ background: 'linear-gradient(90deg, #2196f3 0%, #9c27b0 100%)', animation: 'fadeInDown 1s' }}>
        <Toolbar>
          <IconButton size="large" edge="start" color="inherit" aria-label="menu" sx={{ mr: 2 }}>
            <MenuIcon />
          </IconButton>
          <Typography variant="h6" component="div" sx={{ flexGrow: 1, fontWeight: 'bold', letterSpacing: 2, animation: 'pulse 2s infinite' }}>
           MAUSAM
          </Typography>
          <Button color="inherit" sx={{ fontWeight: 500, mx: 1, transition: '0.3s', '&:hover': { background: '#ffffff22' } }}>Home</Button>
          <Button color="inherit" sx={{ fontWeight: 500, mx: 1, transition: '0.3s', '&:hover': { background: '#ffffff22' } }}>Features</Button>
          <Button color="inherit" sx={{ fontWeight: 500, mx: 1, transition: '0.3s', '&:hover': { background: '#ffffff22' } }}>About</Button>
          <Button color="inherit" sx={{ fontWeight: 500, mx: 1, transition: '0.3s', '&:hover': { background: '#ffffff22' } }}>Contact</Button>
        </Toolbar>
      </AppBar>
      <style>{`
        @keyframes fadeInDown {
          0% { opacity: 0; transform: translateY(-30px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        @keyframes pulse {
          0%, 100% { text-shadow: 0 0 8px #fff, 0 0 16px #2196f3; }
          50% { text-shadow: 0 0 24px #9c27b0, 0 0 32px #fff; }
        }
      `}</style>
    </Box>
  );
}
