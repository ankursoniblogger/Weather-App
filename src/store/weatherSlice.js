import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { weatherService } from '../services/weatherService';

// Placeholder for API call
export const fetchWeather = createAsyncThunk(
  'weather/fetchWeather',
  async (city, { rejectWithValue }) => {
    try {
      const response = await weatherService.getCurrentWeather(city);
      return response;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const fetchForecast = createAsyncThunk(
  'weather/fetchForecast',
  async (city, { rejectWithValue }) => {
    try {
      // Use coordinate based forecast if available in state, otherwise search by city (Service update needed) 
      // Current design assumes forecast by city name, but API is lat/lon standard usually. 
      // OpenWeather 5 day forecase also supports 'q=city'. Let's update service to match or handle here.
      
      const response = await weatherService.getForecast(city);
      return response;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

const initialState = {
  currentWeather: null,
  forecast: [],
  loading: false,
  error: null,
  lastUpdated: null,
};

const weatherSlice = createSlice({
  name: 'weather',
  initialState,
  reducers: {
    clearWeather: (state) => {
      state.currentWeather = null;
      state.forecast = [];
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchWeather.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchWeather.fulfilled, (state, action) => {
        state.loading = false;
        state.currentWeather = action.payload;
        state.lastUpdated = Date.now();
      })
      .addCase(fetchWeather.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(fetchForecast.fulfilled, (state, action) => {
        state.forecast = action.payload;
      });
  },
});

export const { clearWeather } = weatherSlice.actions;
export default weatherSlice.reducer;
