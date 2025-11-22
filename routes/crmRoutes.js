import express from "express";
import CrmData from "../models/CrmData.js";

const router = express.Router();

// 1️⃣ Create CRM Lead/Deal
router.post("/createCrm", async (req, res) => {
  try {
    const crm = new CrmData({
      ...req.body, // all fields, including quantity
      dealStatus: req.body.dealStatus || "qualified",
      type: req.body.type || "Lead",
    });

    await crm.save();
    res.status(201).json(crm);
  } catch (error) {
    console.error("Create CRM Error:", error);
    res.status(500).json({ error: error.message });
  }
});

// 2️⃣ Get Leads
router.get("/getCrmLead", async (req, res) => {
  try {
    const leads = await CrmData.find({ type: "Lead" });
    res.json(leads);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// 3️⃣ Get Deals
router.get("/getCrmDeal", async (req, res) => {
  try {
    const deals = await CrmData.find({ type: "Deal" });
    res.json(deals);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// 4️⃣ Update CRM by _id
router.put("/updateCrm/:id", async (req, res) => {
  try {
    const crm = await CrmData.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!crm) return res.status(404).json({ message: "CRM not found" });
    res.json(crm);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// 5️⃣ Update type (Lead → Deal)
router.put("/updateType/:id", async (req, res) => {
  try {
    const crm = await CrmData.findByIdAndUpdate(req.params.id, { type: "Deal" }, { new: true });
    if (!crm) return res.status(404).json({ message: "CRM not found" });
    res.json(crm);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// 6️⃣ Delete CRM
router.delete("/deleteCrm/:id", async (req, res) => {
  try {
    const crm = await CrmData.findByIdAndDelete(req.params.id);
    if (!crm) return res.status(404).json({ message: "CRM not found" });
    res.json({ success: true, message: "Lead/Deal deleted" });
  } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
});

export default router;
