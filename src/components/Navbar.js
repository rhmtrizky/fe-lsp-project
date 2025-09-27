"use client";

import { useAuth } from "../hooks/useAuth";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function Navbar() {
  const { user, isLoggedIn, logoutUser, loading } = useAuth();
  const router = useRouter();

  if (loading) {
    return (
      <nav className="bg-white shadow-lg">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center">
          <div className="animate-pulse h-6 bg-gray-200 rounded w-40" />
        </div>
      </nav>
    );
  }

  console.log("user:", user);
  console.log("isLoggedIn:", isLoggedIn);

  const handleLogout = () => {
    logoutUser();
    router.push("/auth/login");
  };

  return (
    <nav className="bg-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between h-16">
          {/* Logo */}
          <div className="flex items-center">
            <Link href="/" className="flex-shrink-0">
              <h1 className="text-xl font-bold text-gray-800">
                Dapur Bunda Bahagia
              </h1>
            </Link>
          </div>

          {/* Navigation Items */}
          <div className="flex items-center space-x-4">
            {isLoggedIn ? (
              <>
                {/* User Info */}
                <div className="flex items-center space-x-2">
                  <span className="text-sm text-gray-600">
                    Halo, {user?.fullname}
                  </span>
                  {user?.role === "admin" && (
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-indigo-100 text-indigo-800">
                      Admin
                    </span>
                  )}
                </div>

                {/* Admin Dashboard Link */}
                {user?.role === "admin" && (
                  <Link
                    href="/admin"
                    className="text-gray-600 hover:text-gray-900 px-3 py-2 rounded-md text-sm font-medium"
                  >
                    Dashboard Admin
                  </Link>
                )}

                {/* Kasir Link - for both admin and kasir */}
                {(user?.role === "admin" || user?.role === "kasir") && (
                  <Link
                    href="/kasir"
                    className="bg-indigo-500 hover:bg-indigo-700 text-white px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200"
                  >
                    Kasir
                  </Link>
                )}

                {/* Logout Button */}
                <button
                  onClick={handleLogout}
                  className="bg-red-500 hover:bg-red-700 text-white font-bold py-2 px-4 rounded text-sm"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                {/* Login/Register Links */}
                <Link
                  href="/auth/login"
                  className="text-gray-600 hover:text-gray-900 px-3 py-2 rounded-md text-sm font-medium"
                >
                  Login
                </Link>
                <Link
                  href="/auth/register"
                  className="bg-indigo-500 hover:bg-indigo-700 text-white font-bold py-2 px-4 rounded text-sm"
                >
                  Register
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
