import React from 'react';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';
import Box from '@mui/material/Box';
import Chip from '@mui/material/Chip';
import Divider from '@mui/material/Divider';

// Icons
import AcUnitIcon from '@mui/icons-material/AcUnit';
import WbSunnyIcon from '@mui/icons-material/WbSunny';
import ThunderstormIcon from '@mui/icons-material/Thunderstorm';
import WaterDropIcon from '@mui/icons-material/WaterDrop';
import AirIcon from '@mui/icons-material/Air';
import ThermostatIcon from '@mui/icons-material/Thermostat';

export default function InfoBox({ info }) {
    
    // Image URLs for different weather conditions
    const HOT_URL = "https://images.unsplash.com/photo-1504370805625-d32c54b16100?q=80&w=2832&auto=format&fit=crop";
    const COLD_URL = "https://images.unsplash.com/photo-1612208695882-02f2322b7fee?q=80&w=2874&auto=format&fit=crop";
    const RAIN_URL = "https://images.unsplash.com/photo-1519692933481-e162a57d6721?q=80&w=2940&auto=format&fit=crop";

    // Normalizing data keys (handling the inconsistencies in your original code)
    const temperature = info.temp || info.temperature;
    const humidity = info.humidity;
    const weatherDesc = info.weather || info.description;
    
    // Logic to determine Image and Icon based on weather
    const isRainy = humidity > 80;
    const isCold = temperature < 15;
    
    const imageUrl = isRainy ? RAIN_URL : isCold ? COLD_URL : HOT_URL;
    
    const WeatherIcon = isRainy 
        ? <ThunderstormIcon color="primary" /> 
        : isCold 
        ? <AcUnitIcon color="info" /> 
        : <WbSunnyIcon color="warning" />;

    return (
        <div className="InfoBox" style={{ display: 'flex', justifyContent: 'center', margin: '20px 0' }}>
            <Card sx={{ 
                maxWidth: 400, 
                width: '100%',
                borderRadius: 4, 
                boxShadow: '0 8px 40px -12px rgba(0,0,0,0.3)',
                position: 'relative',
                overflow: 'visible' 
            }}>
                
                {/* Image Section */}
                <CardMedia
                    sx={{ 
                        height: 200, 
                        borderTopLeftRadius: 16, 
                        borderTopRightRadius: 16,
                        filter: 'brightness(0.85)'
                    }}
                    image={imageUrl}
                    title="Weather Background"
                />

                <CardContent sx={{ pt: 3, px: 3 }}>
                    
                    {/* Header: City Name + Icon */}
                    <Box display="flex" justifyContent="space-between" alignItems="center" mb={1}>
                        <Typography variant="h4" component="div" fontWeight="bold" sx={{textTransform: 'capitalize'}}>
                            {info.city}
                        </Typography>
                        {WeatherIcon}
                    </Box>

                    {/* Main Temperature Display */}
                    <Box display="flex" alignItems="baseline" mb={2}>
                        <Typography variant="h2" fontWeight="500">
                            {temperature}&deg;
                        </Typography>
                        <Chip 
                            label={weatherDesc} 
                            size="small" 
                            color={isRainy ? "primary" : isCold ? "info" : "warning"}
                            sx={{ ml: 2, textTransform: 'capitalize' }} 
                        />
                    </Box>

                    <Divider sx={{ my: 2 }} />

                    {/* Details Grid */}
                    <Grid container spacing={2}>
                        {/* Humidity */}
                        <Grid item xs={6} display="flex" alignItems="center" gap={1}>
                            <WaterDropIcon fontSize="small" color="action" />
                            <Typography variant="body2" color="text.secondary">
                                Humidity: <b>{info.humidity}%</b>
                            </Typography>
                        </Grid>

                        {/* Wind Speed */}
                        <Grid item xs={6} display="flex" alignItems="center" gap={1}>
                            <AirIcon fontSize="small" color="action" />
                            <Typography variant="body2" color="text.secondary">
                                Wind: <b>{info.windSpeed || info.wind_speed} m/s</b>
                            </Typography>
                        </Grid>

                        {/* Min Temp */}
                        <Grid item xs={6}>
                            <Typography variant="caption" color="text.secondary" display="block">
                                Min Temp
                            </Typography>
                            <Typography variant="body1" fontWeight="500">
                                {info.tempmin || info.tempMin}&deg;C
                            </Typography>
                        </Grid>

                        {/* Max Temp */}
                        <Grid item xs={6}>
                            <Typography variant="caption" color="text.secondary" display="block">
                                Max Temp
                            </Typography>
                            <Typography variant="body1" fontWeight="500">
                                {info.tempmax || info.tempMax}&deg;C
                            </Typography>
                        </Grid>

                        {/* Feels Like - Spans full width */}
                        <Grid item xs={12} sx={{ bgcolor: 'action.hover', p: 1, borderRadius: 2, mt: 1 }}>
                            <Box display="flex" alignItems="center" justifyContent="center" gap={1}>
                                <ThermostatIcon fontSize="small" color="error" />
                                <Typography variant="body2">
                                    Feels like <b>{info.feelsLike || info.feels_like}&deg;C</b>
                                </Typography>
                            </Box>
                        </Grid>
                    </Grid>
                </CardContent>
            </Card>
        </div>
    );
}