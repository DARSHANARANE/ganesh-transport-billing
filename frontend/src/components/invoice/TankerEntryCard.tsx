
import { useState } from "react";
import { ChevronDown, ChevronUp, Trash2 } from "lucide-react";
import type { TankerEntry } from "../../types/invoice";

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
    <div className="rounded-xl border border-gray-200 bg-white">
      <div className="flex items-center justify-between p-4">
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className="flex flex-1 items-center gap-3 text-left"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-50 text-sm font-semibold text-blue-700">
            {index + 1}
          </span>

          <div>
            <p className="font-semibold text-gray-800">
              Tanker Entry {index + 1}
            </p>
            <p className="text-sm text-gray-500">
              {data.tankerNumber || "Enter tanker details"}
            </p>
          </div>

          {isOpen ? (
            <ChevronUp size={18} className="ml-auto text-gray-500" />
          ) : (
            <ChevronDown size={18} className="ml-auto text-gray-500" />
          )}
        </button>

        <button
          type="button"
          onClick={() => onRemove(index)}
          className="ml-3 rounded-lg p-2 text-red-500 hover:bg-red-50"
          aria-label={`Remove tanker entry ${index + 1}`}
        >
          <Trash2 size={18} />
        </button>
      </div>

      {isOpen && (
        <div className="grid grid-cols-1 gap-4 border-t border-gray-100 p-4 sm:grid-cols-2 lg:grid-cols-3">
          {fields.map((field) => (
            <div key={field.key}>
              <label className="mb-1.5 block text-sm font-medium text-gray-700">
                {field.label}
              </label>

              <input
                type={field.type || "text"}
                value={data[field.key]}
                onChange={(e) =>
                  onChange(index, field.key, e.target.value)
                }
                placeholder={`Enter ${field.label.toLowerCase()}`}
                className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
