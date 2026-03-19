import React, { useState, useEffect } from 'react';
import { 
  WiHumidity, 
  WiCloud, 
  WiStrongWind,
  WiThermometer,
  WiSunrise,
  WiSunset
} from 'react-icons/wi';
import { FiSearch, FiMapPin } from 'react-icons/fi';
import './App.css';

function App() {
  const [weatherData, setWeatherData] = useState({
    city: 'Dakar',
    country: 'SN', // SN pour Sénégal
    temperature: 22,
    feelsLike: 23,
    description: 'Ciel Dégagé',
    humidity: 76,
    clouds: 0,
    windSpeed: 4,
    sunrise: '06:30',
    sunset: '19:15'
  });

  const [searchCity, setSearchCity] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Base de données simulée des villes avec leurs pays
  const citiesDatabase = {
    'dakar': { country: 'SN', name: 'Dakar' },
    'paris': { country: 'FR', name: 'Paris' },
    'londres': { country: 'UK', name: 'Londres' },
    'new york': { country: 'US', name: 'New York' },
    'tokyo': { country: 'JP', name: 'Tokyo' },
    'berlin': { country: 'DE', name: 'Berlin' },
    'madrid': { country: 'ES', name: 'Madrid' },
    'rome': { country: 'IT', name: 'Rome' },
    'moscou': { country: 'RU', name: 'Moscou' },
    'beijing': { country: 'CN', name: 'Beijing' },
    'thies': { country: 'SN', name: 'Thiès' },
    'saint-louis': { country: 'SN', name: 'Saint-Louis' },
    'kaolack': { country: 'SN', name: 'Kaolack' },
    'ziguinchor': { country: 'SN', name: 'Ziguinchor' }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchCity.trim()) {
      setLoading(true);
      setError('');
      
      // Simuler une recherche API
      setTimeout(() => {
        const searchTerm = searchCity.toLowerCase().trim();
        const foundCity = citiesDatabase[searchTerm];
        
        if (foundCity) {
          setWeatherData(prev => ({
            ...prev,
            city: foundCity.name,
            country: foundCity.country,
            // Simuler différentes données selon la ville
            temperature: foundCity.country === 'SN' ? 32 : 22,
            feelsLike: foundCity.country === 'SN' ? 34 : 23,
            description: foundCity.country === 'SN' ? 'Ensoleillé' : 'Ciel Dégagé',
            humidity: foundCity.country === 'SN' ? 65 : 76,
          }));
        } else {
          setError('Ville non trouvée');
        }
        
        setLoading(false);
        setSearchCity('');
      }, 800);
    }
  };

  return (
    <div className="app">
      <div className="weather-container">
        {/* Barre de recherche */}
        <div className="search-section">
          <form onSubmit={handleSearch} className="search-form">
            <FiSearch className="search-icon" />
            <input
              type="text"
              placeholder="Rechercher une ville..."
              value={searchCity}
              onChange={(e) => setSearchCity(e.target.value)}
              className="search-input"
            />
          </form>
        </div>

        {/* Message d'erreur */}
        {error && <div className="error-message">{error}</div>}

        {/* Carte météo principale */}
        <div className="weather-card">
          {/* En-tête avec localisation */}
          <div className="location-header">
            <FiMapPin className="location-icon" />
            <h1 className="city-name">
              {weatherData.city}
              {weatherData.country && `, ${weatherData.country}`}
            </h1>
          </div>

          {/* Température principale */}
          <div className="main-weather">
            <div className="temperature-display">
              <span className="temperature">
                {weatherData.temperature}
              </span>
              <span className="temp-unit">°C</span>
            </div>
            
            <div className="weather-description">
              <div className="weather-icon">
                {weatherData.description === 'Ensoleillé' ? '☀️' : '⛅'}
              </div>
              <p className="description">{weatherData.description}</p>
            </div>
          </div>

          {/* Grille des détails météo - Layout modifié pour correspondre à la capture */}
          <div className="weather-details-simple">
            {/* Ressenti */}
            <div className="detail-row">
              <span className="detail-label">Ressenti</span>
              <span className="detail-value">{weatherData.feelsLike}°</span>
            </div>

            {/* Humidité */}
            <div className="detail-row">
              <span className="detail-label">Humidité</span>
              <span className="detail-value">{weatherData.humidity}%</span>
            </div>

            {/* Nuageux */}
            <div className="detail-row">
              <span className="detail-label">Nuageux</span>
              <span className="detail-value">{weatherData.clouds}%</span>
            </div>

            {/* Vent */}
            <div className="detail-row">
              <span className="detail-label">Vent</span>
              <span className="detail-value">{weatherData.windSpeed} m/s</span>
            </div>
          </div>

          {/* Informations Lever/Coucher */}
          <div className="sun-info-simple">
            <div className="sun-item">
              <WiSunrise className="sun-icon sunrise" />
              <span>Lever: {weatherData.sunrise}</span>
            </div>
            <div className="sun-item">
              <WiSunset className="sun-icon sunset" />
              <span>Coucher: {weatherData.sunset}</span>
            </div>
          </div>

          {/* Loading overlay */}
          {loading && (
            <div className="loading-overlay">
              <div className="spinner"></div>
            </div>
          )}
        </div>

        {/* Suggestions de villes */}
        <div className="city-suggestions">
          <h3>Villes populaires</h3>
          <div className="suggestion-chips">
            {Object.entries(citiesDatabase).slice(0, 5).map(([key, city]) => (
              <button 
                key={key}
                className="city-chip"
                onClick={() => {
                  setWeatherData(prev => ({
                    ...prev,
                    city: city.name,
                    country: city.country
                  }));
                }}
              >
                {city.name}, {city.country}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;