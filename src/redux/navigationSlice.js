import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  currentPage: 'home',
  isLoading: false,
};

const navigationSlice = createSlice({
  name: 'navigation',
  initialState,
  reducers: {
    setCurrentPage: (state, action) => {
      state.currentPage = action.payload;
    },
    setLoading: (state, action) => {
      state.isLoading = action.payload;
    },
  },
});

export const { setCurrentPage, setLoading } = navigationSlice.actions;

export const selectCurrentPage = state => state.navigation.currentPage;
export const selectIsLoading = state => state.navigation.isLoading;

export default navigationSlice.reducer;
