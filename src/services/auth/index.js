import axiosInstance from "../../lib/axios";

export const register = async (userData) => {
  try {
    const response = await axiosInstance.post("/api/auth/register", userData);
    return {
      success: true,
      data: response.data,
    };
  } catch (error) {
    return {
      success: false,
      message: error.response?.data?.message || "Registrasi gagal",
      error: error.response?.data || error.message,
    };
  }
};

const setCookie = (name, value, days = 1) => {
  const expires = new Date();
  expires.setTime(expires.getTime() + days * 24 * 60 * 60 * 1000);
  document.cookie = `${name}=${value};expires=${expires.toUTCString()};path=/;SameSite=Lax`;
};

const deleteCookie = (name) => {
  document.cookie = `${name}=;expires=Thu, 01 Jan 1970 00:00:00 UTC;path=/;`;
};

export const login = async (loginData) => {
  try {
    const response = await axiosInstance.post("/api/auth/login", loginData);

    if (response.data.success && response.data.data.token) {
      const token = response.data.data.token;
      const user = response.data.data.user;
      setAuthData(token, user); // centralized
    }

    return {
      success: true,
      data: response.data,
    };
  } catch (error) {
    return {
      success: false,
      message: error.response?.data?.message || "Login gagal",
      error: error.response?.data || error.message,
    };
  }
};

export const logout = () => {
  setAuthData(null, null);
};

export const getCurrentUser = () => {
  try {
    const user = localStorage.getItem("user");
    return user ? JSON.parse(user) : null;
  } catch (error) {
    console.error("Error parsing user data:", error);
    return null;
  }
};

export const isAuthenticated = () => {
  const token = localStorage.getItem("token");
  const user = localStorage.getItem("user");
  return !!(token && user);
};

export const getToken = () => {
  return localStorage.getItem("token");
};

// Event name untuk broadcast perubahan auth antar komponen
export const AUTH_CHANGED_EVENT = "auth-changed";

// Setter terpusat untuk menyimpan auth data & broadcast
export const setAuthData = (token, user) => {
  if (token && user) {
    localStorage.setItem("token", token);
    localStorage.setItem("user", JSON.stringify(user));
    document.cookie = `token=${token};path=/;SameSite=Lax`;
    document.cookie = `user=${encodeURIComponent(
      JSON.stringify(user)
    )};path=/;SameSite=Lax`;
  } else {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    document.cookie = "token=;expires=Thu, 01 Jan 1970 00:00:00 UTC;path=/;";
    document.cookie = "user=;expires=Thu, 01 Jan 1970 00:00:00 UTC;path=/;";
  }
  // Broadcast custom event
  if (typeof window !== "undefined") {
    window.dispatchEvent(new Event(AUTH_CHANGED_EVENT));
  }
};
