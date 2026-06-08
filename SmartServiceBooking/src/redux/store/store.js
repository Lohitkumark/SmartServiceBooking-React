import { configureStore } from "@reduxjs/toolkit";
import authReducer from "../Slices/authSlice";
import profileReducer from "../Slices/profileSlice";
import categoryReducer from "../Slices/categorySlice";
import serviceReducer from "../Slices/serviceSlice";
import { persistReducer, persistStore } from "redux-persist";
import storage from "redux-persist/lib/storage";

const authPersistConfig = {
  key: "auth",
  storage: storage.default,
};

const persistedAuthReducer = persistReducer(authPersistConfig, authReducer);

export const store = configureStore({
  reducer: {
    auth: persistedAuthReducer,
    profile: profileReducer,
    category: categoryReducer,
    service: serviceReducer,
  },
});

export const persistor = persistStore(store);
