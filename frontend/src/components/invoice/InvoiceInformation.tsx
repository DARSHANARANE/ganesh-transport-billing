
import { FileText } from 'lucide-react'

export interface InvoiceInfo {
  to: string
  billDate: string
  billNumber: string
  gstTin: string
}

interface Props {
  data: InvoiceInfo
  onChange: (key: keyof InvoiceInfo, value: string) => void
}

export default function InvoiceInformation({ data, onChange }: Props) {
  const fields: {
    key: keyof InvoiceInfo
    label: string
    type?: string
  }[] = [
    { key: 'to', label: 'To' },
    { key: 'gstTin', label: 'GST TIN No.' },
  ]

  return (
    <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:shadow-md">

  {/* Card Header */}
  <div className="flex items-center justify-between border-b border-slate-100 bg-gradient-to-r from-blue-50 via-white to-indigo-50 px-5 py-5 md:px-7">

    <div className="flex items-center gap-3">
      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600 text-white shadow-md shadow-blue-200">
        <FileText size={22} />
      </div>

      <div>
        <h2 className="text-base font-bold tracking-tight text-slate-900">
          Invoice Information
        </h2>
        <p className="mt-1 text-xs font-medium text-slate-500">
          Basic billing information
        </p>
      </div>
    </div>

    <span className="rounded-full border border-blue-100 bg-white px-3 py-1 text-xs font-bold text-blue-600 shadow-sm">
      01
    </span>
  </div>

  {/* Card Body */}
  <div className="p-5 md:p-7">

    <div className="grid grid-cols-1 gap-x-6 gap-y-5 sm:grid-cols-2 lg:grid-cols-3">

      {fields.map((field) => (
        <div key={field.key} className="group">

          <label className="mb-2 block text-sm font-semibold text-slate-700 transition-colors group-focus-within:text-blue-600">
            {field.label}
          </label>

          <input
            type={field.type || "text"}
            value={data[field.key]}
            onChange={(e) => onChange(field.key, e.target.value)}
            className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-3 text-sm text-slate-800 outline-none transition-all duration-200 placeholder:text-slate-400 hover:border-slate-300 hover:bg-white focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-100"
          />

        </div>
      ))}

    </div>
  </div>
</section>
  )
}
