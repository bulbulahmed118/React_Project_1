import React from 'react';

const WeatherCard = ({ weather }) => {
  if (!weather) return <p style={{ marginTop: '20px' }}>Search a city to see the weather.</p>;

  return (
    <div style={{
      border: '1px solid #ccc',
      padding: '20px',
      borderRadius: '10px',
      textAlign: 'center',
      maxWidth: '300px',
      margin: '20px auto',
      backgroundColor: '#f0f8ff'
    }}>
      <h2>{weather.name}, {weather.sys.country}</h2>
      <p style={{ textTransform: 'capitalize' }}>{weather.weather[0].description}</p>
      <h1>{Math.round(weather.main.temp)}°C</h1>
      <p>Humidity: {weather.main.humidity}%</p>
      <p>Wind: {weather.wind.speed} m/s</p>
    </div>
  );
};

export default WeatherCard;
