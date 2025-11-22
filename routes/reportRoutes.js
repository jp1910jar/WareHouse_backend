// backend/routes/reportRoutes.js
import express from "express";
import Sales from "../models/Sale.js"; // make sure path is correct
const router = express.Router();

router.get("/sales", async (req, res) => {
  try {
    const sales = await Sales.find();

    // Format data to match frontend expectations
    const formatted = sales.map(s => ({
      year: s.year || new Date(s.date).getFullYear(),
      month: s.month || new Date(s.date).toLocaleString("default", { month: "long" }),
      product: s.productName || s.product || "Unknown",
      totalSales: s.totalSales || s.sales || 0,
      totalProfit: s.totalProfit || s.profit || 0,
    }));

    res.json(formatted);
  } catch (err) {
    console.error("Error fetching sales report:", err);
    res.status(500).json({ error: "Server error" });
  }
});

export default router;
