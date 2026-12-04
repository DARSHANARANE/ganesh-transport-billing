
import { CheckCircle, FileText, List } from "lucide-react";

interface InvoiceSuccessModalProps {
  billNumber: string;
  billDate: string;
  onDownload: () => void;
  onGoToInvoices: () => void;
}

export default function InvoiceSuccessModal({
  billNumber,
  billDate,
  onDownload,
  onGoToInvoices,
}: InvoiceSuccessModalProps) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl">
        <div className="flex flex-col items-center text-center">
          <CheckCircle size={56} className="text-green-500" />

          <h2 className="mt-4 text-xl font-bold text-gray-900">
            Invoice Saved Successfully!
          </h2>

          <p className="mt-2 text-sm text-gray-500">
            Your invoice has been saved to the database.
          </p>
        </div>

        <div className="mt-6 rounded-xl bg-gray-50 p-4">
          <div className="flex justify-between text-sm">
            <span className="text-gray-500">Bill Number</span>
            <span className="font-semibold text-gray-900">
              {billNumber}
            </span>
          </div>

          <div className="mt-3 flex justify-between text-sm">
            <span className="text-gray-500">Bill Date</span>
            <span className="font-semibold text-gray-900">
              {billDate}
            </span>
          </div>
        </div>

        <div className="mt-6 space-y-3">
          <button
            onClick={onDownload}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-3 font-semibold text-white hover:bg-blue-700"
          >
            <FileText size={18} />
            Download Receipt
          </button>

          <button
            onClick={onGoToInvoices}
            className="flex w-full items-center justify-center gap-2 rounded-xl border border-gray-300 px-4 py-3 font-semibold text-gray-700 hover:bg-gray-50"
          >
            <List size={18} />
            Go to Invoices
          </button>
        </div>
      </div>
    </div>
  );
}
