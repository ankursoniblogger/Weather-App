import React from 'react';
import { CloudSun, Settings as SettingsIcon } from 'lucide-react';
import { Link } from 'react-router-dom';
import SearchBar from '../common/SearchBar';
import { useDispatch, useSelector } from 'react-redux';
import { toggleUnits } from '../../store/userSlice';

const Navbar = () => {
  const dispatch = useDispatch();
  const { units } = useSelector((state) => state.user);

  return (
    <nav className="sticky top-0 z-50 bg-slate-900/60 backdrop-blur-xl border-b border-white/5 shadow-lg">
      <div className="container mx-auto px-6 h-20 flex items-center justify-between gap-8">
        <Link to="/" className="flex items-center gap-3 flex-shrink-0 group">
          <div className="bg-gradient-to-br from-sky-400 to-indigo-600 p-2.5 rounded-xl shadow-lg shadow-sky-500/20 group-hover:scale-105 transition-transform duration-300">
            <CloudSun className="text-white w-7 h-7" />
          </div>
          <span className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400 hidden sm:block tracking-tight">
            Weather<span className="text-sky-400">ly</span>
          </span>
        </Link>

        <div className="flex-1 max-w-xl">
          <SearchBar />
        </div>

        <div className="flex items-center gap-4">
          <button
            onClick={() => dispatch(toggleUnits())}
            className="flex items-center gap-2 px-3 py-2 rounded-lg bg-slate-800/50 hover:bg-slate-700/50 text-sky-400 font-medium border border-white/5 transition-all text-sm backdrop-blur-md"
          >
            <span className={units === 'metric' ? 'text-white' : 'text-slate-500'}>°C</span>
            <div className="h-4 w-[1px] bg-slate-600"></div>
            <span className={units === 'imperial' ? 'text-white' : 'text-slate-500'}>°F</span>
          </button>
          
          <button className="p-2.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/5 transition-all">
            <SettingsIcon className="w-5 h-5" />
          </button>
          
          <Link to="/login" className="px-5 py-2.5 bg-white text-slate-900 rounded-lg text-sm font-bold shadow-lg shadow-white/5 hover:bg-slate-200 hover:shadow-white/10 transition-all transform hover:-translate-y-0.5">
            Sign In
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
