
import { useEffect, useState } from "react";
import {
  Search,
  FileSpreadsheet,
  Eye,
  Pencil,
  Download,
  FileText,
  Loader2,
  Trash2,
} from "lucide-react";
import {
  getInvoices,
  getInvoicePDFUrl,
  deleteInvoice
} from "../services/invoiceService";
import type { Invoice } from "../types/invoice";
import { useNavigate } from "react-router-dom";
import { exportInvoicesToExcel } from "../services/excelService";
import Toast, { type ToastSeverity } from "../components/common/Toast";
export default function Invoices() {
  const [search, setSearch] = useState("");
  const [invoices, setInvoices] = useState<Invoice[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [toast, setToast] = useState({
    open: false,
    message: "",
    severity: "success" as ToastSeverity,
  });
  const [deleteTarget, setDeleteTarget] = useState<{
    id: string;
    billNumber: string;
  } | null>(null);

  const showToast = (message: string, severity: ToastSeverity) => {
    setToast({ open: true, message, severity });
  };
  const handleViewPDF = (invoiceId: string) => {
    window.open(getInvoicePDFUrl(invoiceId), "_blank");
  };
const handleDelete = async () => {
    if (!deleteTarget) return;

    try {
        setDeleting(true);

        await deleteInvoice(deleteTarget.id);

        setInvoices((prev) =>
            prev.filter((invoice) => invoice._id !== deleteTarget.id)
        );

        showToast("Invoice deleted successfully!", "success");
        setDeleteTarget(null);
    } catch (error) {
        showToast(
            error instanceof Error ? error.message : "Failed to delete invoice.",
            "error"
        );
    } finally {
        setDeleting(false);
    }
};
  const handleDownloadPDF = (invoiceId: string) => {
    window.location.href = getInvoicePDFUrl(invoiceId, true);
  };
  const navigate = useNavigate();
  const handleEdit = (invoiceId: string) => {
    navigate(`/invoices/${invoiceId}/edit`);
  };
  useEffect(() => {
    const fetchInvoices = async () => {
      try {
        setLoading(true);
        const data = await getInvoices();
        setInvoices(data);
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Failed to load invoices."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchInvoices();
  }, []);

  const filteredInvoices = invoices.filter((invoice) =>
    `${invoice.billNumber} ${invoice.to}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

const [exportModalOpen, setExportModalOpen] = useState(false);
const [exportPeriod, setExportPeriod] = useState<
  "daily" | "weekly" | "monthly" | "yearly" | "all"
>("monthly");
const [selectedClient, setSelectedClient] = useState("all");
const uniqueClients = [
  ...new Set(invoices.map((invoice) => invoice.to.trim()).filter(Boolean)),
].sort((a, b) => a.localeCompare(b));
const [deleting, setDeleting] = useState(false);
const handleExportClientReport = () => {
  const now = new Date();

  const startOfWeek = new Date(now);
  const day = now.getDay();
  const diff = day === 0 ? -6 : 1 - day;
  startOfWeek.setDate(now.getDate() + diff);
  startOfWeek.setHours(0, 0, 0, 0);

  const isWithinPeriod = (invoice: Invoice) => {
    if (exportPeriod === "all") return true;

const invoiceDate = new Date(invoice.billDate);
invoiceDate.setHours(0, 0, 0, 0);

    if (Number.isNaN(invoiceDate.getTime())) return false;

    if (exportPeriod === "daily") {
      return invoiceDate.toDateString() === now.toDateString();
    }

    if (exportPeriod === "weekly") {
      const endOfWeek = new Date(startOfWeek);
      endOfWeek.setDate(startOfWeek.getDate() + 7);

      return invoiceDate >= startOfWeek && invoiceDate < endOfWeek;
    }

    if (exportPeriod === "monthly") {
      return (
        invoiceDate.getMonth() === now.getMonth() &&
        invoiceDate.getFullYear() === now.getFullYear()
      );
    }

    return invoiceDate.getFullYear() === now.getFullYear();
  };

  const reportInvoices = invoices.filter((invoice) => {
    const matchesClient =
      selectedClient === "all" ||
      invoice.to.trim() === selectedClient;

    return matchesClient && isWithinPeriod(invoice);
  });

  if (reportInvoices.length === 0) {
    showToast("No invoices found for this selection.", "error");
    return;
  }

  exportInvoicesToExcel(reportInvoices);
  setExportModalOpen(false);

  showToast("Excel report downloaded successfully!", "success");
};

  return (
    <div className="mx-auto max-w-6xl space-y-6 p-5">
      {/* Page Header */}
      {/* Page Header */}
<div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-blue-100 bg-gradient-to-r from-blue-50 via-white to-indigo-50 p-5 shadow-sm">

  <div className="flex items-center gap-3">
    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600 text-white shadow-md shadow-blue-200">
      <FileText size={23} />
    </div>

    <div>
      <h1 className="mt-0.5 text-2xl font-extrabold tracking-tight text-slate-900">
        Invoices
      </h1>

      <p className="mt-1 text-sm text-slate-500">
        View and manage all generated invoices.
      </p>
    </div>
  </div>

  <button
    type="button"
    onClick={() => setExportModalOpen(true)}
    disabled={invoices.length === 0}
    className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-emerald-600 to-green-600 px-5 py-3 text-sm font-semibold text-white shadow-md shadow-green-200 transition-all duration-200 hover:-translate-y-0.5 hover:from-emerald-700 hover:to-green-700 hover:shadow-lg disabled:cursor-not-allowed disabled:opacity-50"
  >
    <FileSpreadsheet size={18} />
    Export Excel
  </button>

</div>

   {/* Search */}
<div className="group flex items-center gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3 shadow-sm transition-all duration-200 focus-within:border-blue-400 focus-within:ring-4 focus-within:ring-blue-50 hover:border-slate-300">
  <Search
    size={20}
    className="shrink-0 text-slate-400 transition-colors group-focus-within:text-blue-600"
  />

  <input
    type="text"
    value={search}
    onChange={(e) => setSearch(e.target.value)}
    placeholder="Search by bill number or client name..."
    className="w-full bg-transparent text-sm text-slate-700 outline-none placeholder:text-slate-400"
  />
</div>

     <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
  {/* Section Header */}
  <div className="flex items-center justify-between border-b border-slate-100 bg-gradient-to-r from-slate-50 to-blue-50/50 px-5 py-4">
    <div className="flex items-center gap-3">
      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-100 text-blue-600">
        <FileText size={20} />
      </div>
      <div>
        <h2 className="font-bold text-slate-800">All Invoices</h2>
        <p className="text-xs text-slate-500">Manage your billing records</p>
      </div>
    </div>

    <span className="rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold text-blue-700">
      {filteredInvoices.length} invoices
    </span>
  </div>

  {loading ? (
    <div className="flex items-center justify-center gap-2 py-16 text-slate-500">
      <Loader2 size={20} className="animate-spin text-blue-600" />
      Loading invoices...
    </div>
  ) : error ? (
    <div className="py-12 text-center">
      <p className="font-medium text-red-600">{error}</p>
      <p className="mt-1 text-sm text-slate-500">
        Please check that your backend server is running.
      </p>
    </div>
  ) : filteredInvoices.length === 0 ? (
    <div className="py-14 text-center">
      <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-100">
        <FileText size={28} className="text-slate-400" />
      </div>
      <p className="font-semibold text-slate-700">No invoices found</p>
      <p className="mt-1 text-sm text-slate-500">
        Try searching with another bill number or client name.
      </p>
    </div>
  ) : (
    <>
      {/* Mobile Invoice Cards */}
      <div className="divide-y divide-slate-100 lg:hidden">
        {filteredInvoices.map((invoice) => (
          <div
            key={invoice._id}
            className="space-y-3 p-4 transition-colors hover:bg-slate-50/70"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <p className="truncate font-semibold text-slate-800">
                  {invoice.to}
                </p>
                <p className="mt-1 text-xs font-medium text-blue-600">
                  #{invoice.billNumber}
                </p>
              </div>

              <span className="shrink-0 rounded-lg bg-emerald-50 px-3 py-1.5 text-sm font-bold text-emerald-700">
                ₹{invoice.grandTotal}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-3 rounded-xl bg-slate-50 p-3">
              <div>
                <p className="text-xs text-slate-400">Bill Date</p>
                <p className="mt-1 text-sm font-medium text-slate-700">
                  {invoice.billDate}
                </p>
              </div>
              <div>
                <p className="text-xs text-slate-400">Advance Payment</p>
                <p className="mt-1 text-sm font-medium text-slate-700">
                  ₹{invoice.advancePayment || "0"}
                </p>
              </div>
              <div>
  <p className="text-xs text-slate-400">Payable Amount</p>
  <p className="mt-1 text-sm font-bold text-emerald-700">
    ₹{invoice.payableAmount || "0"}
  </p>
</div>
            </div>

            <div className="grid grid-cols-4 gap-2 border-t border-slate-100 pt-3">
              <button
                onClick={() => handleViewPDF(invoice._id)}
                type="button"
                title="View invoice"
                className="flex items-center justify-center gap-1.5 rounded-lg bg-blue-50 py-2.5 text-xs font-semibold text-blue-700 transition hover:bg-blue-100"
              >
                <Eye size={16} />
                View
              </button>

              <button
                type="button"
                title="Edit invoice"
                onClick={() => handleEdit(invoice._id)}
                className="flex items-center justify-center gap-1.5 rounded-lg bg-amber-50 py-2.5 text-xs font-semibold text-amber-700 transition hover:bg-amber-100"
              >
                <Pencil size={16} />
                Edit
              </button>

              <button
                type="button"
                title="Delete invoice"
                onClick={() =>
                  setDeleteTarget({
                    id: invoice._id,
                    billNumber: invoice.billNumber,
                  })
                }
                className="flex items-center justify-center gap-1.5 rounded-lg bg-red-50 py-2.5 text-xs font-semibold text-red-700 transition hover:bg-red-100"
              >
                <Trash2 size={16} />
                Delete
              </button>

              <button
                type="button"
                title="Download PDF"
                onClick={() => handleDownloadPDF(invoice._id)}
                className="flex items-center justify-center gap-1.5 rounded-lg bg-emerald-50 py-2.5 text-xs font-semibold text-emerald-700 transition hover:bg-emerald-100"
              >
                <Download size={16} />
                PDF
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Desktop Invoice Table */}
      <div className="hidden overflow-x-auto lg:block">
        <table className="w-full min-w-[850px] text-left text-sm">
          <thead className="bg-slate-50 text-xs uppercase tracking-wider text-slate-500">
            <tr>
              <th className="px-5 py-4 font-semibold">Bill Number</th>
              <th className="px-5 py-4 font-semibold">Bill Date</th>
              <th className="px-5 py-4 font-semibold">To</th>
                            <th className="px-5 py-4 font-semibold">Grand Total</th>
              <th className="px-5 py-4 font-semibold">Advance Payment</th>

              <th className="px-5 py-4 font-semibold">Payable Amount</th>
              <th className="px-5 py-4 text-right font-semibold">
                Actions
              </th>
            </tr>
          </thead>

          <tbody className="divide-y divide-slate-100">
            {filteredInvoices.map((invoice) => (
              <tr
                key={invoice._id}
                className="transition-colors duration-150 hover:bg-blue-50/40"
              >
                <td className="px-5 py-4 font-semibold text-blue-700">
                  #{invoice.billNumber}
                </td>

                <td className="px-5 py-4 text-slate-600">
                  {invoice.billDate}
                </td>

                <td className="px-5 py-4 font-medium text-slate-800">
                  {invoice.to}
                </td>
                 <td className="px-5 py-4">
                  <span className="rounded-lg bg-emerald-50 px-3 py-1.5 font-bold  text-yellow-700">
                    ₹{invoice.grandTotal}
                  </span>
                </td>
                <td className="px-5 py-4 text-slate-600">
                  <span className="rounded-lg bg-emerald-50 px-3 py-1.5 font-bold text-yellow-700">
                    ₹{invoice.advancePayment || "0"}
                  </span>
                </td>
                <td className="px-5 py-4 font-bold text-emerald-700">
                  ₹{invoice.payableAmount || "0"}
                </td>

                <td className="px-5 py-4">
                  <div className="flex justify-end gap-2">
                    <button
                      type="button"
                      title="View invoice"
                      onClick={() => handleViewPDF(invoice._id)}
                      className="rounded-lg p-2 text-slate-500 transition hover:bg-blue-100 hover:text-blue-700"
                    >
                      <Eye size={17} />
                    </button>

                    <button
                      type="button"
                      title="Edit invoice"
                      onClick={() => handleEdit(invoice._id)}
                      className="rounded-lg p-2 text-slate-500 transition hover:bg-amber-100 hover:text-amber-700"
                    >
                      <Pencil size={17} />
                    </button>

                    <button
                      type="button"
                      title="Delete invoice"
                      onClick={() =>
                        setDeleteTarget({
                          id: invoice._id,
                          billNumber: invoice.billNumber,
                        })
                      }
                      className="rounded-lg p-2 text-slate-500 transition hover:bg-red-100 hover:text-red-700"
                    >
                      <Trash2 size={17} />
                    </button>

                    <button
                      type="button"
                      title="Download PDF"
                      onClick={() => handleDownloadPDF(invoice._id)}
                      className="rounded-lg p-2 text-slate-500 transition hover:bg-emerald-100 hover:text-emerald-700"
                    >
                      <Download size={17} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  )}
</div>

{exportModalOpen && (
  <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
    <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl">
      <div className="mb-5 flex items-center justify-between">
        <h2 className="text-lg font-semibold text-gray-900">
          Export Client Report
        </h2>

        <button
          type="button"
          onClick={() => setExportModalOpen(false)}
          className="text-gray-400 hover:text-gray-700"
        >
          ✕
        </button>
      </div>

      <div className="space-y-4">
        {/* Duration */}
        <div>
          <label className="mb-2 block text-sm font-medium text-gray-700">
            Select Duration
          </label>

          <select
            value={exportPeriod}
            onChange={(e) =>
              setExportPeriod(
                e.target.value as typeof exportPeriod
              )
            }
            className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm outline-none focus:border-green-500"
          >
            <option value="daily">Daily (Today)</option>
            <option value="weekly">Weekly (Current Week)</option>
            <option value="monthly">Monthly (Current Month)</option>
            <option value="yearly">Yearly (Current Year)</option>
            <option value="all">All</option>
          </select>
        </div>

        {/* Client */}
        <div>
          <label className="mb-2 block text-sm font-medium text-gray-700">
            Select Client
          </label>

          <select
            value={selectedClient}
            onChange={(e) => setSelectedClient(e.target.value)}
            className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm outline-none focus:border-green-500"
          >
            <option value="all">All Clients</option>

            {uniqueClients.map((client) => (
              <option key={client} value={client}>
                {client}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="mt-7 flex justify-end gap-3">
        <button
          type="button"
          onClick={() => setExportModalOpen(false)}
          className="rounded-lg border border-gray-300 px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50"
        >
          Cancel
        </button>

        <button
          type="button"
          disabled={!selectedClient}
          onClick={handleExportClientReport}
          className="flex items-center gap-2 rounded-lg bg-green-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-green-700 disabled:cursor-not-allowed disabled:opacity-50"
        >
          <FileSpreadsheet size={17} />
          Download Excel
        </button>
      </div>
    </div>
  </div>
)}

      {deleteTarget && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl">

            <h2 className="text-lg font-semibold text-gray-900">
              Delete Invoice?
            </h2>

            <p className="mt-2 text-sm leading-6 text-gray-500">
              Are you sure you want to delete invoice{" "}
              <span className="font-semibold text-gray-800">
                #{deleteTarget.billNumber}
              </span>
              ? This action cannot be undone.
            </p>

            <div className="mt-6 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setDeleteTarget(null)}
                className="rounded-lg border border-gray-300 px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50"
              >
                Cancel
              </button>

            <button
    type="button"
    onClick={handleDelete}
    disabled={deleting}
    className="rounded-lg bg-red-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-red-700 disabled:opacity-50"
>
    {deleting ? "Deleting..." : "Yes, Delete"}
</button>
            </div>
          </div>
        </div>
      )}

      <Toast
        open={toast.open}
        message={toast.message}
        severity={toast.severity}
        onClose={() => setToast((prev) => ({ ...prev, open: false }))}
      />
    </div>
  );
}
