import React, { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Loader2 } from 'lucide-react';
import WeatherCard from '../components/common/WeatherCard';
import { fetchWeather } from '../store/weatherSlice';

const Dashboard = () => {
  const { currentWeather, loading, error } = useSelector((state) => state.weather);
  const { favorites } = useSelector((state) => state.user);
  const dispatch = useDispatch();

  // Poll for data every 60 seconds
  useEffect(() => {
    if (currentWeather) {
      const interval = setInterval(() => {
        dispatch(fetchWeather(currentWeather.name));
      }, 60000);
      return () => clearInterval(interval);
    }
  }, [currentWeather, dispatch]);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <Loader2 className="w-10 h-10 text-sky-500 animate-spin" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-500/10 border border-red-500/20 text-red-500 p-4 rounded-lg text-center max-w-md mx-auto mt-10">
        {error}
      </div>
    );
  }

  return (
    <div className="space-y-10 max-w-6xl mx-auto">
      {/* Current Search Result */}
      {currentWeather && (
        <section className="animate-fade-in-up">
          <h2 className="text-xl font-semibold mb-6 text-slate-200 border-l-4 border-sky-400 pl-3">
             Current Overview
          </h2>
          <div className="max-w-md">
             <WeatherCard data={currentWeather} isFavorite={favorites.includes(currentWeather.name)} />
          </div>
        </section>
      )}

      {/* Favorites Section */}
      <section className="animate-fade-in-up delay-100">
        <h2 className="text-xl font-semibold mb-6 text-slate-200 border-l-4 border-indigo-500 pl-3">
           Favorites
        </h2>
        {favorites.length === 0 ? (
          <div className="glass-panel p-10 text-center text-slate-400 border-dashed border-2 border-slate-700">
            <p>No favorites added yet.</p>
            <p className="text-sm mt-2">Search for a city and click the star icon to pin it here.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
             {favorites.map(city => (
               <div key={city} className="transform transition-all hover:scale-105">
                 {/* Logic to fetch/show simplified card would go here */}
                 {/* For now, just showing a placeholder or we need to persist data */}
                  <div className="glass-panel p-6 flex justify-between items-center">
                    <span className="text-lg font-bold">{city}</span>
                    <span className="text-slate-400 text-sm">Stored</span>
                  </div>
               </div>
             ))}
          </div>
        )}
      </section>
    </div>
  );
};

export default Dashboard;
