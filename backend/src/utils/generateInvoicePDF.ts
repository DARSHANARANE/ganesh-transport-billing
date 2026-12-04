
import PDFDocument from "pdfkit";
import type { IInvoice } from "../models/Invoice.js";
interface InvoicePDFData {
  billNumber: string;
  billDate: string;
  to: string;
  summaryFrom: string;
  summaryTo: string;
  gstTin: string;
  tankerEntries: {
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
  }[];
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
}

export const generateInvoicePDF = (invoice: IInvoice) => {
  const doc = new PDFDocument({
    size: "A4",
    layout: "landscape",
    margin: 35,
  });

  const pageWidth = doc.page.width;
  const margin = 35;

  // Header
  doc.font("Helvetica-Bold").fontSize(16);
  doc.text(`To: ${invoice.to}`, margin, 45);

  doc.font("Helvetica").fontSize(9);
  doc.text(`GST TIN No: ${invoice.gstTin || "-"}`, margin, 68);

  doc.text(`BILL DATE: ${invoice.billDate}`, pageWidth - 190, 45);
  doc.text(`BILL NO: ${invoice.billNumber}`, pageWidth - 190, 75);

  // Bill summary
  doc.font("Helvetica-Bold").fontSize(10);
  doc.text(
    `BILL SUMMARY  ${invoice.summaryFrom} TO ${invoice.summaryTo}`,
    margin,
    110
  );

  // Tanker table
  const columns = [
    { title: "SL NO", key: "sl", width: 30 },
    { title: "Loading Date", key: "loadingDate", width: 65 },
    { title: "Tanker No", key: "tankerNumber", width: 65 },
    { title: "Loading Point", key: "loadingPoint", width: 75 },
    { title: "Unloading Point", key: "unloadingPoint", width: 75 },
    { title: "KL", key: "kl", width: 35 },
    { title: "RATE", key: "rate", width: 45 },
    { title: "Total Rent", key: "totalRent", width: 60 },
    { title: "Diesel Rate", key: "dieselRate", width: 55 },
    { title: "TOTAL DIESEL", key: "totalDiesel", width: 55 },
    { title: "Diesel Amount", key: "dieselAmount", width: 65 },
    { title: "Balance Amount", key: "balanceAmount", width: 70 },
  ];

  const tableWidth = columns.reduce(
    (total, column) => total + column.width,
    0
  );

  const tableX = (pageWidth - tableWidth) / 2;
  let y = 135;
  const headerHeight = 30;
  const rowHeight = 25;

  doc.font("Helvetica-Bold").fontSize(7);

  let x = tableX;

  columns.forEach((column) => {
    doc.rect(x, y, column.width, headerHeight).stroke();
    doc.text(column.title, x + 2, y + 5, {
      width: column.width - 4,
      height: headerHeight - 5,
      align: "center",
    });
    x += column.width;
  });

  y += headerHeight;

  doc.font("Helvetica").fontSize(7);

  const entries = invoice.tankerEntries.length
    ? invoice.tankerEntries
    : [];

  entries.forEach((entry, index) => {
    const values: Record<string, string> = {
      sl: String(index + 1),
      loadingDate: entry.loadingDate,
      tankerNumber: entry.tankerNumber,
      loadingPoint: entry.loadingPoint,
      unloadingPoint: entry.unloadingPoint,
      kl: entry.kl,
      rate: entry.rate,
      totalRent: entry.totalRent,
      dieselRate: entry.dieselRate,
      totalDiesel: entry.totalDiesel,
      dieselAmount: entry.dieselAmount,
      balanceAmount: entry.balanceAmount,
    };

    x = tableX;

    columns.forEach((column) => {
      doc.rect(x, y, column.width, rowHeight).stroke();
      doc.text(values[column.key] || "", x + 2, y + 8, {
        width: column.width - 4,
        align: "center",
        lineBreak: false,
      });
      x += column.width;
    });

    y += rowHeight;
  });

  // Empty rows for a consistent receipt layout
  for (let i = entries.length; i < 3; i++) {
    x = tableX;

    columns.forEach((column) => {
      doc.rect(x, y, column.width, rowHeight).stroke();
      x += column.width;
    });

    y += rowHeight;
  }

  // Bank details
  const bank = invoice.companySnapshot.bank;

  doc.font("Helvetica-Bold").fontSize(9);
  doc.text("ACCOUNTS DETAILS", margin, y + 8);

  doc.rect(margin, y + 22, 230, 90).stroke();

  doc.font("Helvetica").fontSize(8);
  doc.text(
    `${bank.accountHolder}\n${bank.bankName}\nBRANCH: ${bank.branch}\nACCOUNT NO: ${bank.accountNumber}\nIFSC CODE: ${bank.ifsc}`,
    margin + 6,
    y + 28,
    { lineGap: 4 }
  );

  // Payment summary
  const summaryX = pageWidth - 220;

  doc.font("Helvetica-Bold").fontSize(10);
  doc.text("GRAND TOTAL", summaryX, y + 20);
  doc.text(invoice.grandTotal, summaryX + 110, y + 20);

  doc.text("PAYABLE AMOUNT", summaryX, y + 55);
  doc.text(invoice.payableAmount, summaryX + 110, y + 55);

  // Footer
  const transporter = invoice.companySnapshot.transporter;

  doc.font("Helvetica").fontSize(10);
  doc.text("THANK YOU", summaryX + 30, y + 105);

  doc.font("Helvetica-Bold").fontSize(10);
  doc.text(transporter.name, summaryX - 10, y + 145);

  doc.font("Helvetica").fontSize(9);
  doc.text(
    `Post: ${transporter.post}\nTal: ${transporter.taluka}, Dist: ${transporter.district}\n${transporter.state} - ${transporter.pincode}`,
    summaryX - 10,
    y + 160,
    { lineGap: 3 }
  );

  return doc;
};
