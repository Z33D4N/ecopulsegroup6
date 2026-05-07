import axios from 'axios';

const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;
const BASE_URL = 'https://api.openweathermap.org/data/2.5';

export const fetchWeatherData = async (city) => {
  try {
    const currentRes = await axios.get(BASE_URL + '/weather', {
      params: { q: city, appid: API_KEY, units: 'metric' }
    });
    const forecastRes = await axios.get(BASE_URL + '/forecast', {
      params: { q: city, appid: API_KEY, units: 'metric', cnt: 7 }
    });
    return { current: currentRes.data, forecast: forecastRes.data };
  } catch (error) {
    if (error.response && error.response.status === 404) {
      throw new Error('City "' + city + '" not found');
    }
    throw new Error('Network error. Check your connection or API key.');
  }
};