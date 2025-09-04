import React, { useState } from "react";
import "./weather-now.css";

function WeatherApp() {
  const [weather, setWeather] = useState(null);
  const [location, setLocation] = useState("");
  const [error, setError] = useState("");

  const fetchWeather = async () => {
    if (!location) return;

    try {
      let latitude, longitude;

      // Case 1: Check if user entered "lat,lon"
      if (location.includes(",")) {
        const [lat, lon] = location.split(",").map((val) => val.trim());
        latitude = parseFloat(lat);
        longitude = parseFloat(lon);

        if (isNaN(latitude) || isNaN(longitude)) {
          setError("Invalid latitude/longitude.");
          setWeather(null);
          return;
        }
      } else {
        // Case 2: Assume it's a city name → use geocoding API
        const geoResponse = await fetch(
          `https://geocoding-api.open-meteo.com/v1/search?name=${location}`
        );
        const geoData = await geoResponse.json();

        if (!geoData.results || geoData.results.length === 0) {
          setError("City not found. Try another.");
          setWeather(null);
          return;
        }

        latitude = geoData.results[0].latitude;
        longitude = geoData.results[0].longitude;
      }

      // Fetch weather data using final coordinates
      const weatherResponse = await fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`
      );
      const weatherData = await weatherResponse.json();

      setWeather(weatherData.current_weather);
      setError("");
    } catch (err) {
      setError("Failed to fetch weather. Try again later.");
      setWeather(null);
    }
  };

  return (
    <div>
      <h1>Weather Now</h1>
      <input
        type="text"
        placeholder="Enter city or latitude,longitude"
        value={location}
        onChange={(e) => setLocation(e.target.value)}
      />
      <button onClick={fetchWeather}>Get Weather</button>

      {error && <p style={{ color: "red" }}>{error}</p>}

      {weather && (
        <div>
          <h2>Current Weather</h2>
          <p>Temperature: {weather.temperature}°C</p>
          <p>Wind Speed: {weather.windspeed} km/h</p>
          <p>Wind Direction: {weather.winddirection}°</p>
        </div>
      )}
    </div>
  );
}

export default WeatherApp;
