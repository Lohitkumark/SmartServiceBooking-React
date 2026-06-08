import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  services: [],
  selectedService: null,
  loading: false,
  error: null,
};

const serviceSlice = createSlice({
  name: "serviceSlice",
  initialState,
  reducers: {
    getServices: (state, action) => {
      state.services = action.payload;
    },
    setSelectedService: (state, action) => {
      state.selectedService = action.payload;
    },
    clearSelectedService: (state, action) => {
      state.selectedService = null;
    },
  },
});

export const { getServices, setSelectedService, clearSelectedService } =
  serviceSlice.actions;

export default serviceSlice.reducer;
