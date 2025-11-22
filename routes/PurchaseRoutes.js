import express from "express";
import Purchase from "../models/Purchase.js";
import Product from "../models/Product.js";

const router = express.Router();

/**
 * GET all purchases
 */
router.get("/getPurchases", async (req, res) => {
  try {
    const purchases = await Purchase.find();

    const enriched = await Promise.all(
      purchases.map(async (p) => {
        const product = await Product.findOne({ sku: p.productSku });
        return {
          ...p.toObject(),
          productName: product ? product.name : null,
          productPrice: product ? product.price : null,
        };
      })
    );

    res.json({ success: true, purchases: enriched });
  } catch (error) {
    console.error("Get Purchases Error:", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
});

/**
 * CREATE Purchase
 */
router.post("/createPurchase", async (req, res) => {
  try {
    const { date, supplier, productSku, qty, mip } = req.body;

    const product = await Product.findOne({ sku: productSku });
    if (!product)
      return res
        .status(404)
        .json({ success: false, message: "Product not found" });

    // increase stock
    product.quantity += qty;
    await product.save();

    const purchase = new Purchase({ date, supplier, productSku, qty, mip });
    await purchase.save();

    res
      .status(201)
      .json({ success: true, message: "Purchase recorded", purchase });
  } catch (error) {
    console.error("Create Purchase Error:", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
});

/**
 * UPDATE Purchase by purchaseId
 */
router.put("/updatePurchase/:purchaseId", async (req, res) => {
  try {
    const { date, supplier, productSku, qty, mip } = req.body;

    if (!date || !supplier || !productSku || !qty || !mip) {
      return res
        .status(400)
        .json({ success: false, message: "All fields are required" });
    }

    const purchase = await Purchase.findOne({
      purchaseId: req.params.purchaseId,
    });
    if (!purchase)
      return res
        .status(404)
        .json({ success: false, message: "Purchase not found" });

    const product = await Product.findOne({ sku: productSku });
    if (!product)
      return res
        .status(404)
        .json({ success: false, message: "Product not found" });

    

    // add new qty
    product.quantity += purchase.qty;
    await product.save();

    // update purchase
    purchase.date = date;
    purchase.supplier = supplier;
    purchase.productSku = productSku;
    purchase.qty = qty;
    purchase.mip = mip;
    purchase.totalMip = qty * mip;
    await purchase.save();

    res.json({ success: true, message: "Purchase updated", purchase });
  } catch (error) {
    console.error("Update Purchase Error:", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
});

/**
 * DELETE Purchase by purchaseId
 */
router.delete("/deletePurchase/:purchaseId", async (req, res) => {
  try {
    const purchase = await Purchase.findOneAndDelete({
      purchaseId: req.params.purchaseId,
    });
    if (!purchase)
      return res
        .status(404)
        .json({ success: false, message: "Purchase not found" });

    // rollback stock when deleting purchase
    const product = await Product.findOne({ sku: purchase.productSku });
    if (product) {
      product.quantity -= purchase.qty;
      await product.save();
    }

    res.json({ success: true, message: "Purchase deleted" });
  } catch (error) {
    console.error("Delete Purchase Error:", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
});

export default router;
