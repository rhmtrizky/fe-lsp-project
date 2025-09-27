import axiosInstance from "../../lib/axios";

const buildParams = (params) => {
  const q = new URLSearchParams();
  Object.entries(params || {}).forEach(([k, v]) => {
    if (v !== undefined && v !== null && v !== "") q.append(k, v);
  });
  return `?${q.toString()}`;
};

export const getDashboardSummary = async () => {
  try {
    const res = await axiosInstance.get("/api/laporan/dashboard");
    return { success: true, data: res.data.data };
  } catch (e) {
    return {
      success: false,
      message: e.response?.data?.message || "Gagal memuat summary",
    };
  }
};

export const getRekapMingguan = async (startDate, endDate) => {
  try {
    const res = await axiosInstance.get(
      `/api/laporan/mingguan${buildParams({ startDate, endDate })}`
    );
    return { success: true, data: res.data.data };
  } catch (e) {
    return {
      success: false,
      message: e.response?.data?.message || "Gagal memuat rekap mingguan",
    };
  }
};

export const getRekapBulanan = async (startDate, endDate) => {
  try {
    const res = await axiosInstance.get(
      `/api/laporan/bulanan${buildParams({ startDate, endDate })}`
    );
    return { success: true, data: res.data.data };
  } catch (e) {
    return {
      success: false,
      message: e.response?.data?.message || "Gagal memuat rekap bulanan",
    };
  }
};

export const getRekapHarian = async (startDate, endDate) => {
  try {
    const res = await axiosInstance.get(
      `/api/laporan/harian${buildParams({ startDate, endDate })}`
    );
    return { success: true, data: res.data.data };
  } catch (e) {
    return {
      success: false,
      message: e.response?.data?.message || "Gagal memuat rekap harian",
    };
  }
};

export const getTopMenu = async (startDate, endDate, limit = 10) => {
  try {
    const res = await axiosInstance.get(
      `/api/laporan/top-menu${buildParams({ startDate, endDate, limit })}`
    );
    return { success: true, data: res.data.data };
  } catch (e) {
    return {
      success: false,
      message: e.response?.data?.message || "Gagal memuat top menu",
    };
  }
};

export const getTopCustomer = async (startDate, endDate, limit = 10) => {
  try {
    const res = await axiosInstance.get(
      `/api/laporan/top-customer${buildParams({ startDate, endDate, limit })}`
    );
    return { success: true, data: res.data.data };
  } catch (e) {
    return {
      success: false,
      message: e.response?.data?.message || "Gagal memuat top customer",
    };
  }
};

export const getRekapKategori = async (startDate, endDate) => {
  try {
    const res = await axiosInstance.get(
      `/api/laporan/kategori${buildParams({ startDate, endDate })}`
    );
    return { success: true, data: res.data.data };
  } catch (e) {
    return {
      success: false,
      message: e.response?.data?.message || "Gagal memuat rekap kategori",
    };
  }
};

export const getQuickInsights = async (startDate, endDate) => {
  try {
    const res = await axiosInstance.get(
      `/api/laporan/insights${buildParams({ startDate, endDate })}`
    );
    return { success: true, data: res.data.data };
  } catch (e) {
    return {
      success: false,
      message: e.response?.data?.message || "Gagal memuat insights",
    };
  }
};
