import axios from "axios";

const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || "", // Fallback to relative path if not set
  headers: {
    "Content-Type": "application/json",
  },
});

// Add interceptors if needed for auth tokens later
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    return Promise.reject(error);
  },
);

export default apiClient;
