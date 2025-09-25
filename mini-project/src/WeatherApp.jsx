import InfoBox from "./InfoBox";
import SearchBox from "./SearchBox";
import { useState } from 'react';

export default function WeatherApp() {
    const [weatherinfo, setWeatherinfo] = useState({
        city: "Chhindwara",
        feelsLike: "Feels like: 25°C",
        temp: "Temperature: 30°C",
        tempmin: "Minimum Temperature: 20°C",
        tempmax: "Maximum Temperature: 35°C",
        humidity: "Humidity: 60%",
        weather: "Weather: Sunny",
        windSpeed: "Wind Speed 10 km/h",
    });

    let updateinfo = (newinfo) => {
        setWeatherinfo(newinfo);
    }

    return (
        <div style={{ textAlign: 'center', marginTop: '20px' }}>
            <h1
                style={{
                    fontWeight: 'bold',
                    fontSize: '2.5rem',
                    background: 'linear-gradient(90deg, #2196f3 0%, #9c27b0 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    animation: 'fadeInDown 1s ease-out',
                    letterSpacing: '2px',
                    marginBottom: '0.5em',
                }}
            >
                Weather App
            </h1>

            <p className="fade-in-text">
                Welcome to the Weather App! Here you can search for the current weather in your city.
            </p>
            <p className="fade-in-text delay-1">
                Use the search box to enter a city name and get the latest weather information.
            </p>
            <p className="slide-in-text">
                Stay updated with the weather conditions, temperature, humidity, and more.
            </p>
            <p className="slide-in-text delay-2">
                Enjoy exploring the weather around the world!
            </p>
            <p className="pulse-text">
                Happy weather tracking!
            </p>
            <p className="fade-in-text delay-3">
                Note: Make sure to enter a valid city name for accurate results.
            </p>
            <p className="fade-in-text delay-4">
                For any issues, please check your internet connection or try a different city.
            </p>
            <p className="fade-in-text delay-5">
                Thank you for using our Weather App!
            </p>

            <SearchBox updateinfo={updateinfo} />
            <InfoBox info={weatherinfo} />

            <style>{`
                /* Title fade down */
                @keyframes fadeInDown {
                    0% { opacity: 0; transform: translateY(-30px); }
                    100% { opacity: 1; transform: translateY(0); }
                }

                /* Fade-in effect */
                .fade-in-text {
                    font-size: 1.1rem;
                    color: #444;
                    margin: 0.5em 0;
                    opacity: 0;
                    animation: fadeIn 1s forwards;
                }
                @keyframes fadeIn {
                    0% { opacity: 0; }
                    100% { opacity: 1; }
                }

                /* Slide-in effect */
                .slide-in-text {
                    font-size: 1.1rem;
                    font-weight: 500;
                    margin: 0.5em 0;
                    opacity: 0;
                    animation: slideIn 1.2s forwards;
                }
                @keyframes slideIn {
                    0% { opacity: 0; transform: translateX(-40px); }
                    100% { opacity: 1; transform: translateX(0); }
                }

                /* Pulse effect */
                .pulse-text {
                    font-size: 1.2rem;
                    font-weight: 600;
                    color: #d81b60;
                    margin: 0.5em 0;
                    animation: pulse 1.8s infinite alternate;
                }
                @keyframes pulse {
                    0% { text-shadow: 0 0 8px #fff, 0 0 16px #d81b60; }
                    100% { text-shadow: 0 0 24px #9c27b0, 0 0 32px #fff; }
                }

                /* Staggered fade-in delays */
                .delay-1 { animation-delay: 0.2s; }
                .delay-2 { animation-delay: 0.4s; }
                .delay-3 { animation-delay: 0.6s; }
                .delay-4 { animation-delay: 0.8s; }
                .delay-5 { animation-delay: 1s; }

                /* Smooth hover transitions */
                p:hover {
                    color: #1976d2;
                    transition: color 0.4s, transform 0.3s ease-in-out;
                    transform: scale(1.03);
                }
            `}</style>
        </div>
    );
}
