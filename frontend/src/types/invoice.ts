
export interface TankerEntry {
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
}

export const EMPTY_TANKER_ENTRY: TankerEntry = {
  loadingDate: "",
  tankerNumber: "",
  loadingPoint: "",
  unloadingPoint: "",
  kl: "",
  rate: "",
  totalRent: "",
  dieselRate: "",
  totalDiesel: "",
  dieselAmount: "",
  balanceAmount: "",
};


export interface Invoice {
  _id: string;
  billNumber: string;
  billDate: string;
  to: string;
  summaryFrom: string;
  summaryTo: string;
  gstTin: string;
  tankerEntries: TankerEntry[];
  grandTotal: string;
  payableAmount: string;
  companySnapshot: {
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
  };
  createdAt: string;
  updatedAt: string;
}
