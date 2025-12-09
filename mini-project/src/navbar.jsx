import React from 'react';
import { styled, alpha } from '@mui/material/styles';
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import InputBase from '@mui/material/InputBase';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';

// Icons
import MenuIcon from '@mui/icons-material/Menu';
import SearchIcon from '@mui/icons-material/Search';
import ThunderstormIcon from '@mui/icons-material/Thunderstorm';
import HomeIcon from '@mui/icons-material/Home';
import InfoIcon from '@mui/icons-material/Info';
import ContactSupportIcon from '@mui/icons-material/ContactSupport';

// --- STYLED COMPONENTS FOR SEARCH BAR ---
const Search = styled('div')(({ theme }) => ({
  position: 'relative',
  borderRadius: theme.shape.borderRadius,
  backgroundColor: alpha(theme.palette.common.white, 0.15), // Semi-transparent white
  '&:hover': {
    backgroundColor: alpha(theme.palette.common.white, 0.25),
  },
  marginRight: theme.spacing(2),
  marginLeft: 0,
  width: '100%',
  [theme.breakpoints.up('sm')]: {
    marginLeft: theme.spacing(3),
    width: 'auto',
  },
}));

const SearchIconWrapper = styled('div')(({ theme }) => ({
  padding: theme.spacing(0, 2),
  height: '100%',
  position: 'absolute',
  pointerEvents: 'none',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
}));

const StyledInputBase = styled(InputBase)(({ theme }) => ({
  color: 'inherit',
  '& .MuiInputBase-input': {
    padding: theme.spacing(1, 1, 1, 0),
    paddingLeft: `calc(1em + ${theme.spacing(4)})`,
    transition: theme.transitions.create('width'),
    width: '100%',
    [theme.breakpoints.up('md')]: {
      width: '20ch',
    },
  },
}));

// --- MAIN NAVBAR COMPONENT ---
export default function Navbar() {
  return (
    <Box sx={{ flexGrow: 1 }}>
      <AppBar 
        position="sticky" // "Sticky" keeps it at the top while scrolling
        sx={{ 
          // Glassmorphism Gradient
          background: 'linear-gradient(90deg, rgba(33, 150, 243, 0.85) 0%, rgba(156, 39, 176, 0.85) 100%)',
          backdropFilter: 'blur(10px)', // The blur effect
          boxShadow: '0 4px 30px rgba(0, 0, 0, 0.1)',
          borderBottom: '1px solid rgba(255, 255, 255, 0.3)'
        }}
      >
        <Toolbar>
          {/* Mobile Menu Icon */}
          <IconButton
            size="large"
            edge="start"
            color="inherit"
            aria-label="open drawer"
            sx={{ mr: 2, display: { xs: 'block', md: 'none' } }}
          >
            <MenuIcon />
          </IconButton>

          {/* Logo Section */}
          <ThunderstormIcon sx={{ display: { xs: 'none', md: 'flex' }, mr: 1 }} />
          <Typography
            variant="h6"
            noWrap
            component="div"
            sx={{ 
              display: { xs: 'none', sm: 'block' }, 
              fontWeight: 'bold', 
              letterSpacing: 1.5,
              textShadow: '0px 2px 4px rgba(0,0,0,0.3)'
            }}
          >
            MAUSAM
          </Typography>

          {/* Search Bar */}
        

          <Box sx={{ flexGrow: 1 }} />

          {/* Desktop Navigation Links */}
          <Box sx={{ display: { xs: 'none', md: 'flex' }, gap: 1 }}>
            <Button color="inherit" startIcon={<HomeIcon />}>Home</Button>
            <Button color="inherit" startIcon={<InfoIcon />}>About</Button>
            <Button color="inherit" startIcon={<ContactSupportIcon />}>Contact</Button>
          </Box>
        </Toolbar>
      </AppBar>
    </Box>
  );
}