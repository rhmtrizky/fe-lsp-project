"use client";

import { useState, useEffect } from "react";
import {
  getAllKategori,
  createKategori,
  updateKategori,
  deleteKategori,
} from "../../../services/kategori";
import KategoriModal from "../../../components/KategoriModal";

function AdminKategoriPage() {
  const [kategori, setKategori] = useState([]);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedKategori, setSelectedKategori] = useState(null);
  const [error, setError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  // Load data on component mount
  useEffect(() => {
    loadData();
  }, []);

  // Load kategori data
  const loadData = async () => {
    setLoading(true);
    try {
      const result = await getAllKategori();
      if (result.success) {
        setKategori(result.data.data || []);
      } else {
        showMessage(result.message, true);
      }
    } catch (error) {
      console.error("Error loading kategori:", error);
      showMessage("Gagal memuat data kategori", true);
    } finally {
      setLoading(false);
    }
  };

  // Show success/error message
  const showMessage = (message, isError = false) => {
    if (isError) {
      setError(message);
      setSuccessMessage("");
    } else {
      setSuccessMessage(message);
      setError("");
    }

    // Auto hide message after 3 seconds
    setTimeout(() => {
      setError("");
      setSuccessMessage("");
    }, 3000);
  };

  // Handle create kategori
  const handleCreate = () => {
    setSelectedKategori(null);
    setIsModalOpen(true);
  };

  // Handle edit kategori
  const handleEdit = (kategoriItem) => {
    setSelectedKategori(kategoriItem);
    setIsModalOpen(true);
  };

  // Handle delete kategori
  const handleDelete = async (kategoriItem) => {
    const confirmDelete = confirm(
      `Apakah Anda yakin ingin menghapus kategori "${kategoriItem.nama_kategori}"?\n\nPerhatian: Kategori yang masih digunakan oleh menu tidak dapat dihapus.`
    );

    if (!confirmDelete) return;

    setActionLoading(true);
    try {
      const result = await deleteKategori(kategoriItem.id_kategori);
      if (result.success) {
        showMessage("Kategori berhasil dihapus");
        loadData(); // Reload data
      } else {
        showMessage(result.message, true);
      }
    } catch (error) {
      console.error("Error deleting kategori:", error);
      showMessage("Gagal menghapus kategori", true);
    } finally {
      setActionLoading(false);
    }
  };

  // Handle modal save
  const handleModalSave = async (formData) => {
    setActionLoading(true);
    try {
      let result;
      if (selectedKategori) {
        // Edit existing kategori
        result = await updateKategori(selectedKategori.id_kategori, formData);
      } else {
        // Create new kategori
        result = await createKategori(formData);
      }

      if (result.success) {
        showMessage(
          selectedKategori
            ? "Kategori berhasil diupdate"
            : "Kategori berhasil dibuat"
        );
        setIsModalOpen(false);
        loadData(); // Reload data
      } else {
        showMessage(result.message, true);
      }
    } catch (error) {
      console.error("Error saving kategori:", error);
      showMessage("Gagal menyimpan kategori", true);
    } finally {
      setActionLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-indigo-500"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="px-4 py-6 sm:px-0">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">
                Manajemen Kategori
              </h1>
              <p className="mt-2 text-sm text-gray-600">
                Kelola kategori menu untuk mengorganisir produk Anda.
              </p>
            </div>
            <button
              onClick={handleCreate}
              disabled={actionLoading}
              className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:bg-indigo-400 disabled:cursor-not-allowed"
            >
              <svg
                className="-ml-1 mr-2 h-5 w-5"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 20 20"
                fill="currentColor"
              >
                <path
                  fillRule="evenodd"
                  d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z"
                  clipRule="evenodd"
                />
              </svg>
              Tambah Kategori
            </button>
          </div>
        </div>

        {/* Messages */}
        {error && (
          <div className="px-4 py-2 mb-4 text-red-700 bg-red-100 border border-red-300 rounded">
            {error}
          </div>
        )}
        {successMessage && (
          <div className="px-4 py-2 mb-4 text-green-700 bg-green-100 border border-green-300 rounded">
            {successMessage}
          </div>
        )}

        {/* Table */}
        <div className="px-4 sm:px-0">
          <div className="bg-white shadow overflow-hidden sm:rounded-md">
            <div className="px-4 py-5 sm:px-6">
              <h3 className="text-lg leading-6 font-medium text-gray-900">
                Daftar Kategori
              </h3>
              <p className="mt-1 max-w-2xl text-sm text-gray-500">
                Total: {kategori.length} kategori
              </p>
            </div>

            {kategori.length === 0 ? (
              <div className="text-center py-12">
                <svg
                  className="mx-auto h-12 w-12 text-gray-400"
                  stroke="currentColor"
                  fill="none"
                  viewBox="0 0 48 48"
                >
                  <path
                    d="M34 40h10v-4a6 6 0 00-10.712-3.714M34 40H14m20 0v-4a9.971 9.971 0 00-.712-3.714M14 40H4v-4a6 6 0 0110.713-3.714M14 40v-4c0-1.313.253-2.566.713-3.714m0 0A10.003 10.003 0 0124 26c4.21 0 7.813 2.602 9.288 6.286"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                <h3 className="mt-2 text-sm font-medium text-gray-900">
                  Belum ada kategori
                </h3>
                <p className="mt-1 text-sm text-gray-500">
                  Mulai dengan membuat kategori pertama Anda.
                </p>
                <div className="mt-6">
                  <button
                    onClick={handleCreate}
                    className="inline-flex items-center px-4 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                  >
                    <svg
                      className="-ml-1 mr-2 h-5 w-5"
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 20 20"
                      fill="currentColor"
                    >
                      <path
                        fillRule="evenodd"
                        d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z"
                        clipRule="evenodd"
                      />
                    </svg>
                    Tambah Kategori
                  </button>
                </div>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th
                        scope="col"
                        className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                      >
                        ID
                      </th>
                      <th
                        scope="col"
                        className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                      >
                        Nama Kategori
                      </th>
                      <th
                        scope="col"
                        className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                      >
                        Tanggal Dibuat
                      </th>
                      <th
                        scope="col"
                        className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider"
                      >
                        Aksi
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {kategori.map((item) => (
                      <tr key={item.id_kategori} className="hover:bg-gray-50">
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          {item.id_kategori}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm font-medium text-gray-900">
                            {item.nama_kategori}
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                          {new Date(item.created_at).toLocaleDateString(
                            "id-ID"
                          )}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                          <div className="flex justify-end space-x-2">
                            <button
                              onClick={() => handleEdit(item)}
                              disabled={actionLoading}
                              className="text-indigo-600 hover:text-indigo-900 disabled:text-indigo-300 disabled:cursor-not-allowed"
                            >
                              Edit
                            </button>
                            <button
                              onClick={() => handleDelete(item)}
                              disabled={actionLoading}
                              className="text-red-600 hover:text-red-900 disabled:text-red-300 disabled:cursor-not-allowed"
                            >
                              Hapus
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Modal */}
      <KategoriModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleModalSave}
        kategori={selectedKategori}
        loading={actionLoading}
      />
    </div>
  );
}

export default AdminKategoriPage;
