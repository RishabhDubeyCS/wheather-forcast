import React from 'react';
import { Box, Typography, TextField, Button, Grid, Paper } from '@mui/material';

const Contact = () => {
  const handleSubmit = (event) => {
    event.preventDefault();
    // Handle form submission logic here
    // For example, you can get form data like this:
    const data = new FormData(event.currentTarget);
    console.log({
      name: data.get('name'),
      email: data.get('email'),
      message: data.get('message'),
    });
    alert('Thank you for your message!');
  };

  return (
    <Box 
      sx={{ 
        p: { xs: 2, sm: 3, md: 4 },
        display: 'flex', 
        justifyContent: 'center', 
        alignItems: 'center',
        // Adjust minHeight to account for the navbar height
        minHeight: 'calc(100vh - 64px)', 
      }}
    >
      <Paper 
        elevation={6} 
        sx={{ 
          p: { xs: 2, sm: 4 },
          maxWidth: 600, 
          width: '100%',
          background: 'rgba(255, 255, 255, 0.2)',
          backdropFilter: 'blur(10px)',
          borderRadius: '16px',
          boxShadow: '0 4px 30px rgba(0, 0, 0, 0.1)',
          border: '1px solid rgba(255, 255, 255, 0.3)',
        }}
      >
        <Typography variant="h4" component="h1" gutterBottom align="center" sx={{ fontWeight: 'bold' }}>
          Contact Us
        </Typography>
        <Typography variant="body1" align="center" sx={{ mb: 4 }}>
          Have a question or some feedback? Fill out the form below to get in touch with us.
        </Typography>
        <Box component="form" noValidate onSubmit={handleSubmit}>
          <Grid container spacing={2}>
            <Grid item xs={12} sm={6}>
              <TextField name="name" required fullWidth id="name" label="Your Name" variant="outlined" />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField required fullWidth id="email" label="Email Address" name="email" type="email" variant="outlined" />
            </Grid>
            <Grid item xs={12}>
              <TextField required fullWidth id="message" label="Your Message" name="message" multiline rows={4} variant="outlined" />
            </Grid>
          </Grid>
          <Button type="submit" fullWidth variant="contained" sx={{ mt: 3, mb: 2, py: 1.5 }}>Submit</Button>
        </Box>
      </Paper>
    </Box>
  );
};

export default Contact;