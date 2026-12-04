
import { API_BASE_URL } from "../config/api";
import type { Invoice, TankerEntry } from "../types/invoice";

interface InvoiceResponse {
  success: boolean;
  count: number;
  data: Invoice[];
}

export const getInvoices = async (): Promise<Invoice[]> => {
  const response = await fetch(`${API_BASE_URL}/invoices`);

  const result: InvoiceResponse = await response.json();

  if (!response.ok || !result.success) {
    throw new Error("Failed to fetch invoices");
  }

  return result.data;
};

export const createInvoice = async (invoiceData: {
  to: string;
  summaryFrom: string;
  summaryTo: string;
  gstTin: string;
  tankerEntries: TankerEntry[];
  grandTotal: string;
  payableAmount: string;
}): Promise<Invoice> => {
  const response = await fetch(`${API_BASE_URL}/invoices`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(invoiceData),
  });

  const result = await response.json();

  if (!response.ok || !result.success) {
    throw new Error(result.message || "Failed to create invoice");
  }

  return result.data;
};

export const getInvoicePDFUrl = (
  invoiceId: string,
  download = false
): string => {
  const baseUrl = `${API_BASE_URL}/invoices/${invoiceId}/pdf`;

  return download ? `${baseUrl}?download=true` : baseUrl;
};

export const updateInvoice = async (
  invoiceId: string,
  invoiceData: {
    to: string;
    summaryFrom: string;
    summaryTo: string;
    gstTin: string;
    tankerEntries: TankerEntry[];
    grandTotal: string;
    payableAmount: string;
  }
): Promise<Invoice> => {
  const response = await fetch(
    `${API_BASE_URL}/invoices/${invoiceId}`,
    {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(invoiceData),
    }
  );

  const result = await response.json();

  if (!response.ok || !result.success) {
    throw new Error(result.message || "Failed to update invoice");
  }

  return result.data;
};

export const getInvoiceById = async (
  invoiceId: string
): Promise<Invoice> => {
  const response = await fetch(
    `${API_BASE_URL}/invoices/${invoiceId}`
  );

  const result = await response.json();

  if (!response.ok || !result.success) {
    throw new Error(result.message || "Failed to fetch invoice");
  }

  return result.data;
};


export const deleteInvoice = async (invoiceId: string): Promise<void> => {
  const response = await fetch(`${API_BASE_URL}/invoices/${invoiceId}`, {
    method: "DELETE",
  });

  const result = await response.json();

  if (!response.ok || !result.success) {
    throw new Error(result.message || "Failed to delete invoice");
  }
};
