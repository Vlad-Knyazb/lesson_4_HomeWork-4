import React from 'react'
import styles from './WeatherDisplay.module.scss'

export const WeatherDisplay = ({ weather, city, error }) => {
  if (error) {
    return (
      <div className={styles.error}>
        <span className={styles.errorIcon}>⚠️</span>
        <p>{error}</p>
      </div>
    )
  }

  if (!weather) {
    return (
      <div className={styles.placeholder}>
        <p>Enter a city name to see the weather</p>
      </div>
    )
  }

  return (
    <div className={styles.weatherCard}>
      <h2 className={styles.cityName}>{city}</h2>
      
      <div className={styles.currentWeather}>
        <div className={styles.mainInfo}>
          <span className={styles.icon}>{weather.icon}</span>
          <span className={styles.temperature}>{weather.temp}°C</span>
        </div>
        
        <p className={styles.description}>{weather.description}</p>
        
        <div className={styles.details}>
          {weather.windSpeed && (
            <div className={styles.detailItem}>
              <span className={styles.detailLabel}>Wind:</span>
              <span className={styles.detailValue}>{weather.windSpeed} km/h</span>
            </div>
          )}
          {weather.humidity && (
            <div className={styles.detailItem}>
              <span className={styles.detailLabel}>Humidity:</span>
              <span className={styles.detailValue}>{weather.humidity}%</span>
            </div>
          )}
        </div>
      </div>

      {weather.forecast && weather.forecast.length > 0 && (
        <div className={styles.forecast}>
          <h3 className={styles.forecastTitle}>5-Day Forecast</h3>
          <div className={styles.forecastList}>
            {weather.forecast.map((day, index) => (
              <div key={index} className={styles.forecastItem}>
                <span className={styles.forecastDay}>{day.day}</span>
                <span className={styles.forecastIcon}>{day.icon}</span>
                <span className={styles.forecastTemp}>{day.temp}°</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}