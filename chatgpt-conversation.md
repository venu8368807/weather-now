Recruiter Note

This is a summary of my ChatGPT interaction while building the Weather Now React app.
I asked only for clarifications/doubts, not the full project.

Me: Is this code okay if I want to fetch weather using Open-Meteo API?

import React, { useState } from "react";

function WeatherApp() {
  const [weather, setWeather] = useState(null);
  const [location, setLocation] = useState("");

  const fetchWeather = async () => {
    if (!location) return;

    const [lat, lon] = location.split(",").map(Number);
    const response = await fetch(
      `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true`
    );
    const data = await response.json();
    setWeather(data.current_weather);
  };

  return (
    <div>
      <h1>Weather web App</h1>
      <input
        type="text"
        placeholder="Enter latitude,longitude"
        value={location}
        onChange={(e) => setLocation(e.target.value)}
      />
      <button onClick={fetchWeather}>Get Weather</button>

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


ChatGPT: ✅ Yes, this works for fetching weather data. But your user persona (Jamie) wants to check weather for cities, not lat/lon. You should integrate Open-Meteo’s Geocoding API so users can enter a city name.

Me: Can I also allow users to enter latitude/longitude directly?

ChatGPT: ✅ Yes. You can check if the input contains a comma → treat it as lat/lon. Otherwise, use the Geocoding API for a city name.

Me: Styling is not working when I import ./weather-now.css.

ChatGPT: Make sure:

CSS file is in the same folder as your component.

Use className in JSX, not class.

Check spelling/case (React is case-sensitive).

Restart dev server if needed.

Me: Commands for pushing my project to GitHub?

ChatGPT:

git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/your-username/weather-now.git
git branch -M main
git push -u origin main


✅ That’s all the doubts I clarified while building my Weather Now app.
