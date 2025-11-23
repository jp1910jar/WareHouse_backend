// backend/server.js
import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import path from "path";
import { fileURLToPath } from "url";

// Routes
import authRoutes from "./routes/auth.js";
import productRoutes from "./routes/product.js";
import salesRoutes from "./routes/sales.js";
import crmRoutes from "./routes/crmRoutes.js";
import purchaseRoutes from "./routes/purchaseRoutes.js";
import expenseRoutes from "./routes/expenseRoutes.js"; 
import reportRoutes from "./routes/reportRoutes.js"; 

// ✅ Initialize app first
const app = express();

// Middleware
app.use(cors());
app.use(express.json({ limit: "10mb" }));

// File path helpers
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Static uploads
app.use("/uploads", express.static(path.join(process.cwd(), "uploads")));

// API Routes

app.use('/', authRoutes);

app.use("/api/products", productRoutes);
app.use("/api/sales", salesRoutes);
app.use("/api/crm", crmRoutes);
app.use("/api/purchases", purchaseRoutes);
app.use("/api/expenses", expenseRoutes);
app.use("/api/report", reportRoutes); // ✅ now it's in the right place
app.use(express.urlencoded({ extended: true }));


// MongoDB Connection
mongoose
  .connect("mongodb://127.0.0.1:27017/warehouse", {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => console.log("✅ MongoDB connected"))
  .catch((err) => console.error("❌ MongoDB connection error:", err));

// Start server
app.listen(5000, () =>
  console.log("🚀 Server running on http://localhost:5000")
);
