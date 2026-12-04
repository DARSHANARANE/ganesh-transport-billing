
import "dotenv/config";
import express from "express";
import cors from "cors";
import connectDB from "./config/db.js";
import invoiceRoutes from "./routes/invoiceRoutes.js";

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.get("/", (_req, res) => {
  res.json({
    success: true,
    message: "Ganesh Transport Billing API is running!",
  });
});

// Invoice routes
app.use("/api/invoices", invoiceRoutes);

const startServer = async () => {
  await connectDB();

  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
};

startServer();
