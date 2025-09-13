import React, { useState } from 'react';
import WeatherCard from './components/WeatherCard';
import './App.css';

const API_KEY = 'd0d3eed219316b96b41c8fb071ed65fb'; // Your OpenWeatherMap API key

function App() {
  const [city, setCity] = useState('');
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState(null);

  const fetchWeather = async () => {
    if (!city) return;

    try {
      const res = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city.trim()}&appid=${API_KEY}&units=metric`
      );

      if (!res.ok) throw new Error('City not found');

      const data = await res.json();
      setWeather(data);
      setError(null);
    } catch (err) {
      setWeather(null);
      setError(err.message);
    }
  };

  return (
    <div style={{
      textAlign: 'center',
      padding: '50px',
      fontFamily: 'Arial, sans-serif',
      backgroundColor: '#87ceeb',
      minHeight: '100vh'
    }}>
      <h1>🌤 Weather App</h1>

      <div>
        <input
          type="text"
          placeholder="Enter city"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          style={{ padding: '10px', borderRadius: '5px', border: '1px solid #ccc', marginRight: '10px' }}
        />
        <button
          onClick={fetchWeather}
          style={{ padding: '10px 20px', borderRadius: '5px', border: 'none', backgroundColor: '#0077b6', color: 'white', cursor: 'pointer' }}
        >
          Search
        </button>
      </div>

      {error && <p style={{ color: 'red', marginTop: '20px' }}>{error}</p>}

      <WeatherCard weather={weather} />
    </div>
  );
}

export default App;
