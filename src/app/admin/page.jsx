"use client";

import Link from "next/link";

function AdminPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-extrabold text-gray-900 mb-4">
            Dashboard Admin
          </h1>
          <p className="text-xl text-gray-600">
            Kelola semua aspek sistem Dapur Bunda Bahagia
          </p>
        </div>

        {/* Admin Menu Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* User Management */}
          <Link
            href="/admin/user"
            className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow duration-200"
          >
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
              <span className="text-2xl">👥</span>
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              Manajemen User
            </h3>
            <p className="text-gray-600">
              Kelola data pengguna sistem, termasuk admin dan customer.
            </p>
          </Link>

          {/* Category Management */}
          <Link
            href="/admin/kategori"
            className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow duration-200"
          >
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
              <span className="text-2xl">📂</span>
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              Manajemen Kategori
            </h3>
            <p className="text-gray-600">
              Kelola kategori menu untuk mengorganisir produk.
            </p>
          </Link>

          {/* Menu Management */}
          <Link
            href="/admin/menu"
            className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow duration-200"
          >
            <div className="w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center mb-4">
              <span className="text-2xl">🍽️</span>
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              Manajemen Menu
            </h3>
            <p className="text-gray-600">
              Kelola menu makanan dan minuman yang tersedia.
            </p>
          </Link>

          {/* Order Management */}
          <Link
            href="/admin/pesanan"
            className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow duration-200"
          >
            <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center mb-4">
              <span className="text-2xl">📋</span>
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              Manajemen Pesanan
            </h3>
            <p className="text-gray-600">
              Kelola pesanan dari customer dan status pengiriman.
            </p>
          </Link>

          {/* Reports */}
          <Link
            href="/admin/laporan"
            className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow duration-200"
          >
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4">
              <span className="text-2xl">📊</span>
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              Laporan
            </h3>
            <p className="text-gray-600">
              Lihat laporan penjualan dan analisis bisnis.
            </p>
          </Link>

          {/* Settings */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center mb-4">
              <span className="text-2xl">⚙️</span>
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              Pengaturan Sistem
            </h3>
            <p className="text-gray-600">
              Konfigurasi dan pengaturan sistem aplikasi.
            </p>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="mt-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">
            Statistik Cepat
          </h2>
          <div className="grid md:grid-cols-4 gap-6">
            <div className="bg-white rounded-lg shadow p-6">
              <div className="flex items-center">
                <div className="flex-shrink-0">
                  <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center">
                    <span className="text-white text-sm font-bold">👥</span>
                  </div>
                </div>
                <div className="ml-4">
                  <h3 className="text-lg font-semibold text-gray-900">
                    Total User
                  </h3>
                  <p className="text-2xl font-bold text-blue-600">-</p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow p-6">
              <div className="flex items-center">
                <div className="flex-shrink-0">
                  <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
                    <span className="text-white text-sm font-bold">🍽️</span>
                  </div>
                </div>
                <div className="ml-4">
                  <h3 className="text-lg font-semibold text-gray-900">
                    Total Menu
                  </h3>
                  <p className="text-2xl font-bold text-green-600">-</p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow p-6">
              <div className="flex items-center">
                <div className="flex-shrink-0">
                  <div className="w-8 h-8 bg-yellow-500 rounded-full flex items-center justify-center">
                    <span className="text-white text-sm font-bold">📋</span>
                  </div>
                </div>
                <div className="ml-4">
                  <h3 className="text-lg font-semibold text-gray-900">
                    Total Pesanan
                  </h3>
                  <p className="text-2xl font-bold text-yellow-600">-</p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow p-6">
              <div className="flex items-center">
                <div className="flex-shrink-0">
                  <div className="w-8 h-8 bg-purple-500 rounded-full flex items-center justify-center">
                    <span className="text-white text-sm font-bold">💰</span>
                  </div>
                </div>
                <div className="ml-4">
                  <h3 className="text-lg font-semibold text-gray-900">
                    Total Pendapatan
                  </h3>
                  <p className="text-2xl font-bold text-purple-600">-</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AdminPage;
