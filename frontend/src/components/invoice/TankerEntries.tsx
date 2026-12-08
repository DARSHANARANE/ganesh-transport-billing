
import { Plus } from "lucide-react";
import type { TankerEntry } from "../../types/invoice";
import { EMPTY_TANKER_ENTRY } from "../../types/invoice";
import TankerEntryCard from "./TankerEntryCard";
import { Truck } from "lucide-react";

interface Props {
  entries: TankerEntry[];
  onChange: (entries: TankerEntry[]) => void;
}

export default function TankerEntries({ entries, onChange }: Props) {
  const updateEntry = (
    index: number,
    field: keyof TankerEntry,
    value: string
  ) => {
    const updatedEntries = entries.map((entry, i) =>
      i === index ? { ...entry, [field]: value } : entry
    );

    onChange(updatedEntries);
  };

  const addEntry = () => {
    onChange([...entries, { ...EMPTY_TANKER_ENTRY }]);
  };

  const removeEntry = (index: number) => {
    if (entries.length === 1) {
      return;
    }

    onChange(entries.filter((_, i) => i !== index));
  };

  return (
 <section className="space-y-5">

  {/* Section Header */}
  <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-blue-100 bg-gradient-to-r from-blue-50 via-white to-indigo-50 p-5">

    <div className="flex items-center gap-3">
      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600 text-white shadow-md shadow-blue-200">
        <Truck size={23} />
      </div>

      <div>
        <h2 className="text-lg font-bold tracking-tight text-slate-900">
          Tanker Entries
        </h2>
      </div>
    </div>

    <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-100 bg-white px-3.5 py-2 text-sm font-semibold text-blue-700 shadow-sm">
      <Truck size={15} />
      {entries.length} {entries.length === 1 ? "Entry" : "Entries"}
    </span>

  </div>

  {/* Tanker Cards */}
  <div className="space-y-4">
    {entries.map((entry, index) => (
      <TankerEntryCard
        key={index}
        index={index}
        data={entry}
        onChange={updateEntry}
        onRemove={removeEntry}
      />
    ))}
  </div>

  {/* Add Entry Button */}
  <button
    type="button"
    onClick={addEntry}
    className="group flex w-full items-center justify-center gap-2 rounded-xl border-2 border-dashed border-blue-300 bg-blue-50/40 px-4 py-4 font-semibold text-blue-700 transition-all duration-200 hover:border-blue-500 hover:bg-blue-50 hover:shadow-sm active:scale-[0.99]"
  >
    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-100 transition-colors group-hover:bg-blue-600 group-hover:text-white">
      <Plus size={19} />
    </span>

    Add Another Tanker Entry
  </button>

</section>
  );
}
