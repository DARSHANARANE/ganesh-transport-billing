
import mongoose, { Schema, Document } from "mongoose";

const tankerEntrySchema = new Schema(
  {
    loadingDate: { type: String, default: "" },
    tankerNumber: { type: String, default: "" },
    loadingPoint: { type: String, default: "" },
    unloadingPoint: { type: String, default: "" },
    kl: { type: String, default: "" },
    rate: { type: String, default: "" },
    totalRent: { type: String, default: "" },
    dieselRate: { type: String, default: "" },
    totalDiesel: { type: String, default: "" },
    dieselAmount: { type: String, default: "" },
    balanceAmount: { type: String, default: "" },
  },
  { _id: false }
);

const invoiceSchema = new Schema(
  {
    billNumber: {
      type: String,
      required: true,
      unique: true,
    },
    billDate: {
      type: String,
      required: true,
    },
    to: { type: String, required: true },
    summaryFrom: { type: String, default: "" },
    summaryTo: { type: String, default: "" },
    gstTin: { type: String, default: "" },
    tankerEntries: {
      type: [tankerEntrySchema],
      default: [],
    },
    grandTotal: { type: String, required: true },
    payableAmount: { type: String, required: true },
    companySnapshot: {
      type: Schema.Types.Mixed,
      required: true,
    },
  },
  { timestamps: true }
);
export interface ICompanySnapshot {
  bank: {
    accountHolder: string;
    bankName: string;
    branch: string;
    accountNumber: string;
    ifsc: string;
  };
  transporter: {
    name: string;
    post: string;
    taluka: string;
    district: string;
    state: string;
    pincode: string;
  };
}
export interface IInvoice extends Document {
  billNumber: string;
  billDate: string;
  to: string;
  summaryFrom: string;
  summaryTo: string;
  gstTin: string;
  tankerEntries: Array<{
    loadingDate: string;
    tankerNumber: string;
    loadingPoint: string;
    unloadingPoint: string;
    kl: string;
    rate: string;
    totalRent: string;
    dieselRate: string;
    totalDiesel: string;
    dieselAmount: string;
    balanceAmount: string;
  }>;
  grandTotal: string;
  payableAmount: string;
 companySnapshot: ICompanySnapshot;
}

const Invoice = mongoose.model<IInvoice>("Invoice", invoiceSchema);

export default Invoice;
