import axios from "axios";

const rawBaseUrl = import.meta.env.VITE_BACKEND_BASE_URL || "http://localhost:8080";
export const backendBaseUrl = rawBaseUrl.replace(/\/$/, "");

export const backend = axios.create({
  baseURL: backendBaseUrl,
});
