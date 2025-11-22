import axios from "axios";

const API = axios.create({
  baseURL: "http://127.0.0.1:5000",
});

// Add JWT token to every request
API.interceptors.request.use(
  (config) => {
    const token = sessionStorage.getItem("jwtToken");
    if (token) {
      config.headers.Authorization = token;
      config.headers["Content-Type"] = "application/json";
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Wrappers
export const getData = (url) => API.get(url);

export const postData = (url, payload) => API.post(url, payload);

export const putData = (url, payload) => API.put(url, payload);

export const deleteData = (url) => API.delete(url);

export default API;
