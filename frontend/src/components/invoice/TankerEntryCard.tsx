
import { useState } from "react";
import { ChevronDown, ChevronUp, Trash2 } from "lucide-react";
import type { TankerEntry } from "../../types/invoice";
import { Truck } from "lucide-react";

interface Props {
  index: number;
  data: TankerEntry;
  onChange: (index: number, field: keyof TankerEntry, value: string) => void;
  onRemove: (index: number) => void;
}

const fields: { key: keyof TankerEntry; label: string; type?: string }[] = [
  { key: "loadingDate", label: "Loading Date", type: "date" },
  { key: "tankerNumber", label: "Tanker Number" },
  { key: "loadingPoint", label: "Loading Point" },
  { key: "unloadingPoint", label: "Unloading Point" },
  { key: "kl", label: "KL" },
  { key: "rate", label: "Rate" },
  { key: "totalRent", label: "Total Rent" },
  { key: "dieselRate", label: "Diesel Rate" },
  { key: "totalDiesel", label: "Total Diesel" },
  { key: "dieselAmount", label: "Diesel Amount" },
  { key: "balanceAmount", label: "Balance Amount" },
];

export default function TankerEntryCard({
  index,
  data,
  onChange,
  onRemove,
}: Props) {
  const [isOpen, setIsOpen] = useState(true);

  return (
  <div className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:border-blue-200 hover:shadow-md">

  {/* Card Header */}
  <div className="flex items-center justify-between gap-3 bg-gradient-to-r from-blue-50 via-white to-indigo-50 p-4 md:px-5">

    <button
      type="button"
      onClick={() => setIsOpen(!isOpen)}
      className="flex min-w-0 flex-1 items-center gap-3 text-left"
    >
      {/* Entry Icon */}
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600 text-white shadow-md shadow-blue-200">
        <Truck size={21} />
      </span>

      {/* Entry Details */}
      <div className="min-w-0">
        <div className="flex flex-wrap items-center gap-2">
          <p className="font-bold tracking-tight text-slate-900">
            Tanker Entry {index + 1}
          </p>

          <span className="rounded-full bg-blue-100 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-blue-700">
            Trip {String(index + 1).padStart(2, "0")}
          </span>
        </div>

        <p className="mt-1 truncate text-xs font-medium text-slate-500">
          {data.tankerNumber || "Enter tanker details"}
        </p>
      </div>

      {/* Expand Icon */}
      <span className="ml-auto flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white text-slate-500 shadow-sm transition-colors hover:text-blue-600">
        {isOpen ? (
          <ChevronUp size={18} />
        ) : (
          <ChevronDown size={18} />
        )}
      </span>
    </button>

    {/* Remove Button */}
    <button
      type="button"
      onClick={() => onRemove(index)}
      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-red-100 bg-white text-red-500 transition-all hover:border-red-200 hover:bg-red-50 hover:text-red-600"
      aria-label={`Remove tanker entry ${index + 1}`}
    >
      <Trash2 size={17} />
    </button>

  </div>

  {/* Expandable Content */}
  {isOpen && (
    <div className="border-t border-slate-100 p-4 md:p-6">

      <div className="mb-5 flex items-center gap-2">
        <div className="h-5 w-1 rounded-full bg-blue-600" />
        <h3 className="text-sm font-bold text-slate-800">
          Trip Information
        </h3>
      </div>

      <div className="grid grid-cols-1 gap-x-6 gap-y-5 sm:grid-cols-2 lg:grid-cols-3">

        {fields.map((field) => (
          <div key={field.key} className="group/field">

            <label className="mb-2 block text-sm font-semibold text-slate-700 transition-colors group-focus-within/field:text-blue-600">
              {field.label}
            </label>

            <input
              type={field.type || "text"}
              value={data[field.key]}
              onChange={(e) =>
                onChange(index, field.key, e.target.value)
              }
              placeholder={`Enter ${field.label.toLowerCase()}`}
              className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-3 text-sm text-slate-800 outline-none transition-all duration-200 placeholder:text-slate-400 hover:border-slate-300 hover:bg-white focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-100"
            />

          </div>
        ))}

      </div>
    </div>
  )}

</div>
  );
}
