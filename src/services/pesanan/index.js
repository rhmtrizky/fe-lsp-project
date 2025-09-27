import axiosInstance from "../../lib/axios";

export const createPesanan = async (pesananData) => {
  try {
    const response = await axiosInstance.post("/api/pesanan", pesananData);
    return {
      success: true,
      data: response.data,
    };
  } catch (error) {
    return {
      success: false,
      message: error.response?.data?.message || "Gagal membuat pesanan",
      error: error.response?.data || error.message,
    };
  }
};

export const createPesananMulti = async (pesananData) => {
  try {
    const response = await axiosInstance.post(
      "/api/pesanan/multi",
      pesananData
    );
    return {
      success: true,
      data: response.data,
    };
  } catch (error) {
    return {
      success: false,
      message: error.response?.data?.message || "Gagal membuat pesanan",
      error: error.response?.data || error.message,
    };
  }
};

export const getAllPesanan = async () => {
  try {
    const response = await axiosInstance.get("/api/pesanan");
    return {
      success: true,
      data: response.data,
    };
  } catch (error) {
    return {
      success: false,
      message: error.response?.data?.message || "Gagal mengambil data pesanan",
      error: error.response?.data || error.message,
    };
  }
};

export const getPesananById = async (id) => {
  try {
    const response = await axiosInstance.get(`/api/pesanan/${id}`);
    return {
      success: true,
      data: response.data,
    };
  } catch (error) {
    return {
      success: false,
      message: error.response?.data?.message || "Gagal mengambil data pesanan",
      error: error.response?.data || error.message,
    };
  }
};

export const getPesananDetail = async (id) => {
  try {
    const response = await axiosInstance.get(`/api/pesanan/${id}/detail`);
    return {
      success: true,
      data: response.data,
    };
  } catch (error) {
    return {
      success: false,
      message:
        error.response?.data?.message || "Gagal mengambil detail pesanan",
      error: error.response?.data || error.message,
    };
  }
};

export const updatePesanan = async (id, pesananData) => {
  const { id_user, id_menu, jumlah, catatan, status_pembayaran } = pesananData;
  try {
    const response = await axiosInstance.put(`/api/pesanan/${id}`, {
      id_user,
      id_menu,
      jumlah,
      catatan,
      status_pembayaran,
    });
    return {
      success: true,
      data: response.data,
    };
  } catch (error) {
    return {
      success: false,
      message: error.response?.data?.message || "Gagal mengupdate pesanan",
      error: error.response?.data || error.message,
    };
  }
};

export const updateStatusPembayaran = async (id, status_pembayaran) => {
  try {
    const response = await axiosInstance.patch(
      `/api/pesanan/${id}/pembayaran`,
      { status_pembayaran }
    );
    return {
      success: true,
      data: response.data,
    };
  } catch (error) {
    return {
      success: false,
      message:
        error.response?.data?.message || "Gagal mengupdate status pembayaran",
      error: error.response?.data || error.message,
    };
  }
};

export const deletePesanan = async (id) => {
  try {
    const response = await axiosInstance.delete(`/api/pesanan/${id}`);
    return {
      success: true,
      data: response.data,
    };
  } catch (error) {
    return {
      success: false,
      message: error.response?.data?.message || "Gagal menghapus pesanan",
      error: error.response?.data || error.message,
    };
  }
};

export const getPesananStats = async () => {
  try {
    const response = await axiosInstance.get("/api/pesanan/stats");
    return {
      success: true,
      data: response.data,
    };
  } catch (error) {
    return {
      success: false,
      message:
        error.response?.data?.message || "Gagal mengambil statistik pesanan",
      error: error.response?.data || error.message,
    };
  }
};

export const checkStokMenu = async (id_menu, jumlah) => {
  try {
    const response = await axiosInstance.get(
      `/api/pesanan/check-stok?id_menu=${id_menu}&jumlah=${jumlah}`
    );
    return {
      success: true,
      data: response.data,
    };
  } catch (error) {
    return {
      success: false,
      message: error.response?.data?.message || "Gagal mengecek stok menu",
      error: error.response?.data || error.message,
    };
  }
};
