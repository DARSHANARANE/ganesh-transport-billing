
import { Request, Response } from "express";
import mongoose from "mongoose";

import Invoice from "../models/Invoice.js";
import generateBillNumber from "../utils/generateBillNumber.js";
import { COMPANY_DETAILS } from "../config/company.js";
import { generateInvoicePDF } from "../utils/generateInvoicePDF.js";

const calculatePayment = (
  grandTotal: unknown,
  advancePayment: unknown
) => {
  if (
    grandTotal === undefined ||
    grandTotal === null ||
    grandTotal === ""
  ) {
    return null;
  }

  const grandTotalValue = Number(grandTotal);

  const advancePaymentValue =
    advancePayment === undefined ||
    advancePayment === null ||
    advancePayment === ""
      ? 0
      : Number(advancePayment);

  if (
    !Number.isFinite(grandTotalValue) ||
    !Number.isFinite(advancePaymentValue) ||
    grandTotalValue < 0 ||
    advancePaymentValue < 0 ||
    advancePaymentValue > grandTotalValue
  ) {
    return null;
  }

  return {
    grandTotal: String(grandTotalValue),
    advancePayment: String(advancePaymentValue),
    payableAmount: String(grandTotalValue - advancePaymentValue),
  };
};

export const createInvoice = async (req: Request, res: Response) => {
  try {
    const {
      to,
      gstTin,
      tankerEntries,
      grandTotal,
      advancePayment,
    } = req.body;

    if (!to?.trim()) {
      return res.status(400).json({
        success: false,
        message: "Please provide the client name.",
      });
    }

    if (!Array.isArray(tankerEntries) || tankerEntries.length === 0) {
      return res.status(400).json({
        success: false,
        message: "At least one tanker entry is required.",
      });
    }

    const payment = calculatePayment(grandTotal, advancePayment);

    if (!payment) {
      return res.status(400).json({
        success: false,
        message: "Please provide valid payment amounts.",
      });
    }

    // Remove any old tanker-level advancePayment values.
    const cleanedTankerEntries = tankerEntries.map(
      ({ advancePayment: _removed, ...entry }) => entry
    );

    const billNumber = await generateBillNumber();

    const billDate = new Intl.DateTimeFormat("en-IN", {
      timeZone: "Asia/Kolkata",
      day: "2-digit",
      month: "short",
      year: "numeric",
    }).format(new Date());

    const invoice = await Invoice.create({
      billNumber,
      billDate,
      to: to.trim(),
      gstTin,
      tankerEntries: cleanedTankerEntries,
      ...payment,
      companySnapshot: {
        transporter: COMPANY_DETAILS.transporter,
      },
    });

    return res.status(201).json({
      success: true,
      message: "Invoice created successfully.",
      data: invoice,
    });
  } catch (error) {
    console.error("Create invoice error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to create invoice.",
    });
  }
};

export const getInvoices = async (_req: Request, res: Response) => {
  try {
    const invoices = await Invoice.find().sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: invoices.length,
      data: invoices,
    });
  } catch (error) {
    console.error("Get invoices error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch invoices.",
    });
  }
};

export const updateInvoice = async (
  req: Request,
  res: Response
): Promise<Response | void> => {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid invoice ID.",
      });
    }

    const {
      to,
      gstTin,
      tankerEntries,
      grandTotal,
      advancePayment,
    } = req.body;

    if (!to?.trim()) {
      return res.status(400).json({
        success: false,
        message: "Please provide the client name.",
      });
    }

    if (!Array.isArray(tankerEntries) || tankerEntries.length === 0) {
      return res.status(400).json({
        success: false,
        message: "At least one tanker entry is required.",
      });
    }

    const payment = calculatePayment(grandTotal, advancePayment);

    if (!payment) {
      return res.status(400).json({
        success: false,
        message: "Please provide valid payment amounts.",
      });
    }

    const cleanedTankerEntries = tankerEntries.map(
      ({ advancePayment: _removed, ...entry }) => entry
    );

    const invoice = await Invoice.findByIdAndUpdate(
      id,
      {
        $set: {
          to: to.trim(),
          gstTin,
          tankerEntries: cleanedTankerEntries,
          ...payment,
        },
      },
      {
        new: true,
        runValidators: true,
      }
    );

    if (!invoice) {
      return res.status(404).json({
        success: false,
        message: "Invoice not found.",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Invoice updated successfully.",
      data: invoice,
    });
  } catch (error) {
    console.error("Update invoice error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to update invoice.",
    });
  }
};

// Generate invoice PDF
export const getInvoicePDF = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid invoice ID.",
      });
    }

    const invoice = await Invoice.findById(id);

    if (!invoice) {
      return res.status(404).json({
        success: false,
        message: "Invoice not found.",
      });
    }

    const pdf = generateInvoicePDF(invoice);

    const disposition =
      req.query.download === "true" ? "attachment" : "inline";

    res.setHeader("Content-Type", "application/pdf");
    res.setHeader(
      "Content-Disposition",
      `${disposition}; filename="Invoice-${invoice.billNumber}.pdf"`
    );

    pdf.pipe(res);
    pdf.end();
  } catch (error) {
    console.error("Generate invoice PDF error:", error);

    if (!res.headersSent) {
      return res.status(500).json({
        success: false,
        message: "Failed to generate invoice PDF.",
      });
    }
  }
};

export const getInvoiceById = async (
  req: Request,
  res: Response
): Promise<Response | void> => {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid invoice ID.",
      });
    }

    const invoice = await Invoice.findById(id);

    if (!invoice) {
      return res.status(404).json({
        success: false,
        message: "Invoice not found.",
      });
    }

    return res.status(200).json({
      success: true,
      data: invoice,
    });
  } catch (error) {
    console.error("Get invoice by ID error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch invoice.",
    });
  }
};

export const deleteInvoice = async (
  req: Request,
  res: Response
): Promise<Response | void> => {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid invoice ID.",
      });
    }

    const deletedInvoice = await Invoice.findByIdAndDelete(id);

    if (!deletedInvoice) {
      return res.status(404).json({
        success: false,
        message: "Invoice not found.",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Invoice deleted successfully.",
    });
  } catch (error) {
    console.error("Delete invoice error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to delete invoice.",
    });
  }
};
