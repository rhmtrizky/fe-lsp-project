"use client";

import { useState, useEffect } from "react";

export default function MenuModal({
  isOpen,
  onClose,
  onSave,
  menu = null,
  loading = false,
  kategoris = [],
}) {
  const [formData, setFormData] = useState({
    id_kategori: "",
    nama_menu: "",
    harga: "",
    stok: "",
  });
  const [errors, setErrors] = useState({});

  // Reset form when modal opens/closes or menu changes
  useEffect(() => {
    if (isOpen) {
      if (menu) {
        // Edit mode
        setFormData({
          id_kategori: menu.id_kategori || "",
          nama_menu: menu.nama_menu || "",
          harga: menu.harga || "",
          stok: menu.stok || "",
        });
      } else {
        // Create mode
        setFormData({
          id_kategori: "",
          nama_menu: "",
          harga: "",
          stok: "",
        });
      }
      setErrors({});
    }
  }, [isOpen, menu]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    // Clear error when user starts typing
    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: "",
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.id_kategori) {
      newErrors.id_kategori = "Kategori wajib dipilih";
    }

    if (!formData.nama_menu.trim()) {
      newErrors.nama_menu = "Nama menu wajib diisi";
    }

    if (!formData.harga) {
      newErrors.harga = "Harga wajib diisi";
    } else if (isNaN(formData.harga) || parseFloat(formData.harga) <= 0) {
      newErrors.harga = "Harga harus berupa angka positif";
    }

    if (!formData.stok && formData.stok !== "0") {
      newErrors.stok = "Stok wajib diisi";
    } else if (isNaN(formData.stok) || parseInt(formData.stok) < 0) {
      newErrors.stok = "Stok harus berupa angka 0 atau lebih";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    const submitData = {
      ...formData,
      harga: parseFloat(formData.harga),
      stok: parseInt(formData.stok),
    };

    onSave(submitData);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-white bg-opacity-70 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 w-full max-w-md mx-4">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-bold text-gray-900">
            {menu ? "Edit Menu" : "Tambah Menu Baru"}
          </h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600"
            disabled={loading}
          >
            <span className="sr-only">Tutup</span>
            <svg
              className="w-6 h-6"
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
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Kategori */}
          <div>
            <label
              htmlFor="id_kategori"
              className="block text-sm font-medium text-gray-700"
            >
              Kategori <span className="text-red-500">*</span>
            </label>
            <select
              id="id_kategori"
              name="id_kategori"
              value={formData.id_kategori}
              onChange={handleChange}
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
              disabled={loading}
            >
              <option value="">Pilih kategori...</option>
              {kategoris.map((kategori) => (
                <option key={kategori.id_kategori} value={kategori.id_kategori}>
                  {kategori.nama_kategori}
                </option>
              ))}
            </select>
            {errors.id_kategori && (
              <p className="mt-1 text-sm text-red-600">{errors.id_kategori}</p>
            )}
          </div>

          {/* Nama Menu */}
          <div>
            <label
              htmlFor="nama_menu"
              className="block text-sm font-medium text-gray-700"
            >
              Nama Menu <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              id="nama_menu"
              name="nama_menu"
              value={formData.nama_menu}
              onChange={handleChange}
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
              placeholder="Masukkan nama menu"
              disabled={loading}
            />
            {errors.nama_menu && (
              <p className="mt-1 text-sm text-red-600">{errors.nama_menu}</p>
            )}
          </div>

          {/* Harga */}
          <div>
            <label
              htmlFor="harga"
              className="block text-sm font-medium text-gray-700"
            >
              Harga <span className="text-red-500">*</span>
            </label>
            <input
              type="number"
              id="harga"
              name="harga"
              value={formData.harga}
              onChange={handleChange}
              min="1"
              step="0.01"
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
              placeholder="Masukkan harga menu"
              disabled={loading}
            />
            {errors.harga && (
              <p className="mt-1 text-sm text-red-600">{errors.harga}</p>
            )}
          </div>

          {/* Stok */}
          <div>
            <label
              htmlFor="stok"
              className="block text-sm font-medium text-gray-700"
            >
              Stok <span className="text-red-500">*</span>
            </label>
            <input
              type="number"
              id="stok"
              name="stok"
              value={formData.stok}
              onChange={handleChange}
              min="0"
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
              placeholder="Masukkan stok menu"
              disabled={loading}
            />
            {errors.stok && (
              <p className="mt-1 text-sm text-red-600">{errors.stok}</p>
            )}
          </div>

          {/* Buttons */}
          <div className="flex justify-end space-x-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
              disabled={loading}
            >
              Batal
            </button>
            <button
              type="submit"
              className="px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed"
              disabled={loading}
            >
              {loading ? (
                <span className="flex items-center">
                  <svg
                    className="animate-spin -ml-1 mr-3 h-4 w-4 text-white"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                  >
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                    ></circle>
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                    ></path>
                  </svg>
                  {menu ? "Menyimpan..." : "Menambah..."}
                </span>
              ) : menu ? (
                "Simpan"
              ) : (
                "Tambah"
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
