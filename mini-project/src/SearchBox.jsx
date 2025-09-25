import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import './SearchBox.css';
import { useState } from 'react';


export default function SearchBox({ updateinfo }) {



    if (typeof updateinfo !== 'function') {
        updateinfo = () => {};
    }


    const [city, setCity] = useState('');
    const API_URL = "https://api.openweathermap.org/data/2.5/weather"; // OpenWeatherMap API endpoint with metric units
    const API_KEY = "07fe865b2762f4eceba3e3ad53448ef0"; // Replace with your actual API key

    let getWeatherinfo = async () => {
        let response = await fetch(`${API_URL}?q=${city}&appid=${API_KEY}&units=metric`);
        let jsonResponse = await response.json();
        console.log(jsonResponse); // Log the weather data
        // You can process the weather data here as needed

        let weatherData = {
            city: jsonResponse.name,
            temperature: jsonResponse.main.temp,
            tempMin: jsonResponse.main.temp_min,
            tempMax: jsonResponse.main.temp_max,
            description: jsonResponse.weather[0].description,
            humidity: jsonResponse.main.humidity,
            windSpeed: jsonResponse.wind.speed,
            icon: jsonResponse.weather[0].icon,
            


        };
     console.log(weatherData);
     return weatherData;

    };


    const handleChange = (event) => {
        setCity(event.target.value);
    };

    const handleSubmit = async (event) => {
        event.preventDefault(); // Prevent the default form submission behavior
        console.log("Searching for weather in:", city);
        setCity(''); // Clear the input field after submission


        let newinfo = await getWeatherinfo(); // Call the function to fetch weather data
      updateinfo(newinfo); // Update the weather information in the parent component

    };

    return (
        <div className='SearchBox' >
            <h1>Search for the Weather</h1>

            <form onSubmit={handleSubmit}>
                <TextField
                    label="Enter city name"
                    id='city'
                    variant="outlined"
                    required
                    value={city}
                    onChange={handleChange} />
                <br />
                <Button variant="contained" disableElevation type='submit' color="primary">
                    Search
                </Button>
            </form>
        </div>
    )
}
