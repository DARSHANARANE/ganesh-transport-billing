
import { FileText } from 'lucide-react'

export interface InvoiceInfo {
  to: string
  billDate: string
  billNumber: string
  summaryFrom: string
  summaryTo: string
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
    { key: 'summaryFrom', label: 'Period From', type: 'date' },
    { key: 'summaryTo', label: 'Period To', type: 'date' },
    { key: 'gstTin', label: 'GST TIN No.' },
  ]

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 md:p-7">
      <div className="mb-6 flex items-center gap-3">
        <div className="rounded-xl bg-blue-50 p-2.5 text-blue-600">
          <FileText size={21} />
        </div>
        <div>
          <h2 className="font-semibold text-slate-900">
            Invoice Information
          </h2>
          <p className="text-xs text-slate-500">
            Basic billing information
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {fields.map((field) => (
          <div key={field.key}>
            <label className="mb-1.5 block text-sm font-medium text-slate-700">
              {field.label}
            </label>

            <input
              type={field.type || 'text'}
              value={data[field.key]}
              onChange={(e) => onChange(field.key, e.target.value)}
              className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
          </div>
        ))}
      </div>
    </section>
  )
}
