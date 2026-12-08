
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Save } from "lucide-react";

import Toast, { type ToastSeverity } from "../components/common/Toast";
import InvoiceInformation, {
    type InvoiceInfo,
} from "../components/invoice/InvoiceInformation";
import TankerEntries from "../components/invoice/TankerEntries";
import PaymentSummary from "../components/invoice/PaymentSummary";

import {
    getInvoiceById,
    updateInvoice,
} from "../services/invoiceService";

import {
    EMPTY_TANKER_ENTRY,
    type TankerEntry,
} from "../types/invoice";

export default function EditInvoice() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [invoiceInfo, setInvoiceInfo] = useState<InvoiceInfo>({
        to: "",
        billDate: "",
        billNumber: "",
        gstTin: "",
    });

    const [tankerEntries, setTankerEntries] = useState<TankerEntry[]>([
        { ...EMPTY_TANKER_ENTRY },
    ]);

    const [payment, setPayment] = useState({
        grandTotal: "",
        advancePayment: "0",
    });

    const [toast, setToast] = useState({
        open: false,
        message: "",
        severity: "success" as ToastSeverity,
    });

    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState("");

    const showToast = (message: string, severity: ToastSeverity) => {
        setToast({ open: true, message, severity });
    };

    // Calculate payable amount automatically
    const grandTotal = Number(payment.grandTotal || 0);
    const advancePayment = Number(payment.advancePayment || 0);

    const payableAmount = (
        grandTotal - advancePayment
    ).toString();

    useEffect(() => {
        const fetchInvoice = async () => {
            try {
                if (!id) {
                    throw new Error("Invalid invoice ID.");
                }

                const invoice = await getInvoiceById(id);

                setInvoiceInfo({
                    to: invoice.to,
                    billDate: invoice.billDate,
                    billNumber: invoice.billNumber,
                    gstTin: invoice.gstTin,
                });

                setTankerEntries(
                    invoice.tankerEntries?.length
                        ? invoice.tankerEntries
                        : [{ ...EMPTY_TANKER_ENTRY }]
                );

                setPayment({
                    grandTotal: invoice.grandTotal || "",
                    advancePayment: invoice.advancePayment || "0",
                });
            } catch (err) {
                setError(
                    err instanceof Error
                        ? err.message
                        : "Failed to load invoice."
                );
            } finally {
                setLoading(false);
            }
        };

        fetchInvoice();
    }, [id]);

    const updateInvoiceInfo = (
        field: keyof InvoiceInfo,
        value: string
    ) => {
        setInvoiceInfo((prev) => ({
            ...prev,
            [field]: value,
        }));
    };

    const updatePayment = (
        field: "grandTotal" | "advancePayment",
        value: string
    ) => {
        setPayment((prev) => ({
            ...prev,
            [field]: value,
        }));
    };

    const handleUpdate = async () => {
        try {
            if (!id) {
                throw new Error("Invalid invoice ID.");
            }

            if (!invoiceInfo.to.trim()) {
                showToast("Please enter client name.", "error");
                return;
            }

            if (
                payment.grandTotal.trim() === "" ||
                !Number.isFinite(grandTotal) ||
                grandTotal < 0
            ) {
                showToast("Please enter a valid Grand Total.", "error");
                return;
            }

            if (
                !Number.isFinite(advancePayment) ||
                advancePayment < 0
            ) {
                showToast("Please enter a valid Advance Payment.", "error");
                return;
            }

            if (advancePayment > grandTotal) {
                showToast(
                    "Advance Payment cannot be greater than Grand Total.",
                    "error"
                );
                return;
            }

            if (tankerEntries.length === 0) {
                showToast("Please add at least one tanker entry.", "error");
                return;
            }

            setSaving(true);

            await updateInvoice(id, {
                to: invoiceInfo.to,
                gstTin: invoiceInfo.gstTin,
                tankerEntries,
                grandTotal: payment.grandTotal,
                advancePayment: payment.advancePayment || "0",
                payableAmount,
            });

            showToast("Invoice updated successfully!", "success");

            setTimeout(() => {
                navigate("/invoices");
            }, 1000);
        } catch (err) {
            showToast(
                err instanceof Error
                    ? err.message
                    : "Failed to update invoice.",
                "error"
            );
        } finally {
            setSaving(false);
        }
    };

    if (loading) {
        return <p className="py-10 text-center">Loading invoice...</p>;
    }

    if (error) {
        return (
            <div className="py-10 text-center">
                <p className="text-red-600">{error}</p>

                <button
                    onClick={() => navigate("/invoices")}
                    className="mt-4 text-blue-600"
                >
                    Back to Invoices
                </button>
            </div>
        );
    }

    return (
        <div className="mx-auto max-w-6xl space-y-6 p-5">
            <div>
                <h1 className="text-2xl font-bold text-gray-900">
                    Edit Invoice
                </h1>

                <p className="mt-1 text-sm text-gray-500">
                    Update invoice #{invoiceInfo.billNumber}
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
                advancePayment={payment.advancePayment}
                payableAmount={payableAmount}
                onChange={updatePayment}
            />

            <div className="flex justify-end">
                <button
                    type="button"
                    onClick={handleUpdate}
                    disabled={saving}
                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white hover:bg-blue-700 disabled:opacity-60 sm:w-auto"
                >
                    <Save size={18} />
                    {saving ? "Updating..." : "Update Invoice"}
                </button>
            </div>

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
