import axios from "axios";

export const api = axios.create({
  baseURL: "https://skillink-production-9dee2620.up.railway.app/api", // رابط الـ Backend
  headers: {
    "Content-Type": "application/json",
    "Accept": "application/json",
  },
});