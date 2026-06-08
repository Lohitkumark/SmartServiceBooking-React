import axios from "axios";
import React from "react";

const token = JSON.parse(localStorage.getItem("authToken"));

export const api = axios.create({
  baseURL: "https://localhost:7153/api/v1",
  headers: {
    "Content-Type": "application/json",
    Authorization: `Bearer ${token}`,
  },
});

api.interceptors.request.use(
  (config) => {
    const token = JSON.parse(localStorage.getItem("authToken"));

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },

  (error) => {
    return Promise.reject(error);
  },
);

api.interceptors.response.use(
  (response) => response,

  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem("authToken");

      window.location.href = "/login";
    }

    return Promise.reject(error);
  },
);
