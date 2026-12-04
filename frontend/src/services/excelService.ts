
import * as XLSX from "xlsx";
import type { Invoice } from "../types/invoice";

export const exportInvoicesToExcel = (invoices: Invoice[]) => {
  const rows = invoices.flatMap((invoice) =>
    invoice.tankerEntries.map((entry, index) => ({
      "Bill Number": index === 0 ? invoice.billNumber : "",
      "Bill Date": index === 0 ? invoice.billDate : "",
      "Client Name": index === 0 ? invoice.to : "",
      "Period From": index === 0 ? invoice.summaryFrom : "",
      "Period To": index === 0 ? invoice.summaryTo : "",
      "GST TIN": index === 0 ? invoice.gstTin : "",
      "Tanker Number": entry.tankerNumber,
      "Loading Date": entry.loadingDate,
      "Loading Point": entry.loadingPoint,
      "Unloading Point": entry.unloadingPoint,
      "KL": entry.kl,
      "Rate": entry.rate,
      "Total Rent": entry.totalRent,
      "Diesel Rate": entry.dieselRate,
      "Total Diesel": entry.totalDiesel,
      "Diesel Amount": entry.dieselAmount,
      "Balance Amount": entry.balanceAmount,
      "Grand Total": index === 0 ? invoice.grandTotal : "",
      "Payable Amount": index === 0 ? invoice.payableAmount : "",
    }))
  );

  const worksheet = XLSX.utils.json_to_sheet(rows);
  const workbook = XLSX.utils.book_new();

  XLSX.utils.book_append_sheet(workbook, worksheet, "Invoices");

  XLSX.writeFile(
    workbook,
    `Ganesh-Transport-Invoices-${new Date().toISOString().slice(0, 10)}.xlsx`
  );
};
