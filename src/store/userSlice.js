import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  favorites: [], // Array of city names
  units: 'metric', // 'metric' (C) or 'imperial' (F)
  isAuthenticated: false,
  userProfile: null,
};

const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    addFavorite: (state, action) => {
      if (!state.favorites.includes(action.payload)) {
        state.favorites.push(action.payload);
      }
    },
    removeFavorite: (state, action) => {
      state.favorites = state.favorites.filter(city => city !== action.payload);
    },
    toggleUnits: (state) => {
      state.units = state.units === 'metric' ? 'imperial' : 'metric';
    },
    setUser: (state, action) => {
      state.userProfile = action.payload;
      state.isAuthenticated = !!action.payload;
    },
  },
});

export const { addFavorite, removeFavorite, toggleUnits, setUser } = userSlice.actions;
export default userSlice.reducer;
