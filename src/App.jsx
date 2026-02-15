import React from 'react'
import { WeatherApp } from './components/WeatherApp'
import styles from './App.module.scss'

function App() {
  return (
    <div className={styles.app}>
      <WeatherApp />
    </div>
  )
}

export default App