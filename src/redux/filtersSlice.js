import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  location: '',
  equipment: [],
  vehicleType: [],
  isFiltered: false,
};

const filtersSlice = createSlice({
  name: 'filters',
  initialState,
  reducers: {
    setLocation: (state, action) => {
      state.location = action.payload;
    },
    toggleEquipment: (state, action) => {
      const equipment = action.payload;
      const index = state.equipment.indexOf(equipment);
      if (index === -1) {
        state.equipment.push(equipment);
      } else {
        state.equipment.splice(index, 1);
      }
    },
    toggleVehicleType: (state, action) => {
      const vehicleType = action.payload;
      const index = state.vehicleType.indexOf(vehicleType);
      if (index === -1) {
        state.vehicleType = [vehicleType]; // Only one type allowed
      } else {
        state.vehicleType = [];
      }
    },
    clearFilters: state => {
      state.location = '';
      state.equipment = [];
      state.vehicleType = [];
      state.isFiltered = false;
    },
    setFiltered: (state, action) => {
      state.isFiltered = action.payload;
    },
  },
});

export const {
  setLocation,
  toggleEquipment,
  toggleVehicleType,
  clearFilters,
  setFiltered,
} = filtersSlice.actions;

export const selectFilters = state => state.filters;
export const selectLocation = state => state.filters.location;
export const selectEquipment = state => state.filters.equipment;
export const selectVehicleType = state => state.filters.vehicleType;
export const selectIsFiltered = state => state.filters.isFiltered;

export default filtersSlice.reducer;
