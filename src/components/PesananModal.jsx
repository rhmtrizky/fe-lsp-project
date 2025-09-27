"use client";

import { useState, useEffect } from "react";
import { getPesananDetail } from "../services/pesanan";

export default function PesananModal({
  isOpen,
  onClose,
  pesananId,
}) {
  const [pesananDetail, setPesananDetail] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (isOpen && pesananId) {
      fetchPesananDetail();
    }
  }, [isOpen, pesananId]);

  const fetchPesananDetail = async () => {
    setLoading(true);
    try {
      const result = await getPesananDetail(pesananId);
      if (result.success) {
        setPesananDetail(result.data.data);
      } else {
        console.error("Error fetching pesanan detail:", result.message);
      }
    } catch (error) {
      console.error("Error fetching pesanan detail:", error);
    } finally {
      setLoading(false);
    }
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      minimumFractionDigits: 0,
    }).format(amount);
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("id-ID", {
      year: "numeric",
      month: "long",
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

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-white bg-opacity-70 overflow-y-auto h-full w-full z-50 flex items-center justify-center">
      <div className="relative mx-auto p-6 border w-full max-w-2xl shadow-lg rounded-lg bg-white">
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-gray-900">Detail Pesanan</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600"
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
              />
            </svg>
          </button>
        </div>

        {/* Content */}
        {loading ? (
          <div className="flex justify-center items-center h-48">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-500"></div>
          </div>
        ) : pesananDetail ? (
          <div className="space-y-6">
            {/* Receipt Header */}
            <div className="text-center border-b pb-4">
              <h3 className="text-xl font-bold">Dapur Bunda Bahagia</h3>
              <p className="text-sm text-gray-600">Sistem Kasir Digital</p>
            </div>

            {/* Order Info */}
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <p>
                  <span className="font-medium">No. Pesanan:</span> #
                  {pesananDetail.pesanan.id_pesanan}
                </p>
                <p>
                  <span className="font-medium">Tanggal:</span>{" "}
                  {formatDate(pesananDetail.pesanan.created_at)}
                </p>
                <p>
                  <span className="font-medium">Kasir:</span>{" "}
                  {pesananDetail.pesanan.nama_kasir || "System"}
                </p>
              </div>
              <div>
               
                <p className="mt-1">
                  <span className="font-medium">Pembayaran:</span>{" "}
                  {getPaymentStatusBadge(
                    pesananDetail.pesanan.status_pembayaran
                  )}
                </p>
                {pesananDetail.pesanan.nama_pelanggan && (
                  <p>
                    <span className="font-medium">Pelanggan:</span>{" "}
                    {pesananDetail.pesanan.nama_pelanggan}
                  </p>
                )}
              </div>
            </div>

            {/* Items Table */}
            <div className="border-t pt-4">
              <h4 className="font-medium text-gray-900 mb-3">Detail Pesanan</h4>
              <div className="overflow-hidden border rounded-lg">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Menu
                      </th>
                      <th className="px-4 py-2 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Qty
                      </th>
                      <th className="px-4 py-2 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Harga
                      </th>
                      <th className="px-4 py-2 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Subtotal
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {pesananDetail.items.map((item, index) => (
                      <tr key={index}>
                        <td className="px-4 py-3 text-sm text-gray-900">
                          {item.nama_menu}
                        </td>
                        <td className="px-4 py-3 text-sm text-center text-gray-900">
                          {item.jumlah}
                        </td>
                        <td className="px-4 py-3 text-sm text-right text-gray-900">
                          {formatCurrency(item.harga)}
                        </td>
                        <td className="px-4 py-3 text-sm text-right text-gray-900">
                          {formatCurrency(item.subtotal)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Total Section */}
            <div className="border-t pt-4">
              <div className="flex justify-between items-center text-lg font-bold">
                <span>Total</span>
                <span>{formatCurrency(pesananDetail.pesanan.total_harga)}</span>
              </div>
              {pesananDetail.pesanan.metode_pembayaran && (
                <div className="flex justify-between items-center text-sm mt-1">
                  <span className="text-gray-600">Metode Pembayaran:</span>
                  <span>{pesananDetail.pesanan.metode_pembayaran}</span>
                </div>
              )}
            </div>

            {/* Notes */}
            {pesananDetail.pesanan.catatan && (
              <div className="border-t pt-4">
                <p className="text-sm">
                  <span className="font-medium">Catatan:</span>{" "}
                  {pesananDetail.pesanan.catatan}
                </p>
              </div>
            )}

            {/* Footer */}
            <div className="text-center border-t pt-4 text-xs text-gray-500">
              <p>Terima kasih atas kunjungan Anda!</p>
              <p>Semoga hari Anda menyenangkan</p>
            </div>
          </div>
        ) : (
          <div className="text-center text-gray-500">
            <p>Tidak dapat memuat detail pesanan</p>
          </div>
        )}

        {/* Actions */}
        <div className="flex justify-end space-x-3 mt-6 pt-4 border-t">
          <button
            onClick={onClose}
            className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md shadow-sm hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
          >
            Tutup
          </button>
          <button
            onClick={() => window.print()}
            className="px-4 py-2 text-sm font-medium text-white bg-indigo-600 border border-transparent rounded-md shadow-sm hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
          >
            Print Receipt
          </button>
        </div>
      </div>
    </div>
  );
}
