import express from "express";
import CrmData from "../models/CrmData.js";
import upload from "../middleware/upload.js";

const router = express.Router();

/* -------------------- CREATE CRM WITH IMAGE -------------------- */
router.post("/createCrm", upload.single("image"), async (req, res) => {
  try {
    console.log("📩 Received Body:", req.body);
    console.log("🖼 Uploaded File:", req.file);

    const requiredFields = ["name", "company", "email", "phone", "address", "city", "pincode", "state", "quantity"];

    for (let field of requiredFields) {
      if (!req.body[field]) {
        return res.status(400).json({ error: `${field} is required` });
      }
    }

    const crm = new CrmData({
      ...req.body,
      image: req.file ? req.file.filename : null,
      type: req.body.type || "Lead",
      dealStatus: req.body.dealStatus || "qualified",
    });

    await crm.save();
    res.status(201).json({ success: true, message: "CRM created successfully", data: crm });

  } catch (error) {
    console.error("❌ Error creating CRM:", error);
    res.status(500).json({ error: error.message });
  }
});

/* -------------------- GET ALL LEADS -------------------- */
router.get("/getCrmLead", async (req, res) => {
  try {
    const leads = await CrmData.find({ type: "Lead" });
    res.json(leads);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

/* -------------------- GET ALL DEALS -------------------- */
router.get("/getCrmDeal", async (req, res) => {
  try {
    const deals = await CrmData.find({ type: "Deal" });
    res.json(deals);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

/* -------------------- UPDATE CRM (WITH OPTIONAL IMAGE UPLOAD) -------------------- */
router.put("/updateCrm/:id", upload.single("image"), async (req, res) => {
  try {
    const updateData = { ...req.body };
    if (req.file) updateData.image = req.file.filename;

    const updatedCRM = await CrmData.findByIdAndUpdate(req.params.id, updateData, { new: true });

    if (!updatedCRM) {
      return res.status(404).json({ error: "CRM record not found" });
    }

    res.json({ success: true, message: "CRM updated", data: updatedCRM });
  } catch (error) {
    console.error("❌ Update Error:", error);
    res.status(500).json({ error: error.message });
  }
});

/* -------------------- CONVERT LEAD → DEAL -------------------- */
router.put("/updateType/:id", async (req, res) => {
  try {
    const crm = await CrmData.findByIdAndUpdate(req.params.id, { type: "Deal" }, { new: true });

    if (!crm) return res.status(404).json({ error: "CRM not found" });

    res.json({ success: true, message: "Lead converted to Deal", data: crm });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

/* -------------------- DELETE CRM -------------------- */
router.delete("/deleteCrm/:id", async (req, res) => {
  try {
    const deleted = await CrmData.findByIdAndDelete(req.params.id);

    if (!deleted) return res.status(404).json({ error: "CRM not found" });

    res.json({ success: true, message: "CRM deleted" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
