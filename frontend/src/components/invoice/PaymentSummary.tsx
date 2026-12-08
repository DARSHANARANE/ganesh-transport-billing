
import { Wallet } from "lucide-react";

interface Props {
  grandTotal: string;
  advancePayment: string;
  payableAmount: string;
  onChange: (
    field: "grandTotal" | "advancePayment",
    value: string
  ) => void;
}

export default function PaymentSummary({
  grandTotal,
  advancePayment,
  payableAmount,
  onChange,
}: Props) {
  return (
    <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:shadow-md">

      {/* Header */}
      <div className="bg-gradient-to-r from-slate-900 via-blue-950 to-indigo-950 px-5 py-5 md:px-7">
        <div className="flex items-center gap-3">

          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/10 text-white ring-1 ring-white/20">
            <Wallet size={22} />
          </div>

          <div className="flex-1">
            <h2 className="text-lg font-bold tracking-tight text-white">
              Payment Summary
            </h2>

            <p className="mt-1 text-xs text-blue-200">
              Enter payment details and calculate the payable amount automatically.
            </p>
          </div>

          <span className="hidden rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-semibold text-blue-100 sm:inline-flex">
            Final Amounts
          </span>

        </div>
      </div>

      {/* Amount Fields */}
      <div className="grid grid-cols-1 gap-5 p-5 md:grid-cols-2 md:p-7">

        {/* Grand Total */}
        <div>
          <label className="mb-2 block text-sm font-semibold text-slate-700">
            Grand Total (₹)
          </label>

          <div className="relative">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-base font-semibold text-slate-400">
              ₹
            </span>

            <input
              type="number"
              min="0"
              step="any"
              value={grandTotal}
              onChange={(e) => onChange("grandTotal", e.target.value)}
              placeholder="Enter grand total"
              className="w-full rounded-xl border border-slate-200 bg-slate-50/70 py-3.5 pl-10 pr-4 text-base font-semibold text-slate-800 outline-none transition-all duration-200 placeholder:text-sm placeholder:font-normal placeholder:text-slate-400 hover:border-slate-300 hover:bg-white focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-100"
            />
          </div>
        </div>

        {/* Advance Payment */}
        <div>
          <label className="mb-2 block text-sm font-semibold text-amber-700">
            Advance Payment (₹)
          </label>

          <div className="relative">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-base font-semibold text-amber-600">
              ₹
            </span>

            <input
              type="number"
              min="0"
              step="any"
              value={advancePayment}
              onChange={(e) =>
                onChange("advancePayment", e.target.value)
              }
              placeholder="Enter advance payment"
              className="w-full rounded-xl border border-amber-200 bg-amber-50/50 py-3.5 pl-10 pr-4 text-base font-semibold text-amber-800 outline-none transition-all duration-200 placeholder:text-sm placeholder:font-normal placeholder:text-amber-400 hover:border-amber-300 hover:bg-white focus:border-amber-500 focus:bg-white focus:ring-4 focus:ring-amber-100"
            />
          </div>
        </div>

        {/* Payable Amount */}
        <div className="md:col-span-2">
          <label className="mb-2 block text-sm font-semibold text-emerald-700">
            Payable Amount (₹)
          </label>

          <div className="relative">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-base font-semibold text-emerald-600">
              ₹
            </span>

            <input
              type="number"
              value={payableAmount}
              readOnly
              placeholder="Calculated automatically"
              className="w-full cursor-not-allowed rounded-xl border border-emerald-200 bg-emerald-50 py-3.5 pl-10 pr-4 text-base font-bold text-emerald-800 outline-none"
            />
          </div>

          <p className="mt-2 text-xs text-slate-500">
            Payable Amount = Grand Total - Advance Payment
          </p>
        </div>

      </div>
    </section>
  );
}
