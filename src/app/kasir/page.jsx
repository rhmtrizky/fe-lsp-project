"use client";

import { useState, useEffect } from "react";
import { useAuth } from "../../hooks/useAuth";
import { getAllMenu } from "../../services/menu";
import { getAllKategori } from "../../services/kategori";
import { getAllPelanggan } from "../../services/user";
import { createPesananMulti } from "../../services/pesanan";
import PesananModal from "../../components/PesananModal";

function KasirPage() {
  const { user } = useAuth();
  const [menus, setMenus] = useState([]);
  const [kategoris, setKategoris] = useState([]);
  const [pelanggans, setPelanggans] = useState([]);
  const [filteredMenus, setFilteredMenus] = useState([]);
  const [selectedKategori, setSelectedKategori] = useState("all");
  const [cart, setCart] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");

  // Modal states
  const [showPesananModal, setShowPesananModal] = useState(false);
  const [selectedPesananId, setSelectedPesananId] = useState(null);

  // Customer info
  const [customerInfo, setCustomerInfo] = useState({
    id_customer: "",
    nama_pelanggan: "",
    no_hp: "",
    catatan: "",
    metode_pembayaran: "Cash",
    bayar_sekarang: "bayar", // "bayar" atau "nanti"
  });

  useEffect(() => {
    fetchData();
  }, []);

  useEffect(() => {
    filterMenus();
  }, [selectedKategori, searchTerm, menus]);

  const fetchData = async () => {
    setLoading(true);
    try {
      const [menuResult, kategoriResult, pelangganResult] = await Promise.all([
        getAllMenu(),
        getAllKategori(),
        getAllPelanggan(),
      ]);

      if (menuResult.success) {
        setMenus(menuResult.data);
      }

      if (kategoriResult.success) {
        setKategoris(kategoriResult.data.data);
      }

      if (pelangganResult.success) {
        setPelanggans(pelangganResult.data);
      }
    } catch (error) {
      console.error("Error fetching data:", error);
    } finally {
      setLoading(false);
    }
  };

  const filterMenus = () => {
    console.log("menus", menus);
    let filtered = menus;

    // Filter by category
    if (selectedKategori !== "all") {
      filtered = filtered.filter(
        (menu) => menu.id_kategori == selectedKategori
      );
    }

    // Filter by search term
    if (searchTerm) {
      filtered = filtered.filter((menu) =>
        menu.nama_menu.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    setFilteredMenus(filtered);
  };

  const addToCart = (menu) => {
    const existingItem = cart.find((item) => item.id_menu === menu.id_menu);

    if (existingItem) {
      // Check stock availability
      if (existingItem.jumlah >= menu.stok) {
        alert(`Stok ${menu.nama_menu} tidak mencukupi. Tersedia: ${menu.stok}`);
        return;
      }

      setCart(
        cart.map((item) =>
          item.id_menu === menu.id_menu
            ? { ...item, jumlah: item.jumlah + 1 }
            : item
        )
      );
    } else {
      if (menu.stok <= 0) {
        alert(`${menu.nama_menu} sedang habis`);
        return;
      }

      setCart([
        ...cart,
        {
          id_menu: menu.id_menu,
          nama_menu: menu.nama_menu,
          harga: menu.harga,
          jumlah: 1,
          stok: menu.stok,
        },
      ]);
    }
  };

  const removeFromCart = (id_menu) => {
    setCart(cart.filter((item) => item.id_menu !== id_menu));
  };

  const updateCartItemQuantity = (id_menu, newQuantity) => {
    if (newQuantity <= 0) {
      removeFromCart(id_menu);
      return;
    }

    const menuItem = menus.find((menu) => menu.id_menu === id_menu);
    if (newQuantity > menuItem.stok) {
      alert(
        `Stok ${menuItem.nama_menu} tidak mencukupi. Tersedia: ${menuItem.stok}`
      );
      return;
    }

    setCart(
      cart.map((item) =>
        item.id_menu === id_menu ? { ...item, jumlah: newQuantity } : item
      )
    );
  };

  const getTotalAmount = () => {
    return cart.reduce((total, item) => total + item.harga * item.jumlah, 0);
  };

  const getTotalItems = () => {
    return cart.reduce((total, item) => total + item.jumlah, 0);
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      minimumFractionDigits: 0,
    }).format(amount);
  };

  const handleSubmitOrder = async () => {
    if (cart.length === 0) {
      alert("Keranjang masih kosong");
      return;
    }

    setSubmitting(true);
    try {
      const orderData = {
        id_user: user?.id || null,
        id_customer: Number(customerInfo.id_customer) || null,
        catatan: customerInfo.catatan,
        metode_pembayaran: customerInfo.metode_pembayaran,
        status_pembayaran:
          customerInfo.bayar_sekarang === "bayar"
            ? "Sudah Bayar"
            : "Belum Bayar",
        items: cart.map((item) => ({
          id_menu: item.id_menu,
          jumlah: item.jumlah,
        })),
      };

      const result = await createPesananMulti(orderData);

      if (result.success) {
        alert("Pesanan berhasil dibuat!");
        setCart([]);
        setCustomerInfo({
          id_customer: "",
          nama_pelanggan: "",
          no_hp: "",
          catatan: "",
          metode_pembayaran: "Cash",
          bayar_sekarang: "bayar",
        });

        // Show order receipt
        const pesananId = result.data.data.pesanan.id_pesanan;
        setSelectedPesananId(pesananId);
        setShowPesananModal(true);

        // Refresh menu data to update stock
        fetchData();
      } else {
        alert(`Gagal membuat pesanan: ${result.message}`);
      }
    } catch (error) {
      console.error("Error submitting order:", error);
      alert("Terjadi kesalahan saat membuat pesanan");
    } finally {
      setSubmitting(false);
    }
  };

  const clearCart = () => {
    setCart([]);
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
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <h1 className="text-2xl font-bold text-gray-900">
              Sistem Kasir - Dapur Bunda Bahagia
            </h1>
            <div className="text-sm text-gray-600">
              Kasir: <span className="font-medium">{user?.fullname}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Side - Menu List */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow-sm p-6">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-semibold text-gray-900">Menu</h2>
                <div className="text-sm text-gray-500">
                  {filteredMenus.length} item
                </div>
              </div>

              {/* Search and Filter */}
              <div className="flex flex-col sm:flex-row gap-4 mb-6">
                <div className="flex-1">
                  <input
                    type="text"
                    placeholder="Cari menu..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                  />
                </div>
                <div className="w-full sm:w-48">
                  <select
                    value={selectedKategori}
                    onChange={(e) => setSelectedKategori(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                  >
                    <option value="all">Semua Kategori</option>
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

              {/* Menu Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredMenus.map((menu) => (
                  <button
                    key={menu.id_menu}
                    onClick={() => addToCart(menu)}
                    className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow cursor-pointer text-left w-full"
                  >
                    <h3 className="font-medium text-gray-900 mb-1">
                      {menu.nama_menu}
                    </h3>
                    <p className="text-sm text-gray-600 mb-2">
                      {menu.nama_kategori}
                    </p>
                    <div className="flex justify-between items-center">
                      <span className="text-lg font-bold text-indigo-600">
                        {formatCurrency(menu.harga)}
                      </span>
                      <span
                        className={`text-xs px-2 py-1 rounded-full ${
                          menu.stok > 0
                            ? "bg-green-100 text-green-800"
                            : "bg-red-100 text-red-800"
                        }`}
                      >
                        Stok: {menu.stok}
                      </span>
                    </div>
                  </button>
                ))}
              </div>

              {filteredMenus.length === 0 && (
                <div className="text-center py-8 text-gray-500">
                  <p>Tidak ada menu yang ditemukan</p>
                </div>
              )}
            </div>
          </div>

          {/* Right Side - Cart */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-sm p-6 sticky top-6">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-semibold text-gray-900">
                  Keranjang ({getTotalItems()})
                </h2>
                {cart.length > 0 && (
                  <button
                    onClick={clearCart}
                    className="text-sm text-red-600 hover:text-red-800"
                  >
                    Kosongkan
                  </button>
                )}
              </div>

              {/* Cart Items */}
              <div className="space-y-3 max-h-64 overflow-y-auto mb-4">
                {cart.map((item) => (
                  <div
                    key={item.id_menu}
                    className="flex items-center justify-between border-b pb-2"
                  >
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-gray-900 truncate">
                        {item.nama_menu}
                      </p>
                      <p className="text-sm text-gray-600">
                        {formatCurrency(item.harga)}
                      </p>
                    </div>
                    <div className="flex items-center space-x-2 ml-2">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          updateCartItemQuantity(item.id_menu, item.jumlah - 1);
                        }}
                        className="text-gray-500 hover:text-gray-700 w-6 h-6 flex items-center justify-center border rounded"
                      >
                        -
                      </button>
                      <span className="w-8 text-center text-sm">
                        {item.jumlah}
                      </span>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          updateCartItemQuantity(item.id_menu, item.jumlah + 1);
                        }}
                        className="text-gray-500 hover:text-gray-700 w-6 h-6 flex items-center justify-center border rounded"
                      >
                        +
                      </button>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          removeFromCart(item.id_menu);
                        }}
                        className="text-red-500 hover:text-red-700 ml-2"
                      >
                        <svg
                          className="w-4 h-4"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="2"
                            d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                          />
                        </svg>
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {cart.length === 0 && (
                <div className="text-center py-8 text-gray-500">
                  <svg
                    className="w-12 h-12 mx-auto mb-2 text-gray-300"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M3 3h2l.4 2M7 13h10l4-8H5.4m0 0L7 13m0 0l-2.5 5M7 13h10"
                    />
                  </svg>
                  <p>Keranjang kosong</p>
                </div>
              )}

              {/* Customer Info */}
              {cart.length > 0 && (
                <div className="space-y-3 mb-4">
                  <div>
                    <label
                      htmlFor="pelanggan"
                      className="block text-sm font-medium text-gray-700 mb-1"
                    >
                      Pilih Pelanggan (Opsional)
                    </label>
                    <select
                      id="pelanggan"
                      value={customerInfo.id_customer}
                      onChange={(e) =>
                        setCustomerInfo({
                          ...customerInfo,
                          id_customer: e.target.value,
                        })
                      }
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-sm"
                    >
                      <option value="">Pilih pelanggan...</option>
                      {pelanggans.map((pelanggan) => (
                        <option
                          key={pelanggan.id_customer}
                          value={pelanggan.id_customer}
                        >
                          {pelanggan.fullname} - {pelanggan.no_hp}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label
                      htmlFor="catatan"
                      className="block text-sm font-medium text-gray-700 mb-1"
                    >
                      Catatan
                    </label>
                    <textarea
                      id="catatan"
                      value={customerInfo.catatan}
                      onChange={(e) =>
                        setCustomerInfo({
                          ...customerInfo,
                          catatan: e.target.value,
                        })
                      }
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-sm"
                      rows="2"
                      placeholder="Catatan pesanan..."
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="metode_pembayaran"
                      className="block text-sm font-medium text-gray-700 mb-1"
                    >
                      Metode Pembayaran
                    </label>
                    <select
                      id="metode_pembayaran"
                      value={customerInfo.metode_pembayaran}
                      onChange={(e) =>
                        setCustomerInfo({
                          ...customerInfo,
                          metode_pembayaran: e.target.value,
                        })
                      }
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-sm"
                    >
                      <option value="Cash">Cash</option>
                      <option value="Transfer">Transfer</option>
                      <option value="QRIS">QRIS</option>
                      <option value="Debit">Kartu Debit</option>
                      <option value="Credit">Kartu Kredit</option>
                    </select>
                  </div>
                  <div>
                    <fieldset>
                      <legend className="block text-sm font-medium text-gray-700 mb-1">
                        Status Pembayaran
                      </legend>
                      <div className="space-y-2">
                        <label className="flex items-center">
                          <input
                            type="radio"
                            name="bayar_sekarang"
                            value="bayar"
                            checked={customerInfo.bayar_sekarang === "bayar"}
                            onChange={(e) =>
                              setCustomerInfo({
                                ...customerInfo,
                                bayar_sekarang: e.target.value,
                              })
                            }
                            className="mr-2 text-indigo-600 focus:ring-indigo-500"
                          />
                          <span className="text-sm text-gray-700">
                            Bayar Sekarang
                          </span>
                        </label>
                        <label className="flex items-center">
                          <input
                            type="radio"
                            name="bayar_sekarang"
                            value="nanti"
                            checked={customerInfo.bayar_sekarang === "nanti"}
                            onChange={(e) =>
                              setCustomerInfo({
                                ...customerInfo,
                                bayar_sekarang: e.target.value,
                              })
                            }
                            className="mr-2 text-indigo-600 focus:ring-indigo-500"
                          />
                          <span className="text-sm text-gray-700">
                            Bayar Nanti
                          </span>
                        </label>
                      </div>
                    </fieldset>
                  </div>
                </div>
              )}

              {/* Total */}
              {cart.length > 0 && (
                <div className="border-t pt-4 mb-4">
                  <div className="flex justify-between items-center text-lg font-bold">
                    <span>Total</span>
                    <span>{formatCurrency(getTotalAmount())}</span>
                  </div>
                </div>
              )}

              {/* Checkout Button */}
              <button
                onClick={handleSubmitOrder}
                disabled={cart.length === 0 || submitting}
                className="w-full bg-indigo-600 text-white py-3 px-4 rounded-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 disabled:bg-gray-300 disabled:cursor-not-allowed font-medium"
              >
                {submitting ? "Memproses..." : "Proses Pesanan"}
              </button>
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

export default KasirPage;
