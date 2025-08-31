import axios, { type AxiosInstance, AxiosHeaders } from 'axios';

const baseURL=import.meta.env.VITE_API_BASE_URL;

const http: AxiosInstance = axios.create({
  baseURL,
  timeout: 5000
});

http.interceptors.request.use(
  (config) => {
    if (!config.headers) {
      config.headers = new AxiosHeaders();
    }
    return config;
  },
  (error) => Promise.reject(error)
);

http.interceptors.response.use(
  (response) => response,
  (error) => Promise.reject(error) // 统一让组件处理错误
);

export default http;
