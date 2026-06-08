import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  categories: [],
  selectedCategory: null,
  loading: false,
  error: null,
};

const categorySlice = createSlice({
  name: "categorySlice",
  initialState,
  reducers: {
    getCategories: (state, action) => {
      state.categories = action.payload;
    },
    setSelectedCategory: (state, action) => {
      state.selectedCategory = action.payload;
    },
    clearSelectedCategory: (state, action) => {
      state.selectedCategory = null;
    },
  },
});

export const { getCategories, setSelectedCategory, clearSelectedCategory } =
  categorySlice.actions;

export default categorySlice.reducer;
