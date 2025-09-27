"use client";
import { useEffect, useState, useCallback } from "react";
import PropTypes from "prop-types";
import {
  getDashboardSummary,
  getRekapMingguan,
  getRekapBulanan,
  getRekapHarian,
  getTopMenu,
  getTopCustomer,
  getRekapKategori,
  getQuickInsights,
} from "../../../services/laporan";

const tabs = [
  { key: "dashboard", label: "Dashboard" },
  { key: "mingguan", label: "Rekap Mingguan" },
  { key: "bulanan", label: "Rekap Bulanan" },
  { key: "harian", label: "Rekap Harian" },
  { key: "top_menu", label: "Top Menu" },
  { key: "top_customer", label: "Top Customer" },
  { key: "kategori", label: "Kategori" },
  { key: "insights", label: "Insights" },
];

const today = new Date();
const formatDate = (d) => d.toISOString().slice(0, 10);
const firstDayMonth = new Date(today.getFullYear(), today.getMonth(), 1);

function exportCSV(filename, rows) {
  if (!rows || rows.length === 0) return;
  const headers = Object.keys(rows[0]);
  const lines = [headers.join(",")].concat(
    rows.map((r) => headers.map((h) => JSON.stringify(r[h] ?? "")).join(","))
  );
  const blob = new Blob(["\uFEFF" + lines.join("\n")], {
    type: "text/csv;charset=utf-8;",
  });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
}

// Summary cards extracted to satisfy lint (no inline component definition in render scope)
function SummaryCards({ summary }) {
  if (!summary) return null;
  const entries = Object.entries(summary);
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
      {entries.map(([k, v]) => (
        <div key={k} className="p-4 rounded-md border bg-white shadow-sm">
          <div className="text-xs uppercase tracking-wide text-gray-500 mb-1">
            {k.replace(/_/g, " ")}
          </div>
          <div className="text-lg font-semibold">{v ?? 0}</div>
        </div>
      ))}
    </div>
  );
}
SummaryCards.propTypes = {
  summary: PropTypes.object,
};

