import React from 'react';
import { useDispatch } from 'react-redux';
import { setUser } from '../store/userSlice';
import { useNavigate } from 'react-router-dom';
import { CloudSun } from 'lucide-react';

const Login = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleGoogleLogin = () => {
    // Simulate Google Login for demo
    const mockUser = {
      uid: '12345',
      displayName: 'Demo User',
      email: 'user@example.com',
      photoURL: 'https://ui-avatars.com/api/?name=Demo+User&background=0D8ABC&color=fff'
    };
    
    // In real app: signInWithPopup(auth, provider)...
    
    dispatch(setUser(mockUser));
    navigate('/');
  };

  return (
    <div className="min-h-[80vh] flex flex-col items-center justify-center p-4">
      <div className="glass-panel p-8 max-w-md w-full text-center space-y-6">
        <div className="flex justify-center">
          <div className="bg-gradient-to-br from-sky-400 to-indigo-500 p-4 rounded-2xl shadow-glow">
            <CloudSun className="text-white w-12 h-12" />
          </div>
        </div>
        
        <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-sky-400 to-white">
          Welcome to Weatherly
        </h1>
        
        <p className="text-slate-400">
          Sign in to save your favorite cities and sync your preferences across devices.
        </p>

        <button
          onClick={handleGoogleLogin}
          className="w-full flex items-center justify-center gap-3 bg-white text-slate-900 font-semibold py-3 px-6 rounded-lg hover:bg-slate-100 transition-colors shadow-lg"
        >
          <img 
            src="https://www.google.com/favicon.ico" 
            alt="Google" 
            className="w-5 h-5"
          />
          Continue with Google
        </button>
        
        <p className="text-xs text-slate-500 mt-4">
          By continuing, you agree to our Terms of Service and Privacy Policy.
        </p>
      </div>
    </div>
  );
};

export default Login;
