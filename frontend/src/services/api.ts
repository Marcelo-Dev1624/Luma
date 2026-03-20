import axios from "axios";
import * as SecureStore from "expo-secure-store";

export const api = axios.create({
  baseURL: "http://192.168.1.111:3000",
});

api.interceptors.request.use(async (config) => {
  const token = await SecureStore.getItemAsync("token");

  console.log("INTERCEPTOR TOKEN:", token);

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});
