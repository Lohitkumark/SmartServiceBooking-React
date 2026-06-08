import { api } from "../api/Axios";

const loginUser = async (loginData) => {
  const result = await api.post(`/auth/login`, loginData);
  return result;
};

const registerUser = async (registerData) => {
  const result = await api.post("/auth/register", registerData);
  return result;
};

const forgotPassword = async (forgotPasswordData) => {
  const result = await api.patch("/auth/forgotPassword", forgotPasswordData);
  return result;
};

export const authService = {
  loginUser,
  registerUser,
  forgotPassword,
};
