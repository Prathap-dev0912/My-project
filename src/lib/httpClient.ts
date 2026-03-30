import axios from "axios";

// Create an Axios instance
export const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

// Request Interceptor: Attach Token to Requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("accessToken");

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});
// Response Interceptor: Handle Token Expiry & Errors
api.interceptors.response.use(
  (response) => response, // Return response as is if successful
  async (error) => {
    const originalRequest = error.config;

    if (!error.response) {
      console.error("Network error: No response received.");
      return Promise.reject({ message: "Network Error" });
    }

    const { status } = error.response;

    if ((status === 401 || status === 403) && !originalRequest._retry) {
      originalRequest._retry = true;

      try {
        if (typeof window !== "undefined") {
          const refreshToken =
            sessionStorage.getItem("refreshToken") ||
            localStorage.getItem("refreshToken");
          if (!refreshToken) {
            console.error("No refresh token found. Redirecting to login.");
            return handleLogout();
          }

          const { data } = await api.post("/refresh", { refreshToken });

          // Store in the same location it was retrieved from
          const storage = sessionStorage.getItem("sessionId")
            ? sessionStorage
            : localStorage;
          storage.setItem("accessToken", data.data.accessToken);

          // Retry the original request with new token
          originalRequest.headers.Authorization = `Bearer ${data.data.accessToken}`;
          return api(originalRequest);
        }
      } catch (refreshError) {
        return handleLogout();
      }
    }

    return Promise.reject(error);
  },
);

const handleLogout = () => {
  if (typeof window !== "undefined") {
    sessionStorage.removeItem("accessToken");
    sessionStorage.removeItem("refreshToken");
    localStorage.removeItem("accessToken");
    localStorage.removeItem("refreshToken");
    window.location.href = "/auth/signin";
  }
  return Promise.reject({ message: "Session expired. Redirecting to login." });
};

export default api;
