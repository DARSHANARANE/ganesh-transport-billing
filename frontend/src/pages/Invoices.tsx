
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

  const getPeriod = (invoice: Invoice) =>
    `${invoice.summaryFrom} - ${invoice.summaryTo}`;

  return (
    <div className="mx-auto max-w-6xl space-y-6 p-5">
      {/* Page Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Invoices</h1>
          <p className="mt-1 text-sm text-gray-500">
            View and manage all generated invoices.
          </p>
        </div>

        <button
          type="button"
          onClick={() => exportInvoicesToExcel(filteredInvoices)}
          disabled={filteredInvoices.length === 0}
          className="flex items-center gap-2 rounded-lg bg-green-600 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-green-700 disabled:cursor-not-allowed disabled:opacity-50"
        >
          <FileSpreadsheet size={18} />
          Export Excel
        </button>
      </div>

      {/* Search */}
      <div className="flex items-center gap-3 rounded-xl border border-gray-200 bg-white px-4 py-3">
        <Search size={19} className="shrink-0 text-gray-400" />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search by bill number or client name..."
          className="w-full text-sm outline-none"
        />
      </div>

      {/* Invoice List */}
      <div className="overflow-hidden rounded-xl border border-gray-200 bg-white">
        <div className="flex items-center justify-between border-b border-gray-100 px-5 py-4">
          <h2 className="font-semibold text-gray-900">All Invoices</h2>
          <span className="text-sm text-gray-500">
            {filteredInvoices.length} invoices
          </span>
        </div>

        {loading ? (
          <div className="flex items-center justify-center gap-2 py-16 text-gray-500">
            <Loader2 size={20} className="animate-spin" />
            Loading invoices...
          </div>
        ) : error ? (
          <div className="py-12 text-center">
            <p className="font-medium text-red-600">{error}</p>
            <p className="mt-1 text-sm text-gray-500">
              Please check that your backend server is running.
            </p>
          </div>
        ) : filteredInvoices.length === 0 ? (
          <div className="py-12 text-center">
            <FileText size={36} className="mx-auto mb-3 text-gray-300" />
            <p className="font-medium text-gray-700">No invoices found</p>
            <p className="mt-1 text-sm text-gray-500">
              Try searching with another bill number or client name.
            </p>
          </div>
        ) : (
          <>
            {/* Mobile Invoice Cards */}
            <div className="divide-y divide-gray-100 lg:hidden">
              {filteredInvoices.map((invoice) => (
                <div key={invoice._id} className="space-y-3 p-4">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="font-semibold text-gray-900">
                        {invoice.to}
                      </p>
                      <p className="mt-1 text-xs text-gray-500">
                        #{invoice.billNumber}
                      </p>
                    </div>
                    <span className="text-sm font-semibold text-gray-900">
                      ₹{invoice.grandTotal}
                    </span>
                  </div>

                  <div className="space-y-1 text-sm text-gray-500">
                    <p>Bill Date: {invoice.billDate}</p>
                    <p>Period: {getPeriod(invoice)}</p>
                  </div>

                  <div className="flex gap-2 border-t border-gray-100 pt-3">
                    <button
                      onClick={() => handleViewPDF(invoice._id)}
                      type="button"
                      title="View invoice"
                      className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-blue-50 py-2 text-sm font-medium text-blue-700"
                    >
                      <Eye size={16} />
                      View
                    </button>

                    <button
                      type="button"
                      title="Edit invoice"
                      onClick={() => handleEdit(invoice._id)}
                      className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-amber-50 py-2 text-sm font-medium text-amber-700"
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
                      className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-red-50 py-2 text-sm font-medium text-red-700"
                    >
                      <Trash2 size={16} />
                      Delete
                    </button>
                    <button
                      type="button"
                      title="Download PDF"
                      onClick={() => handleDownloadPDF(invoice._id)}
                      className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-green-50 py-2 text-sm font-medium text-green-700"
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
                <thead className="bg-gray-50 text-gray-500">
                  <tr>
                    <th className="px-5 py-3 font-medium">Bill Number</th>
                    <th className="px-5 py-3 font-medium">Bill Date</th>
                    <th className="px-5 py-3 font-medium">To</th>
                    <th className="px-5 py-3 font-medium">Billing Period</th>
                    <th className="px-5 py-3 font-medium">Grand Total</th>
                    <th className="px-5 py-3 text-right font-medium">
                      Actions
                    </th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-gray-100">
                  {filteredInvoices.map((invoice) => (
                    <tr
                      key={invoice._id}
                      className="transition hover:bg-gray-50"
                    >
                      <td className="px-5 py-4 font-medium text-gray-900">
                        {invoice.billNumber}
                      </td>
                      <td className="px-5 py-4 text-gray-600">
                        {invoice.billDate}
                      </td>
                      <td className="px-5 py-4 text-gray-700">
                        {invoice.to}
                      </td>
                      <td className="px-5 py-4 text-gray-600">
                        {getPeriod(invoice)}
                      </td>
                      <td className="px-5 py-4 font-medium text-gray-900">
                        ₹{invoice.grandTotal}
                      </td>
                      <td className="px-5 py-4">
                        <div className="flex justify-end gap-2">
                          <button
                            type="button"
                            title="View invoice"
                            onClick={() => handleViewPDF(invoice._id)}
                            className="rounded-lg p-2 text-gray-500 transition hover:bg-blue-50 hover:text-blue-600"
                          >
                            <Eye size={17} />
                          </button>
                          <button
                            type="button"
                            title="Edit invoice"
                            onClick={() => handleEdit(invoice._id)}
                            className="rounded-lg p-2 text-gray-500 transition hover:bg-amber-50 hover:text-amber-600"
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
                            className="rounded-lg p-2 text-gray-500 transition hover:bg-red-50 hover:text-red-600"
                          >
                            <Trash2 size={17} />
                          </button>
                          <button
                            type="button"
                            title="Download PDF"
                            onClick={() => handleDownloadPDF(invoice._id)}
                            className="rounded-lg p-2 text-gray-500 transition hover:bg-green-50 hover:text-green-600"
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
                className="rounded-lg bg-red-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-red-700"
              >
                Yes, Delete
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
