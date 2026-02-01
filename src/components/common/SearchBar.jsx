import React, { useState, useEffect, useRef } from 'react';
import { Search } from 'lucide-react';
import { useDispatch } from 'react-redux';
import { fetchWeather } from '../../store/weatherSlice';

const SearchBar = () => {
  const [query, setQuery] = useState('');
  const dispatch = useDispatch();
  const inputRef = useRef(null);

  const handleSearch = (e) => {
    e.preventDefault();
    if (query.trim()) {
      dispatch(fetchWeather(query));
      setQuery('');
    }
  };

  return (
    <form onSubmit={handleSearch} className="relative w-full max-w-md">
      <div className="relative flex items-center">
        <Search className="absolute left-3 text-gray-400 w-5 h-5" />
        <input
          ref={inputRef}
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search city..."
          className="w-full bg-slate-800 text-white pl-10 pr-4 py-2 rounded-full border border-slate-700 focus:outline-none focus:border-sky-500 focus:ring-1 focus:ring-sky-500 transition-all placeholder-slate-500"
        />
        <button 
          type="submit" 
          className="absolute right-2 bg-sky-600 hover:bg-sky-500 text-white rounded-full p-1.5 transition-colors"
        >
          <Search className="w-4 h-4" />
        </button>
      </div>
      {/* Autocomplete dropdown to be added later */}
    </form>
  );
};

export default SearchBar;
