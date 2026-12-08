
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  FilePlus2,
  Save,
  Loader2,
  ArrowRight,
} from "lucide-react";

import { getInvoicePDFUrl, createInvoice } from "../services/invoiceService";

import InvoiceInformation, {
  type InvoiceInfo,
} from "../components/invoice/InvoiceInformation";

import TankerEntries from "../components/invoice/TankerEntries";
import PaymentSummary from "../components/invoice/PaymentSummary";
import InvoiceSuccessModal from "../components/invoice/InvoiceSuccessModal";
import Toast, { type ToastSeverity } from "../components/common/Toast";

import {
  EMPTY_TANKER_ENTRY,
  type TankerEntry,
  type Invoice,
} from "../types/invoice";

export default function AddInvoice() {
  const navigate = useNavigate();

  const [savedInvoice, setSavedInvoice] = useState<Invoice | null>(null);

  const [invoiceInfo, setInvoiceInfo] = useState<InvoiceInfo>({
    to: "",
    billDate: "",
    billNumber: "",
    gstTin: "",
  });

  const [tankerEntries, setTankerEntries] = useState<TankerEntry[]>([
    { ...EMPTY_TANKER_ENTRY },
  ]);

  const [toast, setToast] = useState({
    open: false,
    message: "",
    severity: "success" as ToastSeverity,
  });

 const [payment, setPayment] = useState({
  grandTotal: "",
  advancePayment: "0",
});

  const [loading, setLoading] = useState(false);

  const showToast = (message: string, severity: ToastSeverity) => {
    setToast({ open: true, message, severity });
  };

  // Update invoice information
  const updateInvoiceInfo = (
    field: keyof InvoiceInfo,
    value: string
  ) => {
    setInvoiceInfo((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  // Update payment information
  const updatePayment = (
    field: "grandTotal" | "advancePayment",
    value: string
  ) => {
    setPayment((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  // Calculate payable amount automatically
  const payableAmount = (
    Number(payment.grandTotal || 0) -
    Number(payment.advancePayment || 0)
  ).toString();

  // Save invoice
  const handleSave = async () => {
    if (!invoiceInfo.to.trim()) {
      showToast("Please enter the client name.", "warning");
      return;
    }

    if (!payment.grandTotal.trim()) {
      showToast("Please enter Grand Total.", "warning");
      return;
    }

    const grandTotal = Number(payment.grandTotal);
    const advancePayment = Number(payment.advancePayment || 0);

    // Validate numeric values
    if (
      !Number.isFinite(grandTotal) ||
      !Number.isFinite(advancePayment)
    ) {
      showToast("Please enter valid payment amounts.", "warning");
      return;
    }

    // Validate negative amounts
    if (grandTotal < 0 || advancePayment < 0) {
      showToast("Amounts cannot be negative.", "warning");
      return;
    }

    // Advance cannot exceed grand total
    if (advancePayment > grandTotal) {
      showToast(
        "Advance Payment cannot exceed Grand Total.",
        "warning"
      );
      return;
    }

    if (tankerEntries.length === 0) {
      showToast("Please add at least one tanker entry.", "warning");
      return;
    }

    try {
      setLoading(true);

      const savedInvoice = await createInvoice({
        to: invoiceInfo.to,
        gstTin: invoiceInfo.gstTin,
        tankerEntries,
        grandTotal: payment.grandTotal,
        advancePayment: payment.advancePayment || "0",
        payableAmount,
      });

      setSavedInvoice(savedInvoice);
      showToast("Invoice saved successfully!", "success");
    } catch (error) {
      showToast(
        error instanceof Error
          ? error.message
          : "Failed to save invoice.",
        "error"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto max-w-6xl space-y-6 p-5">

      {/* Page Header */}
      <div className="relative mb-6 overflow-hidden rounded-2xl border border-blue-100 bg-gradient-to-r from-blue-50 via-white to-indigo-50 p-5 shadow-sm">

        <div className="absolute -right-8 -top-10 h-32 w-32 rounded-full bg-blue-200/30 blur-2xl" />

        <div className="relative flex items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-600 text-white shadow-lg shadow-blue-200">
              <FilePlus2 size={27} strokeWidth={1.8} />
            </div>

            <div>
              <h1 className="text-3xl font-extrabold tracking-tight text-gray-900">
                Add Invoice
              </h1>

              <p className="mt-1 text-sm text-gray-500">
                Enter billing information and tanker trip details.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Invoice Information */}
      <InvoiceInformation
        data={invoiceInfo}
        onChange={updateInvoiceInfo}
      />

      {/* Tanker Entries */}
      <TankerEntries
        entries={tankerEntries}
        onChange={setTankerEntries}
      />

      {/* Payment Summary */}
      <PaymentSummary
        grandTotal={payment.grandTotal}
        advancePayment={payment.advancePayment}
        payableAmount={payableAmount}
        onChange={updatePayment}
      />

      {/* Save Button */}
      <div className="flex justify-end border-t border-slate-100 pt-5">
        <button
          type="button"
          onClick={handleSave}
          disabled={loading}
          className="group flex w-full items-center justify-center gap-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-8 py-3.5 font-semibold text-white shadow-lg shadow-blue-200/60 transition-all duration-300 hover:-translate-y-0.5 hover:from-blue-700 hover:to-indigo-700 hover:shadow-xl hover:shadow-blue-200/80 active:translate-y-0 disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0 sm:w-auto"
        >
          {loading ? (
            <>
              <Loader2 size={19} className="animate-spin" />
              Saving Invoice...
            </>
          ) : (
            <>
              <Save
                size={19}
                className="transition-transform duration-300 group-hover:scale-110"
              />
              Save Invoice
              <ArrowRight
                size={17}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </>
          )}
        </button>
      </div>

      {/* Invoice Success Modal */}
      {savedInvoice && (
        <InvoiceSuccessModal
          billNumber={savedInvoice.billNumber}
          billDate={savedInvoice.billDate}
          onDownload={() => {
            window.location.href = getInvoicePDFUrl(
              savedInvoice._id,
              true
            );
          }}
          onGoToInvoices={() => navigate("/invoices")}
        />
      )}

      {/* Toast */}
      <Toast
        open={toast.open}
        message={toast.message}
        severity={toast.severity}
        onClose={() =>
          setToast((prev) => ({
            ...prev,
            open: false,
          }))
        }
      />
    </div>
  );
}