export default function LaporanAdminPage() {
  const [activeTab, setActiveTab] = useState("dashboard");
  const [startDate, setStartDate] = useState(formatDate(firstDayMonth));
  const [endDate, setEndDate] = useState(formatDate(today));
  const [limit, setLimit] = useState(10);

  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const loadData = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      let res;
      switch (activeTab) {
        case "dashboard":
          res = await getDashboardSummary();
          break;
        case "mingguan":
          res = await getRekapMingguan(startDate, endDate);
          break;
        case "bulanan":
          res = await getRekapBulanan(startDate, endDate);
          break;
        case "harian":
          res = await getRekapHarian(startDate, endDate);
          break;
        case "top_menu":
          res = await getTopMenu(startDate, endDate, limit);
          break;
        case "top_customer":
          res = await getTopCustomer(startDate, endDate, limit);
          break;
        case "kategori":
          res = await getRekapKategori(startDate, endDate);
          break;
        case "insights":
          res = await getQuickInsights(startDate, endDate);
          break;
        default:
          res = { success: false, message: "Tab tidak dikenal" };
      }
      if (!res.success) {
        setError(res.message || "Gagal memuat data");
        setData(null);
      } else {
        setData(res.data);
      }
    } catch (e) {
      setError(e.message || "Gagal memuat data");
      setData(null);
    } finally {
      setLoading(false);
    }
  }, [activeTab, startDate, endDate, limit]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const renderTable = (rows) => {
    if (!rows || rows.length === 0)
      return <div className="text-sm text-gray-500">Tidak ada data</div>;
    const cols = Object.keys(rows[0]);
    return (
      <div className="overflow-auto border rounded-md">
        <table className="min-w-full text-sm">
          <thead className="bg-gray-100">
            <tr>
              {cols.map((c) => (
                <th
                  key={c}
                  className="px-3 py-2 text-left font-semibold whitespace-nowrap"
                >
                  {c.replace(/_/g, " ")}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => {
              // generate deterministic key
              const key =
                r.id_pesanan ||
                r.id_menu ||
                r.id_customer ||
                r.periode ||
                r.tanggal ||
                r.minggu ||
                JSON.stringify(r);
              return (
                <tr key={key} className="border-t hover:bg-gray-50">
                  {cols.map((c) => (
                    <td
                      key={c}
                      className="px-3 py-1 align-top whitespace-nowrap"
                    >
                      {r[c] === null || r[c] === undefined || r[c] === ""
                        ? "-"
                        : r[c]}
                    </td>
                  ))}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    );
  };

  const currentRowsForExport = () => {
    if (!data) return [];
    if (activeTab === "dashboard") return [data];
    if (activeTab === "insights") {
      // insights terdiri dari beberapa bagian; gabungkan ringkas
      const rows = [];
      if (data.harian?.rekap)
        rows.push(...data.harian.rekap.map((r) => ({ tipe: "harian", ...r })));
      if (data.top_menu?.top_menu)
        rows.push(
          ...data.top_menu.top_menu.map((r) => ({ tipe: "top_menu", ...r }))
        );
      if (data.kategori?.rekap_kategori)
        rows.push(
          ...data.kategori.rekap_kategori.map((r) => ({
            tipe: "kategori",
            ...r,
          }))
        );
      return rows;
    }
    // Struktur umum: { rekap: [], top_menu: [], top_customer: [], rekap_kategori: [] }
    const possibleArrays = [
      "rekap",
      "top_menu",
      "top_customer",
      "rekap_kategori",
    ];
    for (const key of possibleArrays) {
      if (Array.isArray(data[key])) return data[key];
    }
    // Jika data sendiri array
    if (Array.isArray(data)) return data;
    return [];
  };

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-2xl font-bold text-gray-800">Laporan & Analitik</h1>

      {/* Tabs */}
      <div className="flex flex-wrap gap-2">
        {tabs.map((t) => (
          <button
            key={t.key}
            onClick={() => setActiveTab(t.key)}
            className={`px-4 py-2 rounded-md text-sm font-medium border transition ${
              activeTab === t.key
                ? "bg-indigo-600 text-white border-indigo-600"
                : "bg-white text-gray-700 hover:bg-gray-50 border-gray-300"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* Filters (kecuali dashboard) */}
      {activeTab !== "dashboard" && (
        <div className="bg-white border rounded-md p-4 flex flex-wrap gap-4 items-end">
          <div>
            <label
              htmlFor="startDate"
              className="block text-xs font-semibold text-gray-600 mb-1"
            >
              Start Date
            </label>
            <input
              type="date"
              id="startDate"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              className="border rounded px-2 py-1 text-sm"
            />
          </div>
          <div>
            <label
              htmlFor="endDate"
              className="block text-xs font-semibold text-gray-600 mb-1"
            >
              End Date
            </label>
            <input
              type="date"
              id="endDate"
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
              className="border rounded px-2 py-1 text-sm"
            />
          </div>
          {(activeTab === "top_menu" || activeTab === "top_customer") && (
            <div>
              <label
                htmlFor="limitInput"
                className="block text-xs font-semibold text-gray-600 mb-1"
              >
                Limit
              </label>
              <input
                type="number"
                min={1}
                max={100}
                value={limit}
                onChange={(e) => setLimit(Number(e.target.value))}
                id="limitInput"
                className="border rounded px-2 py-1 text-sm w-24"
              />
            </div>
          )}
          <button
            onClick={loadData}
            className="bg-indigo-600 text-white text-sm px-4 py-2 rounded-md hover:bg-indigo-700"
            disabled={loading}
          >
            {loading ? "Memuat..." : "Terapkan"}
          </button>
          <button
            onClick={() =>
              exportCSV(
                `${activeTab}-${startDate}_${endDate}.csv`,
                currentRowsForExport()
              )
            }
            className="bg-gray-200 text-gray-800 text-sm px-4 py-2 rounded-md hover:bg-gray-300"
            disabled={loading || currentRowsForExport().length === 0}
          >
            Export CSV
          </button>
        </div>
      )}

      {/* Content */}
      <div className="bg-white border rounded-md p-4 min-h-[300px]">
        {loading && <div className="text-sm text-gray-500">Memuat data...</div>}
        {error && !loading && (
          <div className="text-sm text-red-600">Error: {error}</div>
        )}
        {!loading && !error && (
          <div className="space-y-6">
            {activeTab === "dashboard" && <SummaryCards summary={data} />}
            {activeTab === "insights" && data && (
              <div className="space-y-8">
                <div>
                  <h2 className="font-semibold mb-2 text-gray-700 text-sm uppercase tracking-wide">
                    Rekap Harian
                  </h2>
                  {renderTable(data.harian?.rekap)}
                </div>
                <div>
                  <h2 className="font-semibold mb-2 text-gray-700 text-sm uppercase tracking-wide">
                    Top Menu
                  </h2>
                  {renderTable(data.top_menu?.top_menu)}
                </div>
                <div>
                  <h2 className="font-semibold mb-2 text-gray-700 text-sm uppercase tracking-wide">
                    Rekap Kategori
                  </h2>
                  {renderTable(data.kategori?.rekap_kategori)}
                </div>
              </div>
            )}
            {activeTab !== "dashboard" &&
              activeTab !== "insights" &&
              renderTable(
                // Cari array utama
                (() => {
                  if (!data) return [];
                  if (Array.isArray(data.rekap)) return data.rekap;
                  if (Array.isArray(data.top_menu)) return data.top_menu;
                  if (Array.isArray(data.top_customer))
                    return data.top_customer;
                  if (Array.isArray(data.rekap_kategori))
                    return data.rekap_kategori;
                  if (Array.isArray(data)) return data;
                  return [];
                })()
              )}
          </div>
        )}
      </div>
    </div>
  );
}
