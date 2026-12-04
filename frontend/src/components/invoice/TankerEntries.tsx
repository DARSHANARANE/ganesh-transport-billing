
import { Plus } from "lucide-react";
import type { TankerEntry } from "../../types/invoice";
import { EMPTY_TANKER_ENTRY } from "../../types/invoice";
import TankerEntryCard from "./TankerEntryCard";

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
    <section className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-semibold text-gray-900">
            Tanker Entries
          </h2>
          <p className="text-sm text-gray-500">
            Add loading and unloading details for each trip.
          </p>
        </div>

        <span className="rounded-full bg-blue-50 px-3 py-1 text-sm font-medium text-blue-700">
          {entries.length} {entries.length === 1 ? "Entry" : "Entries"}
        </span>
      </div>

      <div className="space-y-3">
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

      <button
        type="button"
        onClick={addEntry}
        className="flex w-full items-center justify-center gap-2 rounded-xl border border-dashed border-blue-400 bg-blue-50/50 px-4 py-3 font-medium text-blue-700 transition hover:bg-blue-50"
      >
        <Plus size={18} />
        Add Tanker Entry
      </button>
    </section>
  );
}
