
interface Props {
  grandTotal: string;
  payableAmount: string;
  onChange: (field: "grandTotal" | "payableAmount", value: string) => void;
}

export default function PaymentSummary({
  grandTotal,
  payableAmount,
  onChange,
}: Props) {
  return (
    <section className="space-y-4 rounded-xl border border-gray-200 bg-white p-5">
      <div>
        <h2 className="text-lg font-semibold text-gray-900">
          Payment Summary
        </h2>
        <p className="text-sm text-gray-500">
          Enter the final invoice amounts manually.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1.5 block text-sm font-medium text-gray-700">
            Grand Total (₹)
          </label>
          <input
            type="number"
            step="any"
            value={grandTotal}
            onChange={(e) => onChange("grandTotal", e.target.value)}
            placeholder="Enter grand total"
            className="w-full rounded-lg border border-gray-300 px-3 py-2.5 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
          />
        </div>

        <div>
          <label className="mb-1.5 block text-sm font-medium text-gray-700">
            Payable Amount (₹)
          </label>
          <input
            type="number"
            step="any"
            value={payableAmount}
            onChange={(e) => onChange("payableAmount", e.target.value)}
            placeholder="Enter payable amount"
            className="w-full rounded-lg border border-gray-300 px-3 py-2.5 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
          />
        </div>
      </div>
    </section>
  );
}
