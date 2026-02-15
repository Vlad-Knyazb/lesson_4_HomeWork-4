import React, { useState, useCallback } from 'react'
import { CityInput } from './CityInput'
import { WeatherDisplay } from './WeatherDisplay'
import styles from './WeatherApp.module.scss'


const weatherData = {
  "London": { 
    temp: 15, 
    description: "Cloudy", 
    icon: "☁",
    windSpeed: 12,
    humidity: 75,
    forecast: [
      { day: "Mon", temp: 14, description: "Cloudy", icon: "☁" },
      { day: "Tue", temp: 16, description: "Partly Cloudy", icon: "⛅" },
      { day: "Wed", temp: 15, description: "Rainy", icon: "🌧" },
      { day: "Thu", temp: 13, description: "Cloudy", icon: "☁" },
      { day: "Fri", temp: 14, description: "Cloudy", icon: "☁" }
    ]
  },
  "Paris": { 
    temp: 18, 
    description: "Sunny", 
    icon: "☀",
    windSpeed: 8,
    humidity: 60,
    forecast: [
      { day: "Mon", temp: 18, description: "Sunny", icon: "☀" },
      { day: "Tue", temp: 19, description: "Sunny", icon: "☀" },
      { day: "Wed", temp: 17, description: "Partly Cloudy", icon: "⛅" },
      { day: "Thu", temp: 16, description: "Cloudy", icon: "☁" },
      { day: "Fri", temp: 18, description: "Sunny", icon: "☀" }
    ]
  },
  "Tokyo": { 
    temp: 22, 
    description: "Rainy", 
    icon: "🌧",
    windSpeed: 15,
    humidity: 85,
    forecast: [
      { day: "Mon", temp: 21, description: "Rainy", icon: "🌧" },
      { day: "Tue", temp: 22, description: "Rainy", icon: "🌧" },
      { day: "Wed", temp: 23, description: "Cloudy", icon: "☁" },
      { day: "Thu", temp: 24, description: "Partly Cloudy", icon: "⛅" },
      { day: "Fri", temp: 22, description: "Rainy", icon: "🌧" }
    ]
  },
  "Toronto": { 
    temp: 10, 
    description: "Snowy", 
    icon: "❄",
    windSpeed: 20,
    humidity: 70,
    forecast: [
      { day: "Mon", temp: 9, description: "Snowy", icon: "❄" },
      { day: "Tue", temp: 8, description: "Snowy", icon: "❄" },
      { day: "Wed", temp: 10, description: "Cloudy", icon: "☁" },
      { day: "Thu", temp: 11, description: "Rainy", icon: "🌧" },
      { day: "Fri", temp: 9, description: "Snowy", icon: "❄" }
    ]
  },
  "Moscow": {
    temp: 5,
    description: "Cold",
    icon: "❄",
    windSpeed: 18,
    humidity: 80,
    forecast: [
      { day: "Mon", temp: 4, description: "Snowy", icon: "❄" },
      { day: "Tue", temp: 3, description: "Snowy", icon: "❄" },
      { day: "Wed", temp: 5, description: "Cloudy", icon: "☁" },
      { day: "Thu", temp: 6, description: "Rainy", icon: "🌧" },
      { day: "Fri", temp: 4, description: "Snowy", icon: "❄" }
    ]
  },
  "Dubai": {
    temp: 32,
    description: "Hot",
    icon: "☀",
    windSpeed: 5,
    humidity: 40,
    forecast: [
      { day: "Mon", temp: 33, description: "Sunny", icon: "☀" },
      { day: "Tue", temp: 34, description: "Sunny", icon: "☀" },
      { day: "Wed", temp: 33, description: "Sunny", icon: "☀" },
      { day: "Thu", temp: 32, description: "Sunny", icon: "☀" },
      { day: "Fri", temp: 32, description: "Sunny", icon: "☀" }
    ]
  }
}

export const WeatherApp = () => {
  const [weather, setWeather] = useState(null);
  const [city, setCity] = useState('');
  const [error, setError] = useState(null);

  const handleCityChange = useCallback((cityName) => {
    const normalizedCity = cityName.trim().toLowerCase();
    const foundCity = Object.keys(weatherData).find(
      key => key.toLowerCase() === normalizedCity
    )

    if (foundCity) {
      setWeather(weatherData[foundCity]);
      setCity(foundCity);
      setError(null);
    } else {
      setWeather(null);
      setCity(cityName);
      setError(`City "${cityName}" not found. Try: ${Object.keys(weatherData).join(', ')}`);
    }
  }, [])

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Weather App</h1>
      <CityInput onCityChange={handleCityChange} />
      <WeatherDisplay weather={weather} city={city} error={error} />
    </div>
  )
}