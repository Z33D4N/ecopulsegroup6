import React, { createContext, useContext, useState, useEffect } from 'react';
import { fetchWeatherData } from './services/api';
import EnvironmentalChart from './components/Charts/EnvironmentalChart';

// Context
const AppContext = createContext();

const useAppContext = () => useContext(AppContext);

// Provider
const AppProvider = ({ children }) => {
  // Dark mode from localStorage
  const storedTheme = localStorage.getItem('ecopulse-theme');
  const [darkMode, setDarkMode] = useState(storedTheme ? storedTheme === 'dark' : true);
  const [weatherData, setWeatherData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [selectedCity, setSelectedCity] = useState('London');
  const [filterMetric, setFilterMetric] = useState('temperature');
  const [favorites, setFavorites] = useState(function() {
    const saved = localStorage.getItem('ecopulse-favorites');
    return saved ? JSON.parse(saved) : ['London', 'Tokyo', 'New York'];
  });

  // Persist dark mode
  useEffect(function() {
    localStorage.setItem('ecopulse-theme', darkMode ? 'dark' : 'light');
  }, [darkMode]);

  // Persist favorites
  useEffect(function() {
    localStorage.setItem('ecopulse-favorites', JSON.stringify(favorites));
  }, [favorites]);

  const toggleDarkMode = function() {
    setDarkMode(!darkMode);
  };

  const addFavorite = function(city) {
    if (!favorites.includes(city)) {
      setFavorites([...favorites, city]);
    }
  };

  const removeFavorite = function(city) {
    setFavorites(favorites.filter(function(c) { return c !== city; }));
  };

  const getWeather = async function(city) {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchWeatherData(city);
      setWeatherData(data);
      setSelectedCity(city);
    } catch (err) {
      setError(err.message);
      setWeatherData(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(function() {
    getWeather('London');
  }, []);

  return (
    <AppContext.Provider value={{
      darkMode, toggleDarkMode,
      weatherData, loading, error,
      selectedCity, getWeather,
      filterMetric, setFilterMetric,
      favorites, addFavorite, removeFavorite
    }}>
      {children}
    </AppContext.Provider>
  );
};

// SearchBar Component
const SearchBar = function() {
  const [input, setInput] = useState('');
  const { getWeather } = useAppContext();
  const handleSubmit = function(e) {
    e.preventDefault();
    if (input.trim()) {
      getWeather(input.trim());
      setInput('');
    }
  };
  return (
    <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-2">
      <input
        type="text"
        value={input}
        onChange={function(e) { setInput(e.target.value); }}
        placeholder="Search city (e.g., Berlin, Tokyo)..."
        className="flex-1 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-700 dark:bg-gray-800 dark:border-gray-600"
      />
      <button type="submit" className="px-6 py-2 bg-green-700 text-white rounded-lg hover:bg-green-800 transition-colors">
        Search
      </button>
    </form>
  );
};

// Theme Toggle
const ThemeToggle = function() {
  const { darkMode, toggleDarkMode } = useAppContext();
  
  // Apply dark/light class to the <html> element
  React.useEffect(() => {
    const html = document.documentElement;
    if (darkMode) {
      html.classList.add('dark');
      html.classList.remove('light');
    } else {
      html.classList.add('light');
      html.classList.remove('dark');
    }
  }, [darkMode]);
  
  return (
    <button
      onClick={toggleDarkMode}
      className="p-2 rounded-lg bg-gray-200 dark:bg-gray-700 transition-colors text-2xl"
      aria-label="Toggle dark mode"
    >
      {darkMode ? '☀️' : '🌙'}
    </button>
  );
};

// Filter Buttons
const FilterButtons = function() {
  const { filterMetric, setFilterMetric } = useAppContext();
  const buttons = [
    { id: 'temperature', label: '🌡️ Temperature' },
    { id: 'humidity', label: '💧 Humidity' },
    { id: 'aqi', label: '🌫️ Air Quality' }
  ];
  return (
    <div  className="flex flex-wrap gap-3 mb-6">
      {buttons.map(function(btn) {
        const isActive = filterMetric === btn.id;
        return (
          <button
            key={btn.id}
            onClick={function() { setFilterMetric(btn.id); }}
            className={'px-4 py-2 rounded-lg transition-colors ' + (isActive ? 'bg-green-700 text-white' : 'bg-gray-200 dark:bg-gray-700')}
          >
            {btn.label}
          </button>
        );
      })}
    </div>
  );
};

// Main Dashboard Content
const DashboardContent = function() {
  const { darkMode, weatherData, loading, error, selectedCity, getWeather, filterMetric, favorites, addFavorite, removeFavorite } = useAppContext();
  const themeClass = darkMode ? 'dark' : 'light';
  const current = weatherData && weatherData.current;
  const isFavorite = favorites.includes(selectedCity);

  return (
    <div className={'min-h-screen ' + themeClass}>
      <div className="container mx-auto px-4 py-6 max-w-7xl">
        {/* Header */}
        <header className="flex justify-between items-center mb-8 pb-4 border-b">
          <div>
            <h1 className="text-3xl font-bold text-green-700">🌿 EcoPulse</h1>
            <p className="text-gray-600 dark:text-gray-400">Sustainability Dashboard</p>
          </div>
          <ThemeToggle />
        </header>

        {/* Search */}
        <section className="mb-8">
          <SearchBar />
        </section>

        {/* Current Weather Card */}
        {current && (
          <section className="mb-8">
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
              <div className="flex justify-between items-start flex-wrap gap-4">
                <div>
                  <h2 className="text-2xl font-bold">{current.name}</h2>
                  <p className="text-gray-600 dark:text-gray-400 capitalize">{current.weather[0].description}</p>
                </div>
                <button
                  onClick={function() {
                    if (isFavorite) removeFavorite(selectedCity);
                    else addFavorite(selectedCity);
                  }}
                  className="text-3xl"
                >
                  {isFavorite ? '⭐' : '☆'}
                </button>
              </div>
              <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-4">
                <div>
                  <p className="text-gray-500 dark:text-gray-400">Temperature</p>
                  <p className="text-3xl font-bold">{Math.round(current.main.temp)}°C</p>
                </div>
                <div>
                  <p className="text-gray-500 dark:text-gray-400">Humidity</p>
                  <p className="text-3xl font-bold">{current.main.humidity}%</p>
                </div>
                <div>
                  <p className="text-gray-500 dark:text-gray-400">Pressure</p>
                  <p className="text-3xl font-bold">{current.main.pressure} hPa</p>
                </div>
                <div>
                  <p className="text-gray-500 dark:text-gray-400">Wind Speed</p>
                  <p className="text-3xl font-bold">{current.wind.speed} m/s</p>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* Error Display */}
        {error && (
          <div className="mb-6 bg-red-100 dark:bg-red-900 border border-red-400 text-red-700 dark:text-red-200 px-4 py-3 rounded-lg">
            {error}
          </div>
        )}

        {/* Loading */}
        {loading && (
          <div className="text-center py-8 text-gray-600 dark:text-gray-400">Loading data...</div>
        )}

        {/* Filter & Chart */}
        {weatherData && (
          <section className="mb-8">
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
              <h3 className="text-xl font-bold mb-4">Environmental Trends</h3>
              <FilterButtons />
              <EnvironmentalChart data={weatherData} metric={filterMetric} />
            </div>
          </section>
        )}

        {/* Favorites */}
        <section>
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
            <h3 className="text-xl font-bold mb-4">⭐ Favorite Cities</h3>
            <div className="flex flex-wrap gap-2">
              {favorites.map(function(city) {
                return (
                  <button
                    key={city}
                    onClick={function() { getWeather(city); }}
                    className="px-4 py-2 bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-white rounded-lg hover:bg-green-700 hover:text-white transition-colors"
                  >
                    {city}
                  </button>
                );
              })}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

// Main App
function App() {
  return (
    <AppProvider>
      <DashboardContent />
    </AppProvider>
  );
}

export default App;