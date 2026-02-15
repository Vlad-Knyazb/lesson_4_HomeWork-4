import React, { useState, useEffect } from 'react'
import { useDebounce } from '../hooks/useDebounce'
import styles from './CityInput.module.scss'

export const CityInput = ({ onCityChange }) => {
  const [inputValue, setInputValue] = useState('')
  const debouncedCity = useDebounce(inputValue, 500)

  useEffect(() => {
    if (debouncedCity.trim()) {
      onCityChange(debouncedCity)
    }
  }, [debouncedCity, onCityChange])

  const handleInputChange = (e) => {
    setInputValue(e.target.value)
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    if (inputValue.trim()) {
      onCityChange(inputValue)
    }
  }

  return (
    <form onSubmit={handleSubmit} className={styles.form}>
      <input
        type="text"
        value={inputValue}
        onChange={handleInputChange}
        placeholder="Enter city name..."
        className={styles.input}
        autoFocus
      />
      <button type="submit" className={styles.button}>
        Search
      </button>
    </form>
  )
}