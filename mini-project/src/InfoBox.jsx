

import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import './InfoBox.css';

export default function InfoBox({ info }) {

    const INIT_url = "https://images.unsplash.com/photo-1545042679-41d22b2ca130?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";

    return (
        <>


            <div id='card-container' style={{ display: 'flex', justifyContent: 'center' }}>
                <Card sx={{ maxWidth: 345 }}>
                    <CardMedia
                        sx={{ height: 140 }}
                        image={INIT_url}
                        title="green iguana"
                    />
                    <CardContent>
                        <Typography gutterBottom variant="h5" component="div">
                            {info.city}
                        </Typography>
                        <Typography variant="body2" sx={{ color: 'text.secondary' }} component={'span'}>

                            <div>{info.weather || info.description}</div>
                            <p>{info.temp || (info.temperature && `Temperature: ${info.temperature}°C`)}</p>
                            <p>{info.tempmin || (info.tempMin && `Minimum Temperature: ${info.tempMin}°C`)}</p>
                            <p>{info.tempmax || (info.tempMax && `Maximum Temperature: ${info.tempMax}°C`)}</p>
                            <p>{info.feelsLike || (info.feels_like && `Feels like: ${info.feels_like}°C`)}</p>
                            <p>{info.humidity && (isNaN(info.humidity) ? info.humidity : `Humidity: ${info.humidity}%`)}</p>
                            <p>{info.windSpeed || (info.wind_speed && `Wind Speed: ${info.wind_speed} m/s`)}</p>


                        </Typography>
                    </CardContent>

                </Card>
            </div>

        </>
    );
}
import React from 'react';
