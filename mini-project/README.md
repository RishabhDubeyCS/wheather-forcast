# React + Vite
🌦️ Weather App (Vite + React + MUI)

A simple and modern Weather Forecast App built using React 19, Vite 7, and Material UI.
It fetches real-time weather data from the OpenWeatherMap API and displays temperature, humidity, wind speed, and more.

 Tech Stack
Frontend

React 19

Vite 7 (super-fast build tool)

Material UI (MUI 7)

Framer Motion (smooth animations)

Tailwind CSS (utility-first styling)

Roboto Font (clean UI design)

Development Tools

ESLint + React Refresh

PostCSS + Autoprefixer

TypeScript types for React (optional)

🔧 Installation
npm install
npm run dev

🌐 Environment Setup

Create a .env file in the project root:

VITE_WEATHER_API_URL=https://api.openweathermap.org/data/2.5/weather
VITE_WEATHER_API_KEY=your_api_key_here


Then restart dev server:

npm run dev

🔍 Features

Search weather by city name

Displays:

Temperature (°C)

Min/Max temperature

Weather description

Humidity

Wind speed

Weather icon

Beautiful UI with Material UI

Instant API fetch with loading state

Error handling for invalid cities