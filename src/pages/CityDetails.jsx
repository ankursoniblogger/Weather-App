import React, { useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Thermometer, Wind, Droplets, Gauge, Eye } from 'lucide-react';
import { useSelector, useDispatch } from 'react-redux';
import { fetchForecast, fetchWeather } from '../store/weatherSlice';
import ChartsContainer from '../components/features/ChartsContainer';
import WeatherCard from '../components/common/WeatherCard';

const CityDetails = () => {
  const { cityName } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { currentWeather, forecast, loading } = useSelector((state) => state.weather);

  useEffect(() => {
    if (cityName) {
      // Ideally check if current weather matches city, if not fetch
      if (!currentWeather || currentWeather.name !== cityName) {
        dispatch(fetchWeather(cityName));
      }
      dispatch(fetchForecast(cityName));
    }
  }, [cityName, dispatch, currentWeather]);

  if (loading || !currentWeather) {
    return <div className="p-10 text-center text-slate-400">Loading details...</div>;
  }

  // Format forecast data for chart
  // Format forecast data for chart (Using first day's hourly data)
  const chartData = forecast.length > 0 
    ? forecast[0].hour.map(item => ({
        time: item.time.split(' ')[1], // Extract "12:00" from "2024-02-01 12:00"
        temp: Math.round(item.temp_c),
      }))
    : [];

  return (
    <div className="animate-fade-in space-y-6">
      <button 
        onClick={() => navigate(-1)} 
        className="flex items-center gap-2 text-slate-400 hover:text-white transition-colors mb-4"
      >
        <ArrowLeft className="w-5 h-5" /> Back to Dashboard
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Weather Summary */}
        <div className="lg:col-span-1">
          <WeatherCard data={currentWeather} />
          
          <div className="mt-6 glass-panel p-6 space-y-4">
             <h3 className="font-semibold text-slate-300">Detailed Metrics</h3>
             <div className="grid grid-cols-2 gap-4">
                <div className="flex flex-col gap-1 p-3 rounded-lg bg-slate-800/50">
                   <div className="flex items-center gap-2 text-slate-400 text-sm"><Thermometer className="w-4 h-4"/> Feels Like</div>
                   <span className="text-xl font-bold">{Math.round(currentWeather.main.feels_like)}°</span>
                </div>
                <div className="flex flex-col gap-1 p-3 rounded-lg bg-slate-800/50">
                   <div className="flex items-center gap-2 text-slate-400 text-sm"><Gauge className="w-4 h-4"/> Pressure</div>
                   <span className="text-xl font-bold">{currentWeather.main.pressure} hPa</span>
                </div>
                {/* Visibility/UV are not in current simplified mapper, using static or available data */}
                <div className="flex flex-col gap-1 p-3 rounded-lg bg-slate-800/50">
                   <div className="flex items-center gap-2 text-slate-400 text-sm"><Eye className="w-4 h-4"/> Visibility</div>
                   <span className="text-xl font-bold">-- km</span>
                </div>
                <div className="flex flex-col gap-1 p-3 rounded-lg bg-slate-800/50">
                   <div className="flex items-center gap-2 text-slate-400 text-sm"><Droplets className="w-4 h-4"/> Humidity</div>
                   <span className="text-xl font-bold">{currentWeather.main.humidity}%</span>
                </div>
             </div>
          </div>
        </div>

        {/* Charts and Forecast */}
        <div className="lg:col-span-2 space-y-6">
          <div className="glass-panel p-6">
            <h3 className="font-semibold text-slate-300 mb-4">Temperature Trend (Today)</h3>
            <ChartsContainer data={chartData} />
          </div>

          <div className="glass-panel p-6">
            <h3 className="font-semibold text-slate-300 mb-4">5-Day Forecast</h3>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
              {forecast.map((day, i) => (
                <div key={i} className="flex flex-col items-center p-3 rounded-lg bg-slate-800/30 font-medium">
                  <span className="text-slate-400 text-sm">
                    {new Date(day.date).toLocaleDateString('en-US', { weekday: 'short' })}
                  </span>
                  <img 
                    src={day.day.condition.icon.startsWith('//') ? `https:${day.day.condition.icon}` : day.day.condition.icon} 
                    className="w-12 h-12 my-2" 
                    alt="icon"
                  />
                  <div className="flex gap-2">
                     <span className="text-white font-bold">{Math.round(day.day.maxtemp_c)}°</span>
                     <span className="text-slate-500">{Math.round(day.day.mintemp_c)}°</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CityDetails;
