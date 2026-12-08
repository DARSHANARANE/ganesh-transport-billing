
import PDFDocument from "pdfkit";
import type { IInvoice } from "../models/Invoice.js";

interface InvoicePDFData {
  billNumber: string;
  billDate: string;
  to: string;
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
  advancePayment: string;
  payableAmount: string;
  companySnapshot: {
    transporter: {
      name: string;
      post: string;
      taluka: string;
      district: string;
      state: string;
      pincode: string;
      mobile: string;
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

  const entries = invoice.tankerEntries || [];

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
  // Payment Summary
  doc.font("Helvetica").fontSize(8);
  doc.font("Helvetica").fontSize(8);
  const summaryX = pageWidth - 220;

  doc.font("Helvetica-Bold").fontSize(8);
  doc.rect(margin+ 36, y + 20, 200, 70).stroke();
  doc.text("GRAND TOTAL", margin + 44, y + 30);
  doc.text(` ${invoice.grandTotal || "0"}`, margin + 200, y + 30);

  doc.text("ADVANCE PAYMENT", margin + 44, y + 50);
  doc.text(`${invoice.advancePayment || "0"}`, margin + 200, y + 50);

  doc.text("PAYABLE AMOUNT", margin + 44, y + 70);
  doc.text(`${invoice.payableAmount || "0"}`, margin + 200, y + 70);

  // Footer
  const transporter = invoice.companySnapshot.transporter;

  doc.font("Helvetica-Bold").fontSize(10);
  doc.text("THANK YOU", summaryX-200 , y + 150);

  doc.font("Helvetica-Bold").fontSize(10);
  doc.text(transporter.name, summaryX + 30, y + 30);

  doc.font("Helvetica").fontSize(9);
  doc.text(
    `Mobile: ${transporter.mobile || "-"}\nPost: ${transporter.post}\nTal: ${transporter.taluka}, Dist: ${transporter.district}\n${transporter.state} - ${transporter.pincode}`,
    summaryX+30,
    y + 50,
    { lineGap: 3 }
  );

  return doc;
};
