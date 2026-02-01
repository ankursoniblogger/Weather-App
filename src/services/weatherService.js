import axios from 'axios';

const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;
const BASE_URL = 'https://api.weatherapi.com/v1';

const apiClient = axios.create({
  baseURL: BASE_URL,
  params: {
    key: API_KEY, // WeatherAPI uses 'key', not 'appid'
  },
});

// Helper to map WeatherAPI response to our App's expected structure (OpenWeatherMap style)
const mapCurrentWeather = (data) => {
  return {
    id: Date.now(),
    name: data.location.name,
    main: {
      temp: data.current.temp_c,
      humidity: data.current.humidity,
      pressure: data.current.pressure_mb,
      feels_like: data.current.feelslike_c,
    },
    weather: [{
      main: data.current.condition.text,
      description: data.current.condition.text,
      icon: data.current.condition.icon // Full URL provided by WeatherAPI
    }],
    wind: {
      speed: data.current.wind_kph / 3.6 // Convert kph to m/s to match previous unit expectation roughly
    },
    dt: data.location.localtime_epoch
  };
};

const mapForecast = (data) => {
  // Map each day to a clean structure including hourly data
  return data.forecast.forecastday.map(day => ({
    date: day.date,
    day: {
      avgtemp_c: day.day.avgtemp_c,
      maxtemp_c: day.day.maxtemp_c,
      mintemp_c: day.day.mintemp_c,
      condition: {
        text: day.day.condition.text,
        icon: day.day.condition.icon
      }
    },
    hour: day.hour.map(h => ({
      time: h.time,
      temp_c: h.temp_c,
      condition: h.condition // keep simplified
    }))
  }));
};

export const weatherService = {
  getCurrentWeather: async (city) => {
    if (!API_KEY) {
      console.warn('No API Key found.');
    }
    const response = await apiClient.get('/current.json', {
      params: { q: city },
    });
    return mapCurrentWeather(response.data);
  },

  getForecast: async (city) => {
    const response = await apiClient.get('/forecast.json', {
      params: { 
        q: city,
        days: 5 // Fetch 5 days
      },
    });
    // This needs to return the list structure expected by the slice
    // The slice expects 'response.list', so we should return the mapped array directly
    // but the slice currently does "return response.list". 
    // Let's return the whole object structure the slice expects if we can, OR update the slice.
    // Easier to update the slice to direct return the result of this function.
    
    return mapForecast(response.data); 
  },
};
