"use client";

import { useState, useEffect } from "react";

export default function KategoriModal({
  isOpen,
  onClose,
  onSave,
  kategori = null,
  loading = false,
}) {
  const [formData, setFormData] = useState({
    nama_kategori: "",
  });
  const [errors, setErrors] = useState({});

  // Reset form when modal opens/closes or kategori changes
  useEffect(() => {
    if (isOpen) {
      if (kategori) {
        // Edit mode
        setFormData({
          nama_kategori: kategori.nama_kategori || "",
        });
      } else {
        // Create mode
        setFormData({
          nama_kategori: "",
        });
      }
      setErrors({});
    }
  }, [isOpen, kategori]);

  // Handle input changes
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

  // Validate form
  const validateForm = () => {
    const newErrors = {};

    if (!formData.nama_kategori.trim()) {
      newErrors.nama_kategori = "Nama kategori wajib diisi";
    } else if (formData.nama_kategori.trim().length < 2) {
      newErrors.nama_kategori = "Nama kategori minimal 2 karakter";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Handle form submit
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    // Trim whitespace
    const cleanedData = {
      nama_kategori: formData.nama_kategori.trim(),
    };

    onSave(cleanedData);
  };

  // Handle close modal
  const handleClose = () => {
    if (!loading) {
      onClose();
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-white bg-opacity-70 overflow-y-auto h-full w-full z-50 flex items-center justify-center">
      <div className="relative mx-auto p-5 border w-96 shadow-lg rounded-md bg-white">
        {/* Header */}
        <div className="flex justify-between items-center pb-4 border-b">
          <h3 className="text-lg font-semibold text-gray-900">
            {kategori ? "Edit Kategori" : "Tambah Kategori Baru"}
          </h3>
          <button
            onClick={handleClose}
            disabled={loading}
            className="text-gray-400 hover:text-gray-600 disabled:cursor-not-allowed"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M6 18L18 6M6 6l12 12"
              ></path>
            </svg>
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="mt-4">
          <div className="space-y-4">
            {/* Nama Kategori */}
            <div>
              <label
                htmlFor="nama_kategori"
                className="block text-sm font-medium text-gray-700"
              >
                Nama Kategori *
              </label>
              <input
                id="nama_kategori"
                name="nama_kategori"
                type="text"
                value={formData.nama_kategori}
                onChange={handleChange}
                disabled={loading}
                className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm disabled:bg-gray-50 disabled:cursor-not-allowed"
                placeholder="Masukkan nama kategori"
              />
              {errors.nama_kategori && (
                <p className="mt-1 text-sm text-red-600">
                  {errors.nama_kategori}
                </p>
              )}
            </div>
          </div>

          {/* Buttons */}
          <div className="flex justify-end space-x-3 mt-6 pt-4 border-t">
            <button
              type="button"
              onClick={handleClose}
              disabled={loading}
              className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md shadow-sm hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:bg-gray-50 disabled:cursor-not-allowed"
            >
              Batal
            </button>
            <button
              type="submit"
              disabled={loading}
              className="px-4 py-2 text-sm font-medium text-white bg-indigo-600 border border-transparent rounded-md shadow-sm hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:bg-indigo-400 disabled:cursor-not-allowed flex items-center"
            >
              {loading ? (
                <>
                  <svg
                    className="animate-spin -ml-1 mr-2 h-4 w-4 text-white"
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
                  {kategori ? "Mengupdate..." : "Menyimpan..."}
                </>
              ) : kategori ? (
                "Update"
              ) : (
                "Simpan"
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
