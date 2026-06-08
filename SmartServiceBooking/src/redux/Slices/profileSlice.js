import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  profile: null,
  addresses: null,
};

const profileSlice = createSlice({
  name: "profile",
  initialState,
  reducers: {
    setProfile: (state, action) => {
      state.profile = action.payload;
    },
    setAddresses: (state, action) => {
      console.log(action.payload);

      state.addresses = action.payload;
    },
  },
});

export const { setProfile, setAddresses } = profileSlice.actions;

export default profileSlice.reducer;
