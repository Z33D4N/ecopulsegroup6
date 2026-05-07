// Add fetch function to context
const fetchWeatherData = async (city) => {
  setLoading(true);
  setError(null);
  try {
    const data = await fetchWeatherAPI(city);
    setWeatherData(data);
    return data;
  } catch (err) {
    setError(err.message);
    setWeatherData(null);
    throw err;
  } finally {
    setLoading(false);
  }
};

// Add to the value object
return (
  <AppContext.Provider value={{
    darkMode, toggleDarkMode,
    weatherData, setWeatherData,
    loading, setLoading,
    error, setError,
    selectedCity, setSelectedCity,
    filterMetric, setFilterMetric,
    favorites, addFavorite, removeFavorite,
    fetchWeatherData, // Add this line
  }}>
    {children}
  </AppContext.Provider>
);