import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  user: null,
  isAuthenticated: false,
};

const authSlice = createSlice({
  name: "auth",
  initialState: initialState,
  reducers: {
    setCredential: (state, action) => {
      ((state.user = action.payload), (state.isAuthenticated = true));
    },
    logOut: (state, action) => {
      ((state.user = null), (state.isAuthenticated = false));
    },
  },
});

export const { setCredential, logOut } = authSlice.actions;

export default authSlice.reducer;
