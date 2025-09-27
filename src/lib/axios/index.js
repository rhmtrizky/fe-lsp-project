import axios from "axios";

const headers = {
  "Content-Type": "application/json",
};

const instance = axios.create({
  baseURL: process.env.NEXT_PUBLIC_BASE_URL,
  timeout: 5000,
  headers,
});

instance.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    console.error("Response error:", error.response);

    // Jika token expired atau unauthorized, hapus token dan redirect ke login
    if (error.response?.status === 401 && typeof window !== "undefined") {
      // Hapus dari localStorage
      localStorage.removeItem("token");
      localStorage.removeItem("user");

      // Hapus dari cookies
      document.cookie = "token=;expires=Thu, 01 Jan 1970 00:00:00 UTC;path=/;";
      document.cookie = "user=;expires=Thu, 01 Jan 1970 00:00:00 UTC;path=/;";

      // Redirect ke login jika bukan di halaman auth
      const currentPath = window.location.pathname;
      if (!currentPath.includes("/auth/")) {
        window.location.href = "/auth/login";
      }
    }

    return Promise.reject(error);
  }
);

instance.interceptors.request.use(
  (config) => {
    // Tambahkan token ke header jika tersedia
    if (typeof window !== "undefined") {
      const token = localStorage.getItem("token");
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
    }
    return config;
  },
  (error) => {
    console.error("Request error:", error);
    return Promise.reject(error);
  }
);

export default instance;
