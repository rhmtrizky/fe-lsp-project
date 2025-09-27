"use client";

import { useState, useEffect } from "react";
import {
  getAllPesanan,
  updateStatusPembayaran,
  deletePesanan,
  getPesananStats,
} from "../../../services/pesanan";
import PesananModal from "../../../components/PesananModal";

function AdminPesananPage() {
  const [pesanans, setPesanans] = useState([]);
  const [filteredPesanans, setFilteredPesanans] = useState([]);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [paymentFilter, setPaymentFilter] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");

  // Modal states
  const [showPesananModal, setShowPesananModal] = useState(false);
  const [selectedPesananId, setSelectedPesananId] = useState(null);

  useEffect(() => {
    fetchData();
  }, []);

  useEffect(() => {
    filterPesanans();
  }, [paymentFilter, searchTerm, pesanans]);

  const fetchData = async () => {
    setLoading(true);
    try {
      const [pesananResult, statsResult] = await Promise.all([
        getAllPesanan(),
        getPesananStats(),
      ]);

      if (pesananResult.success) {
        setPesanans(pesananResult.data.data);
      }

      if (statsResult.success) {
        setStats(statsResult.data.data);
      }
    } catch (error) {
      console.error("Error fetching data:", error);
    } finally {
      setLoading(false);
    }
  };

  const filterPesanans = () => {
    let filtered = pesanans;

    // Filter by payment status
    if (paymentFilter !== "all") {
      filtered = filtered.filter(
        (pesanan) => pesanan.status_pembayaran === paymentFilter
      );
    }

    // Filter by search term
    if (searchTerm) {
      filtered = filtered.filter(
        (pesanan) =>
          pesanan.id_pesanan.toString().includes(searchTerm) ||
          pesanan.nama_kasir
            ?.toLowerCase()
            .includes(searchTerm.toLowerCase()) ||
          pesanan.nama_pelanggan
            ?.toLowerCase()
            .includes(searchTerm.toLowerCase())
      );
    }

    setFilteredPesanans(filtered);
  };

  const handlePaymentStatusUpdate = async (id, newStatus) => {
    try {
      const result = await updateStatusPembayaran(id, newStatus);
      if (result.success) {
        fetchData(); // Refresh data
        alert("Status pembayaran berhasil diupdate");
      } else {
        alert(`Gagal update status pembayaran: ${result.message}`);
      }
    } catch (error) {
      console.error("Error updating payment status:", error);
      alert("Terjadi kesalahan saat update status pembayaran");
    }
  };

  const handleDelete = async (id) => {
    if (!confirm("Apakah Anda yakin ingin menghapus pesanan ini?")) {
      return;
    }

    try {
      const result = await deletePesanan(id);
      if (result.success) {
        fetchData(); // Refresh data
        alert("Pesanan berhasil dihapus");
      } else {
        alert(`Gagal menghapus pesanan: ${result.message}`);
      }
    } catch (error) {
      console.error("Error deleting pesanan:", error);
      alert("Terjadi kesalahan saat menghapus pesanan");
    }
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      minimumFractionDigits: 0,
    }).format(amount || 0);
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("id-ID", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const getPaymentStatusBadge = (status) => {
    const statusStyles = {
      "Belum Bayar": "bg-red-100 text-red-800",
      "Sudah Bayar": "bg-green-100 text-green-800",
    };

    return (
      <span
        className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
          statusStyles[status] || "bg-gray-100 text-gray-800"
        }`}
      >
        {status}
      </span>
    );
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-indigo-500"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-extrabold text-gray-900 mb-4">
            Manajemen Pesanan
          </h1>
          <p className="text-xl text-gray-600">
            Kelola semua pesanan dan transaksi
          </p>
        </div>

        {/* Statistics Cards */}
        {stats && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <div className="bg-white overflow-hidden shadow rounded-lg">
              <div className="p-5">
                <div className="flex items-center">
                  <div className="flex-shrink-0">
                    <div className="w-8 h-8 bg-indigo-500 rounded-full flex items-center justify-center">
                      <span className="text-white text-sm font-bold">📋</span>
                    </div>
                  </div>
                  <div className="ml-5 w-0 flex-1">
                    <dl>
                      <dt className="text-sm font-medium text-gray-500 truncate">
                        Total Pesanan
                      </dt>
                      <dd className="text-lg font-medium text-gray-900">
                        {stats.total_pesanan}
                      </dd>
                    </dl>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white overflow-hidden shadow rounded-lg">
              <div className="p-5">
                <div className="flex items-center">
                  <div className="flex-shrink-0">
                    <div className="w-8 h-8 bg-yellow-500 rounded-full flex items-center justify-center">
                      <span className="text-white text-sm font-bold">⏳</span>
                    </div>
                  </div>
                  <div className="ml-5 w-0 flex-1">
                    <dl>
                      <dt className="text-sm font-medium text-gray-500 truncate">
                        Pending
                      </dt>
                      <dd className="text-lg font-medium text-gray-900">
                        {stats.pending}
                      </dd>
                    </dl>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white overflow-hidden shadow rounded-lg">
              <div className="p-5">
                <div className="flex items-center">
                  <div className="flex-shrink-0">
                    <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
                      <span className="text-white text-sm font-bold">✅</span>
                    </div>
                  </div>
                  <div className="ml-5 w-0 flex-1">
                    <dl>
                      <dt className="text-sm font-medium text-gray-500 truncate">
                        Selesai
                      </dt>
                      <dd className="text-lg font-medium text-gray-900">
                        {stats.selesai}
                      </dd>
                    </dl>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white overflow-hidden shadow rounded-lg">
              <div className="p-5">
                <div className="flex items-center">
                  <div className="flex-shrink-0">
                    <div className="w-8 h-8 bg-purple-500 rounded-full flex items-center justify-center">
                      <span className="text-white text-sm font-bold">💰</span>
                    </div>
                  </div>
                  <div className="ml-5 w-0 flex-1">
                    <dl>
                      <dt className="text-sm font-medium text-gray-500 truncate">
                        Total Pendapatan
                      </dt>
                      <dd className="text-lg font-medium text-gray-900">
                        {formatCurrency(stats.total_pendapatan)}
                      </dd>
                    </dl>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Filters */}
        <div className="bg-white shadow rounded-lg p-6 mb-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Pencarian
              </label>
              <input
                type="text"
                placeholder="Cari ID, kasir, atau pelanggan..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Status Pembayaran
              </label>
              <select
                value={paymentFilter}
                onChange={(e) => setPaymentFilter(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
              >
                <option value="all">Semua Status</option>
                <option value="Belum Bayar">Belum Bayar</option>
                <option value="Sudah Bayar">Sudah Bayar</option>
              </select>
            </div>
            <div className="flex items-end">
              <button
                onClick={fetchData}
                className="w-full px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
              >
                Refresh Data
              </button>
            </div>
          </div>
        </div>

        {/* Pesanan Table */}
        <div className="bg-white shadow overflow-hidden rounded-lg">
          <div className="px-4 py-5 sm:p-6">
            <div className="flow-root">
              <div className="-mx-4 -my-2 overflow-x-auto sm:-mx-6 lg:-mx-8">
                <div className="inline-block min-w-full py-2 align-middle sm:px-6 lg:px-8">
                  <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          ID
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Tanggal
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Kasir
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Total
                        </th>

                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Pembayaran
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Aksi
                        </th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                      {filteredPesanans.map((pesanan) => (
                        <tr
                          key={pesanan.id_pesanan}
                          className="hover:bg-gray-50"
                        >
                          <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                            #{pesanan.id_pesanan}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                            {formatDate(pesanan.created_at)}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                            {pesanan.nama_kasir || "System"}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                            {formatCurrency(pesanan.total_harga)}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <select
                              value={pesanan.status_pembayaran}
                              onChange={(e) =>
                                handlePaymentStatusUpdate(
                                  pesanan.id_pesanan,
                                  e.target.value
                                )
                              }
                              className="text-xs border border-gray-300 rounded px-2 py-1 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                            >
                              <option value="Belum Bayar">Belum Bayar</option>
                              <option value="Sudah Bayar">Sudah Bayar</option>
                            </select>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm font-medium space-x-2">
                            <button
                              onClick={() => {
                                setSelectedPesananId(pesanan.id_pesanan);
                                setShowPesananModal(true);
                              }}
                              className="text-indigo-600 hover:text-indigo-900"
                            >
                              Detail
                            </button>
                            <button
                              onClick={() => handleDelete(pesanan.id_pesanan)}
                              className="text-red-600 hover:text-red-900"
                            >
                              Hapus
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>

                  {filteredPesanans.length === 0 && (
                    <div className="text-center py-8 text-gray-500">
                      <p>Tidak ada pesanan yang ditemukan</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Pesanan Modal */}
      {showPesananModal && (
        <PesananModal
          isOpen={showPesananModal}
          onClose={() => setShowPesananModal(false)}
          pesananId={selectedPesananId}
        />
      )}
    </div>
  );
}

export default AdminPesananPage;
