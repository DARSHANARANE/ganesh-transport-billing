import { Router } from "express";
import {
  createInvoice,
  getInvoices,
  getInvoicePDF,
  updateInvoice,
  getInvoiceById,
  deleteInvoice,
} from "../controllers/invoiceController.js";

const router = Router();

router.post("/", createInvoice);
router.get("/", getInvoices);
router.put("/:id", updateInvoice);
router.get("/:id", getInvoiceById);
router.get("/:id/pdf", getInvoicePDF);
router.delete("/:id", deleteInvoice);


export default router;
