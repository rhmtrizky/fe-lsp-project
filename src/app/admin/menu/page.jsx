"use client";

import { useState, useEffect } from "react";
import {
  getAllMenu,
  createMenu,
  updateMenu,
  deleteMenu,
} from "../../../services/menu";
import { getAllKategori } from "../../../services/kategori";
import MenuModal from "../../../components/MenuModal";

function AdminMenuPage() {
  const [menus, setMenus] = useState([]);
  const [kategoris, setKategoris] = useState([]);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedMenu, setSelectedMenu] = useState(null);
  const [error, setError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [filterKategori, setFilterKategori] = useState("");
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setLoading(true);
    try {
      // Load menu dan kategori secara parallel
      const [menuResult, kategoriResult] = await Promise.all([
        getAllMenu(),
        getAllKategori(),
      ]);

      if (menuResult.success) {
        setMenus(menuResult.data);
      } else {
        showMessage(menuResult.message, true);
      }

      if (kategoriResult.success) {
        setKategoris(kategoriResult.data.data);
      } else {
        console.warn("Gagal memuat kategori:", kategoriResult.message);
      }
    } catch (error) {
      console.error("Error loading data:", error);
      showMessage("Gagal memuat data", true);
    } finally {
      setLoading(false);
    }
  };

  console.log("Menus:", menus);
  console.log("Kategoris:", kategoris);

  const showMessage = (message, isError = false) => {
    if (isError) {
      setError(message);
      setSuccessMessage("");
    } else {
      setSuccessMessage(message);
      setError("");
    }

    // Clear message after 3 seconds
    setTimeout(() => {
      setError("");
      setSuccessMessage("");
    }, 3000);
  };

  const handleCreateMenu = () => {
    setSelectedMenu(null);
    setIsModalOpen(true);
  };

  const handleEditMenu = (menu) => {
    setSelectedMenu(menu);
    setIsModalOpen(true);
  };

  const handleDeleteMenu = async (menu) => {
    if (
      !confirm(`Apakah Anda yakin ingin menghapus menu "${menu.nama_menu}"?`)
    ) {
      return;
    }

    setActionLoading(true);
    try {
      const result = await deleteMenu(menu.id_menu);

      if (result.success) {
        showMessage(result.message || "Menu berhasil dihapus");
        loadData(); // Reload data
      } else {
        showMessage(result.message, true);
      }
    } catch (error) {
      console.error("Error deleting menu:", error);
      showMessage("Gagal menghapus menu", true);
    } finally {
      setActionLoading(false);
    }
  };

  const handleModalSave = async (formData) => {
    setActionLoading(true);

    try {
      let result;

      if (selectedMenu) {
        // Update menu
        result = await updateMenu(selectedMenu.id_menu, formData);
      } else {
        // Create menu
        result = await createMenu(formData);
      }

      if (result.success) {
        showMessage(
          result.message ||
            `Menu berhasil ${selectedMenu ? "diupdate" : "ditambahkan"}`
        );
        setIsModalOpen(false);
        loadData(); // Reload data
      } else {
        showMessage(result.message, true);
      }
    } catch (error) {
      console.error("Error saving menu:", error);
      showMessage("Gagal menyimpan menu", true);
    } finally {
      setActionLoading(false);
    }
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      minimumFractionDigits: 0,
    }).format(amount);
  };

  const getKategoriName = (id_kategori) => {
    const kategori = kategoris.find((k) => k.id_kategori == id_kategori);
    return kategori ? kategori.nama_kategori : "-";
  };

  // Filter menus based on search and category
  const filteredMenus = menus.filter((menu) => {
    const matchesSearch = menu.nama_menu
      .toLowerCase()
      .includes(searchTerm.toLowerCase());
    const matchesKategori =
      filterKategori === "" || menu.id_kategori == filterKategori;
    return matchesSearch && matchesKategori;
  });

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-indigo-500"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Manajemen Menu</h1>
          <p className="mt-2 text-gray-600">Kelola menu makanan dan minuman</p>
        </div>

        {/* Messages */}
        {error && (
          <div className="mb-4 bg-red-50 border border-red-300 text-red-700 px-4 py-3 rounded relative">
            <span className="block sm:inline">{error}</span>
          </div>
        )}

        {successMessage && (
          <div className="mb-4 bg-green-50 border border-green-300 text-green-700 px-4 py-3 rounded relative">
            <span className="block sm:inline">{successMessage}</span>
          </div>
        )}

        {/* Controls */}
        <div className="bg-white rounded-lg shadow p-6 mb-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div className="flex flex-col sm:flex-row gap-4 flex-1">
              {/* Search */}
              <div className="flex-1">
                <input
                  type="text"
                  placeholder="Cari menu..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              {/* Filter by Category */}
              <div className="min-w-48">
                <select
                  value={filterKategori}
                  onChange={(e) => setFilterKategori(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
                >
                  <option value="">Semua Kategori</option>
                  {kategoris.map((kategori) => (
                    <option
                      key={kategori.id_kategori}
                      value={kategori.id_kategori}
                    >
                      {kategori.nama_kategori}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Add Button */}
            <button
              onClick={handleCreateMenu}
              className="bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-2 px-4 rounded-lg focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
              disabled={actionLoading}
            >
              <span className="flex items-center">
                <svg
                  className="w-5 h-5 mr-2"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 4v16m8-8H4"
                  />
                </svg>
                Tambah Menu
              </span>
            </button>
          </div>
        </div>

        {/* Menu Table */}
        <div className="bg-white rounded-lg shadow overflow-hidden">
          {filteredMenus.length === 0 ? (
            <div className="text-center py-12">
              <svg
                className="w-12 h-12 text-gray-400 mx-auto mb-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
                />
              </svg>
              <h3 className="text-lg font-medium text-gray-900 mb-2">
                Belum ada menu
              </h3>
              <p className="text-gray-500 mb-4">
                Mulai dengan menambahkan menu pertama
              </p>
              <button
                onClick={handleCreateMenu}
                className="bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-2 px-4 rounded-lg"
                disabled={actionLoading}
              >
                Tambah Menu
              </button>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Menu
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Kategori
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Harga
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Stok
                    </th>
                    <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Aksi
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {filteredMenus.map((menu) => (
                    <tr key={menu.id_menu} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm font-medium text-gray-900">
                          {menu.nama_menu}
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                          {getKategoriName(menu.id_kategori)}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {formatCurrency(menu.harga)}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span
                          className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                            menu.stok > 0
                              ? "bg-green-100 text-green-800"
                              : "bg-red-100 text-red-800"
                          }`}
                        >
                          {menu.stok} {menu.stok === 1 ? "unit" : "units"}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                        <button
                          onClick={() => handleEditMenu(menu)}
                          className="text-indigo-600 hover:text-indigo-900 mr-3"
                          disabled={actionLoading}
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => handleDeleteMenu(menu)}
                          className="text-red-600 hover:text-red-900"
                          disabled={actionLoading}
                        >
                          {actionLoading ? "Loading..." : "Hapus"}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Stats */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center">
                  <svg
                    className="w-5 h-5 text-white"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
                    />
                  </svg>
                </div>
              </div>
              <div className="ml-4">
                <h3 className="text-lg font-semibold text-gray-900">
                  Total Menu
                </h3>
                <p className="text-2xl font-bold text-blue-600">
                  {menus.length}
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
                  <svg
                    className="w-5 h-5 text-white"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                </div>
              </div>
              <div className="ml-4">
                <h3 className="text-lg font-semibold text-gray-900">
                  Menu Tersedia
                </h3>
                <p className="text-2xl font-bold text-green-600">
                  {menus.filter((menu) => menu.stok > 0).length}
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <div className="w-8 h-8 bg-red-500 rounded-full flex items-center justify-center">
                  <svg
                    className="w-5 h-5 text-white"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M6 18L18 6M6 6l12 12"
                    />
                  </svg>
                </div>
              </div>
              <div className="ml-4">
                <h3 className="text-lg font-semibold text-gray-900">
                  Stok Habis
                </h3>
                <p className="text-2xl font-bold text-red-600">
                  {menus.filter((menu) => menu.stok === 0).length}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Menu Modal */}
      <MenuModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleModalSave}
        menu={selectedMenu}
        loading={actionLoading}
        kategoris={kategoris}
      />
    </div>
  );
}

export default AdminMenuPage;
