import axiosInstance from "../../lib/axios";

export const getAllUsers = async () => {
  try {
    const response = await axiosInstance.get("/api/users");
    return {
      success: true,
      data: response.data.data,
      message: response.data.message,
    };
  } catch (error) {
    return {
      success: false,
      message: error.response?.data?.message || "Gagal mengambil data users",
      error: error.response?.data || error.message,
    };
  }
};

export const getAllPelanggan = async () => {
  try {
    const response = await axiosInstance.get("/api/pelanggan");
    return {
      success: true,
      data: response.data.data,
      message: response.data.message,
    };
  } catch (error) {
    return {
      success: false,
      message:
        error.response?.data?.message || "Gagal mengambil data pelanggan",
      error: error.response?.data || error.message,
    };
  }
};

export const getUserById = async (id) => {
  try {
    const response = await axiosInstance.get(`/api/users/${id}`);
    return {
      success: true,
      data: response.data.data,
      message: response.data.message,
    };
  } catch (error) {
    return {
      success: false,
      message: error.response?.data?.message || "Gagal mengambil data user",
      error: error.response?.data || error.message,
    };
  }
};

export const createUser = async (userData) => {
  try {
    const response = await axiosInstance.post(
      "/api/users/create-user",
      userData
    );
    return {
      success: true,
      data: response.data.data,
      message: response.data.message,
    };
  } catch (error) {
    return {
      success: false,
      message: error.response?.data?.message || "Gagal membuat user",
      error: error.response?.data || error.message,
    };
  }
};

export const createCustomer = async (customerData) => {
  try {
    const response = await axiosInstance.post("/api/users", customerData);
    return {
      success: true,
      data: response.data.data,
      message: response.data.message,
    };
  } catch (error) {
    return {
      success: false,
      message: error.response?.data?.message || "Gagal membuat pelanggan",
      error: error.response?.data || error.message,
    };
  }
};

export const updateUser = async (id, userData) => {
  try {
    const response = await axiosInstance.put(`/api/users/${id}`, userData);
    return {
      success: true,
      data: response.data.data,
      message: response.data.message,
    };
  } catch (error) {
    return {
      success: false,
      message: error.response?.data?.message || "Gagal mengupdate user",
      error: error.response?.data || error.message,
    };
  }
};

export const updateCustomer = async (id, customerData) => {
  try {
    const response = await axiosInstance.put(
      `/api/pelanggan/${id}`,
      customerData
    );
    return {
      success: true,
      data: response.data.data,
      message: response.data.message,
    };
  } catch (error) {
    return {
      success: false,
      message: error.response?.data?.message || "Gagal mengupdate pelanggan",
      error: error.response?.data || error.message,
    };
  }
};

export const deleteUser = async (id) => {
  try {
    const response = await axiosInstance.delete(`/api/users/${id}`);
    return {
      success: true,
      data: response.data.data,
      message: response.data.message,
    };
  } catch (error) {
    return {
      success: false,
      message: error.response?.data?.message || "Gagal menghapus user",
      error: error.response?.data || error.message,
    };
  }
};

export const getPelangganById = async (id) => {
  try {
    const response = await axiosInstance.get(`/api/pelanggan/${id}`);
    return {
      success: true,
      data: response.data.data,
      message: response.data.message,
    };
  } catch (error) {
    return {
      success: false,
      message:
        error.response?.data?.message || "Gagal mengambil data pelanggan",
      error: error.response?.data || error.message,
    };
  }
};

export const deletePelanggan = async (id) => {
  try {
    const response = await axiosInstance.delete(`/api/pelanggan/${id}`);
    return {
      success: true,
      data: response.data.data,
      message: response.data.message,
    };
  } catch (error) {
    return {
      success: false,
      message: error.response?.data?.message || "Gagal menghapus pelanggan",
      error: error.response?.data || error.message,
    };
  }
};
