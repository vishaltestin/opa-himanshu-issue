// src/api/api.ts
import { useAuthStore } from "@/store/authStore";
import axios from "axios";

const instance = axios.create({
  // baseURL: "http://localhost:8000/api",
  baseURL: "https://academy.wwfindia.org/api",
  withCredentials: true, 
});

// instance.interceptors.response.use(
//   (response) => {
//     if (response.data?.error === true &&
//         response.config.url?.includes("/get-user")) {
//       useAuthStore.getState().logout();
//     }

//     return response;
//   },
//   (error) => {
//     const status = error.response?.status;

//     if (status === 401 || status === 419) {
//       useAuthStore.getState().logout();
//     }

//     return Promise.reject(error);
//   }
// );

export default instance;
