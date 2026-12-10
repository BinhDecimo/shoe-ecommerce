import axios from "axios";

const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL ?? "http://localhost:8080",
  headers: {
    Accept: "application/json",
  },
});

apiClient.interceptors.request.use((config) => {
  // Authentication is still mock-based, so there is no access token to attach yet.
  // This interceptor is the single place to add the token when the auth contract is ready.
  return config;
});

apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (axios.isAxiosError(error)) {
      const apiMessage = error.response?.data?.error?.message;
      if (typeof apiMessage === "string") {
        error.message = apiMessage;
      }
    }

    return Promise.reject(error);
  },
);

export default apiClient;
