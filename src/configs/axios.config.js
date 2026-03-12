import axios from "axios";

const instance = axios.create({
  baseURL: import.meta.env.VITE_BACKEND_URL,
  withCredentials: true,
});

const handleRefreshToken = async () => {
  try {
    const res = await instance.post("/api/v1/auth/refresh");
    if (res && res.data?.accessToken) {
      return res.data.accessToken;
    }
    return null;
  } catch (error) {
    console.error("Refresh token failed:", error);
    return null;
  }
};

instance.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("access_token");
    if (token && !config.url.includes("/api/v1/auth/login")) {
      config.headers = config.headers || {};
      config.headers["Authorization"] = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

instance.interceptors.response.use(
  (response) => {
    return response.data || response;
  },
  async (error) => {
    const originalRequest = error.config;

    if (
      error.response &&
      error.response.status === 401 &&
      !originalRequest._retry &&
      !originalRequest.url.includes("/api/v1/auth/refresh")
    ) {
      originalRequest._retry = true;

      const access_token = await handleRefreshToken();

      if (access_token) {
        localStorage.setItem("access_token", access_token);

        originalRequest.headers = originalRequest.headers || {};
        originalRequest.headers["Authorization"] = `Bearer ${access_token}`;

        return instance(originalRequest);
      }
    }

    return Promise.reject(error.response?.data || error);
  }
);

export default instance;