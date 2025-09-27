"use client";

export default function UnauthorizedPage() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 px-4">
      <div className="max-w-md w-full text-center">
        <h1 className="text-3xl font-bold text-red-600 mb-4">Akses Ditolak</h1>
        <p className="text-gray-600 mb-6">
          Anda tidak memiliki hak akses untuk halaman ini. Jika Anda merasa ini
          sebuah kesalahan, silakan hubungi administrator.
        </p>
        <a
          href="/"
          className="inline-block px-5 py-2 rounded-md bg-indigo-600 text-white hover:bg-indigo-700 transition"
        >
          Kembali ke Beranda
        </a>
      </div>
    </div>
  );
}
