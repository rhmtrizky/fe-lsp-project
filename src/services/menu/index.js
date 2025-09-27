import axiosInstance from "../../lib/axios";


export const getAllMenu = async () => {
  try {
    const response = await axiosInstance.get("/api/menu");
    return {
      success: true,
      data: response.data.data,
    };
  } catch (error) {
    return {
      success: false,
      message: error.response?.data?.message || "Gagal mengambil data menu",
      error: error.response?.data || error.message,
    };
  }
};


export const getMenuById = async (id) => {
  try {
    const response = await axiosInstance.get(`/api/menu/${id}`);
    return {
      success: true,
      data: response.data.data,
    };
  } catch (error) {
    return {
      success: false,
      message: error.response?.data?.message || "Gagal mengambil data menu",
      error: error.response?.data || error.message,
    };
  }
};


export const getMenuByKategori = async (kategoriId) => {
  try {
    const response = await axiosInstance.get(
      `/api/menu/kategori/${kategoriId}`
    );
    return {
      success: true,
      data: response.data.data,
    };
  } catch (error) {
    return {
      success: false,
      message: error.response?.data?.message || "Gagal mengambil data menu",
      error: error.response?.data || error.message,
    };
  }
};


export const createMenu = async (menuData) => {
  try {
    const response = await axiosInstance.post("/api/menu", menuData);
    return {
      success: true,
      data: response.data.data,
      message: response.data.message,
    };
  } catch (error) {
    return {
      success: false,
      message: error.response?.data?.message || "Gagal membuat menu",
      error: error.response?.data || error.message,
    };
  }
};

export const updateMenu = async (id, menuData) => {
  try {
    const response = await axiosInstance.put(`/api/menu/${id}`, menuData);
    return {
      success: true,
      data: response.data.data,
      message: response.data.message,
    };
  } catch (error) {
    return {
      success: false,
      message: error.response?.data?.message || "Gagal mengupdate menu",
      error: error.response?.data || error.message,
    };
  }
};


export const updateStokMenu = async (id, stok) => {
  try {
    const response = await axiosInstance.patch(`/api/menu/${id}/stok`, {
      stok,
    });
    return {
      success: true,
      data: response.data.data,
      message: response.data.message,
    };
  } catch (error) {
    return {
      success: false,
      message: error.response?.data?.message || "Gagal mengupdate stok menu",
      error: error.response?.data || error.message,
    };
  }
};

export const deleteMenu = async (id) => {
  try {
    const response = await axiosInstance.delete(`/api/menu/${id}`);
    return {
      success: true,
      data: response.data.data,
      message: response.data.message,
    };
  } catch (error) {
    return {
      success: false,
      message: error.response?.data?.message || "Gagal menghapus menu",
      error: error.response?.data || error.message,
    };
  }
};
