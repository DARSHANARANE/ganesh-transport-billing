
import { useState } from "react";
import { Save } from "lucide-react";
import { getInvoicePDFUrl } from "../services/invoiceService";
import InvoiceInformation, {
  type InvoiceInfo,
} from "../components/invoice/InvoiceInformation";

import TankerEntries from "../components/invoice/TankerEntries";
import PaymentSummary from "../components/invoice/PaymentSummary";
import InvoiceSuccessModal from "../components/invoice/InvoiceSuccessModal";
import { useNavigate } from "react-router-dom";
import {
  EMPTY_TANKER_ENTRY,
  type TankerEntry,
  type Invoice,
} from "../types/invoice";

import { createInvoice } from "../services/invoiceService";
import Toast, { type ToastSeverity } from "../components/common/Toast";

export default function AddInvoice() {
  const navigate = useNavigate();

  const [savedInvoice, setSavedInvoice] = useState<Invoice | null>(null);
  const [invoiceInfo, setInvoiceInfo] = useState<InvoiceInfo>({
    to: "",
    billDate: "",
    billNumber: "",
    summaryFrom: "",
    summaryTo: "",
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

  const showToast = (message: string, severity: ToastSeverity) => {
    setToast({ open: true, message, severity });
  };
  const [payment, setPayment] = useState({
    grandTotal: "",
    payableAmount: "",
  });

  const [loading, setLoading] = useState(false);

  const updateInvoiceInfo = (
    field: keyof InvoiceInfo,
    value: string
  ) => {
    setInvoiceInfo((prev) => ({ ...prev, [field]: value }));
  };

  const updatePayment = (
    field: "grandTotal" | "payableAmount",
    value: string
  ) => {
    setPayment((prev) => ({ ...prev, [field]: value }));
  };

  const handleSave = async () => {
    if (!invoiceInfo.to.trim()) {
      showToast("Please enter the client name.", "warning");
      return;
    }

    if (!payment.grandTotal.trim() || !payment.payableAmount.trim()) {
      showToast("Please enter Grand Total and Payable Amount.", "warning");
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
        summaryFrom: invoiceInfo.summaryFrom,
        summaryTo: invoiceInfo.summaryTo,
        gstTin: invoiceInfo.gstTin,
        tankerEntries,
        grandTotal: payment.grandTotal,
        payableAmount: payment.payableAmount,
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
      <div>
        <h1 className="text-2xl font-bold text-gray-900">
          Add Invoice
        </h1>
        <p className="mt-1 text-sm text-gray-500">
          Enter billing information and tanker trip details.
        </p>
      </div>

      <InvoiceInformation
        data={invoiceInfo}
        onChange={updateInvoiceInfo}
      />

      <TankerEntries
        entries={tankerEntries}
        onChange={setTankerEntries}
      />

      <PaymentSummary
        grandTotal={payment.grandTotal}
        payableAmount={payment.payableAmount}
        onChange={updatePayment}
      />

      <div className="flex justify-end">
        <button
          type="button"
          onClick={handleSave}
          disabled={loading}
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white shadow-sm transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
        >
          <Save size={18} />
          {loading ? "Saving..." : "Save Invoice"}
        </button>
      </div>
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
      <Toast
        open={toast.open}
        message={toast.message}
        severity={toast.severity}
        onClose={() => setToast((prev) => ({ ...prev, open: false }))}
      />
    </div>
  );
}
