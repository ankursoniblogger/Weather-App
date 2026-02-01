import React from 'react';
import { Droplets, Wind, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { addFavorite, removeFavorite } from '../../store/userSlice';

const WeatherCard = ({ data, isFavorite = false }) => { // Receiving raw weather data object
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { units } = useSelector(state => state.user);

  if (!data) return null;

  const { name, main, weather, wind } = data;
  const temp = Math.round(main.temp);
  // WeatherAPI returns full URL in icon field (mapped in service)
  // Ensure we handle 'http:' or 'https:' prefix if missing
  const iconUrl = weather[0].icon.startsWith('//') 
    ? `https:${weather[0].icon}` 
    : weather[0].icon;

  const handleCardClick = () => {
    navigate(`/city/${name}`);
  };

  const toggleFavorite = (e) => {
    e.stopPropagation();
    if (isFavorite) {
      dispatch(removeFavorite(name));
    } else {
      dispatch(addFavorite(name));
    }
  };

  return (
    <div 
      onClick={handleCardClick}
      className="glass-panel p-6 relative group cursor-pointer hover:bg-slate-800/50 transition-all duration-300 hover:shadow-glow hover:-translate-y-1"
    >
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="text-2xl font-bold tracking-tight">{name}</h3>
          <p className="text-slate-400 capitalize text-sm">{weather[0].description}</p>
        </div>
        <button 
          onClick={toggleFavorite}
          className={`p-2 rounded-full transition-colors ${isFavorite ? 'text-yellow-400 bg-yellow-400/10' : 'text-slate-500 hover:text-yellow-400 hover:bg-white/5'}`}
        >
          <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
          </svg>
        </button>
      </div>

      <div className="flex items-center justify-between">
        <div className="flex flex-col">
          <span className="text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-br from-white to-slate-400">
            {temp}°{units === 'metric' ? 'C' : 'F'}
          </span>
        </div>
        <div className="relative w-24 h-24 -mr-4 -my-4">
          <img 
            src={iconUrl} 
            alt={weather[0].main} 
            className="w-full h-full object-contain filter drop-shadow-lg"
          />
        </div>
      </div>

      <div className="mt-6 flex items-center gap-6 text-sm text-slate-400">
        <div className="flex items-center gap-1.5">
          <Droplets className="w-4 h-4 text-sky-400" />
          <span>{main.humidity}%</span>
        </div>
        <div className="flex items-center gap-1.5">
          <Wind className="w-4 h-4 text-sky-400" />
          <span>{wind.speed} m/s</span>
        </div>
      </div>
      
      <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity transform translate-x-2 group-hover:translate-x-0">
        <ArrowRight className="w-5 h-5 text-sky-400" />
      </div>
    </div>
  );
};

export default WeatherCard;
