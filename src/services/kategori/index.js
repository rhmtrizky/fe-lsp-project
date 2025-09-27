import axiosInstance from "../../lib/axios";

export const getAllKategori = async () => {
  try {
    const response = await axiosInstance.get("/api/kategori");
    return {
      success: true,
      data: response.data,
    };
  } catch (error) {
    return {
      success: false,
      message: error.response?.data?.message || "Gagal mengambil data kategori",
      error: error.response?.data || error.message,
    };
  }
};

export const getKategoriById = async (id) => {
  try {
    const response = await axiosInstance.get(`/api/kategori/${id}`);
    return {
      success: true,
      data: response.data,
    };
  } catch (error) {
    return {
      success: false,
      message: error.response?.data?.message || "Gagal mengambil data kategori",
      error: error.response?.data || error.message,
    };
  }
};

export const createKategori = async (kategoriData) => {
  try {
    const response = await axiosInstance.post("/api/kategori", kategoriData);
    return {
      success: true,
      data: response.data,
    };
  } catch (error) {
    return {
      success: false,
      message: error.response?.data?.message || "Gagal membuat kategori",
      error: error.response?.data || error.message,
    };
  }
};

export const updateKategori = async (id, kategoriData) => {
  try {
    const response = await axiosInstance.put(
      `/api/kategori/${id}`,
      kategoriData
    );
    return {
      success: true,
      data: response.data,
    };
  } catch (error) {
    return {
      success: false,
      message: error.response?.data?.message || "Gagal mengupdate kategori",
      error: error.response?.data || error.message,
    };
  }
};

export const deleteKategori = async (id) => {
  try {
    const response = await axiosInstance.delete(`/api/kategori/${id}`);
    return {
      success: true,
      data: response.data,
    };
  } catch (error) {
    return {
      success: false,
      message: error.response?.data?.message || "Gagal menghapus kategori",
      error: error.response?.data || error.message,
    };
  }
};
