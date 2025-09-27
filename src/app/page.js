"use client";

import { useAuth } from "../hooks/useAuth";
import Link from "next/link";

export default function Home() {
  const { user, isLoggedIn, loading } = useAuth();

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
        {/* Hero Section */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-extrabold text-gray-900 mb-4">
            Selamat Datang di Dapur Bunda Bahagia
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Sistem manajemen dapur yang membantu Anda mengelola menu, pesanan,
            dan laporan dengan mudah.
          </p>
        </div>

        {/* User Greeting */}
        {isLoggedIn && (
          <div className="bg-white rounded-lg shadow p-6 mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-2">
              Halo, {user?.fullname}! 👋
            </h2>
            <p className="text-gray-600">
              {user?.role === "admin"
                ? "Anda login sebagai Administrator. Akses dashboard admin untuk mengelola sistem."
                : "Anda login sebagai Customer. Nikmati layanan kami!"}
            </p>
          </div>
        )}

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {/* Menu Management */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center mb-4">
              <span className="text-2xl">🍽️</span>
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              Manajemen Menu
            </h3>
            <p className="text-gray-600">
              Kelola menu makanan dan minuman dengan mudah, termasuk kategori
              dan harga.
            </p>
          </div>

          {/* Order Management */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
              <span className="text-2xl">📋</span>
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              Manajemen Pesanan
            </h3>
            <p className="text-gray-600">
              Proses pesanan pelanggan dengan sistem yang efisien dan
              terorganisir.
            </p>
          </div>

          {/* Reports */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center mb-4">
              <span className="text-2xl">📊</span>
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              Laporan
            </h3>
            <p className="text-gray-600">
              Dapatkan insights bisnis melalui laporan penjualan dan analisis
              data.
            </p>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="text-center">
          {isLoggedIn ? (
            <div className="space-y-4">
              {user?.role === "admin" && (
                <div>
                  <Link
                    href="/admin"
                    className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 mr-4"
                  >
                    Dashboard Admin
                  </Link>
                </div>
              )}
              <p className="text-gray-600">
                Selamat bekerja dengan sistem Dapur Bunda Bahagia!
              </p>
            </div>
          ) : (
            <div className="space-x-4">
              <Link
                href="/auth/login"
                className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700"
              >
                Login
              </Link>
              <Link
                href="/auth/register"
                className="inline-flex items-center px-6 py-3 border border-indigo-600 text-base font-medium rounded-md text-indigo-600 bg-white hover:bg-indigo-50"
              >
                Daftar Sekarang
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
