"use client";

import { useState, useEffect } from "react";
import { withAdminAuth } from "../../../hooks/useAuth";
import {
  getAllUsers,
  getAllPelanggan,
  createUser,
  createCustomer,
  updateUser,
  deleteUser,
  updateCustomer,
  deletePelanggan,
} from "../../../services/user";
import UserModal from "../../../components/UserModal";

function AdminUserPage() {
  const [users, setUsers] = useState([]);
  const [pelanggan, setPelanggan] = useState([]);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);
  const [modalType, setModalType] = useState("user"); // 'user' or 'customer'
  const [activeTab, setActiveTab] = useState("users"); // 'users' or 'customers'
  const [error, setError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setLoading(true);
    try {
      const [usersResult, pelangganResult] = await Promise.all([
        getAllUsers(),
        getAllPelanggan(),
      ]);

      if (usersResult.success) {
        setUsers(usersResult.data);
      } else {
        setError(usersResult.message);
      }

      if (pelangganResult.success) {
        setPelanggan(pelangganResult.data);
      } else {
        setError(pelangganResult.message);
      }
    } catch (error) {
      setError("Gagal memuat data");
      console.error("Error loading data:", error);
    } finally {
      setLoading(false);
    }
  };

  const showMessage = (message, isError = false) => {
    if (isError) {
      setError(message);
      setSuccessMessage("");
    } else {
      setSuccessMessage(message);
      setError("");
    }
    setTimeout(() => {
      setError("");
      setSuccessMessage("");
    }, 3000);
  };

  const handleCreateUser = () => {
    setSelectedUser(null);
    setModalType("user");
    setIsModalOpen(true);
  };

  const handleCreateCustomer = () => {
    setSelectedUser(null);
    setModalType("customer");
    setIsModalOpen(true);
  };

  const handleEditUser = (user) => {
    setSelectedUser(user);
    setModalType("user");
    setIsModalOpen(true);
  };

  const handleEditCustomer = (customer) => {
    setSelectedUser(customer);
    setModalType("customer");
    setIsModalOpen(true);
  };

  const handleDeleteUser = async (user) => {
    if (
      !confirm(
        `Apakah Anda yakin ingin menghapus user "${
          user.fullname || user.username
        }"?`
      )
    ) {
      return;
    }

    setActionLoading(true);
    try {
      const result = await deleteUser(user.id_user);

      if (result.success) {
        showMessage(result.message);
        loadData(); // Reload data
      } else {
        showMessage(result.message, true);
      }
    } catch (error) {
      showMessage("Gagal menghapus user", true);
      console.error("Error deleting user:", error);
    } finally {
      setActionLoading(false);
    }
  };

  const handleDeleteCustomer = async (customer) => {
    if (
      !confirm(
        `Apakah Anda yakin ingin menghapus pelanggan "${customer.fullname}"?`
      )
    ) {
      return;
    }

    setActionLoading(true);
    try {
      const result = await deletePelanggan(customer.id_customer);

      if (result.success) {
        showMessage(result.message);
        loadData(); // Reload data
      } else {
        showMessage(result.message, true);
      }
    } catch (error) {
      showMessage("Gagal menghapus pelanggan", true);
      console.error("Error deleting customer:", error);
    } finally {
      setActionLoading(false);
    }
  };

  const handleModalSave = async (formData) => {
    setActionLoading(true);
    try {
      let result;

      if (modalType === "customer") {
        // Create or update customer
        if (selectedUser) {
          result = await updateCustomer(selectedUser.id_customer, formData);
        } else {
          result = await createCustomer(formData);
        }
      } else {
        // Create or update user
        if (selectedUser) {
          result = await updateUser(selectedUser.id_user, formData);
        } else {
          result = await createUser(formData);
        }
      }

      if (result.success) {
        showMessage(result.message);
        setIsModalOpen(false);
        loadData(); // Reload data
      } else {
        showMessage(result.message, true);
      }
    } catch (error) {
      showMessage("Gagal menyimpan data", true);
      console.error("Error saving:", error);
    } finally {
      setActionLoading(false);
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return "-";
    return new Date(dateString).toLocaleDateString("id-ID", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-indigo-500"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="md:flex md:items-center md:justify-between mb-6">
          <div className="flex-1 min-w-0">
            <h2 className="text-2xl font-bold leading-7 text-gray-900 sm:text-3xl sm:truncate">
              Manajemen User
            </h2>
          </div>
          <div className="mt-4 flex md:mt-0 md:ml-4 space-x-2">
            <button
              onClick={handleCreateUser}
              className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700"
            >
              Tambah User Baru
            </button>
            <button
              onClick={handleCreateCustomer}
              className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-green-600 hover:bg-green-700"
            >
              Tambah Pelanggan
            </button>
          </div>
        </div>

        {/* Messages */}
        {error && (
          <div className="mb-4 bg-red-50 border border-red-300 text-red-700 px-4 py-3 rounded relative">
            {error}
          </div>
        )}
        {successMessage && (
          <div className="mb-4 bg-green-50 border border-green-300 text-green-700 px-4 py-3 rounded relative">
            {successMessage}
          </div>
        )}

        {/* Tabs */}
        <div className="mb-6">
          <nav className="flex space-x-8">
            <button
              onClick={() => setActiveTab("users")}
              className={`py-2 px-1 border-b-2 font-medium text-sm ${
                activeTab === "users"
                  ? "border-indigo-500 text-indigo-600"
                  : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
              }`}
            >
              Users ({users.length})
            </button>
            <button
              onClick={() => setActiveTab("customers")}
              className={`py-2 px-1 border-b-2 font-medium text-sm ${
                activeTab === "customers"
                  ? "border-indigo-500 text-indigo-600"
                  : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
              }`}
            >
              Pelanggan ({pelanggan.length})
            </button>
          </nav>
        </div>

        {/* Users Table */}
        {activeTab === "users" && (
          <div className="bg-white shadow overflow-hidden sm:rounded-md">
            <div className="px-4 py-5 sm:p-6">
              <h3 className="text-lg leading-6 font-medium text-gray-900 mb-4">
                Daftar Users
              </h3>
              {users.length === 0 ? (
                <p className="text-gray-500 text-center py-4">
                  Tidak ada data user
                </p>
              ) : (
                <div className="overflow-x-auto">
                  <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          ID
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Nama Lengkap
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Username
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Role
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Dibuat
                        </th>
                        <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Aksi
                        </th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                      {users.map((user) => (
                        <tr key={user.id_user}>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                            {user.id_user}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                            {user.fullname}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                            {user.username}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <span
                              className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                                user.role === "admin"
                                  ? "bg-purple-100 text-purple-800"
                                  : "bg-blue-100 text-blue-800"
                              }`}
                            >
                              {user.role}
                            </span>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                            {formatDate(user.created_at)}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                            <button
                              onClick={() => handleEditUser(user)}
                              disabled={actionLoading}
                              className="text-indigo-600 hover:text-indigo-900 mr-3 disabled:opacity-50"
                            >
                              Edit
                            </button>
                            <button
                              onClick={() => handleDeleteUser(user)}
                              disabled={actionLoading}
                              className="text-red-600 hover:text-red-900 disabled:opacity-50"
                            >
                              Hapus
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Customers Table */}
        {activeTab === "customers" && (
          <div className="bg-white shadow overflow-hidden sm:rounded-md">
            <div className="px-4 py-5 sm:p-6">
              <h3 className="text-lg leading-6 font-medium text-gray-900 mb-4">
                Daftar Pelanggan
              </h3>
              {pelanggan.length === 0 ? (
                <p className="text-gray-500 text-center py-4">
                  Tidak ada data pelanggan
                </p>
              ) : (
                <div className="overflow-x-auto">
                  <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          ID
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Nama Lengkap
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Nomor HP
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Dibuat
                        </th>
                        <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Aksi
                        </th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                      {pelanggan.map((customer) => (
                        <tr key={customer.id_customer}>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                            {customer.id_customer}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                            {customer.fullname}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                            {customer.no_hp}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                            {formatDate(customer.created_at)}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                            <button
                              onClick={() => handleEditCustomer(customer)}
                              disabled={actionLoading}
                              className="text-indigo-600 hover:text-indigo-900 mr-3 disabled:opacity-50"
                            >
                              Edit
                            </button>
                            <button
                              onClick={() => handleDeleteCustomer(customer)}
                              disabled={actionLoading}
                              className="text-red-600 hover:text-red-900 disabled:opacity-50"
                            >
                              Hapus
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Modal */}
        <UserModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          onSave={handleModalSave}
          user={selectedUser}
          loading={actionLoading}
          type={modalType}
        />
      </div>
    </div>
  );
}

export default AdminUserPage;
