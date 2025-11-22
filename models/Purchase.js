// models/Purchase.js
import mongoose from "mongoose";

const purchaseSchema = new mongoose.Schema(
  {
    purchaseId: {
      type: Number,
      unique: true
    },
    date: Date,
    supplier: String,
    productSku: String,
    qty: Number,
    mip: Number,
    totalMip: Number,
  },
  { timestamps: true }
);

// Auto-increment purchaseId before saving
purchaseSchema.pre("save", async function (next) {
  if (this.isNew) {
    const last = await mongoose.model("Purchase").findOne().sort("-purchaseId");
    this.purchaseId = last ? last.purchaseId + 1 : 1;
  }
  next();
});

export default mongoose.model("Purchase", purchaseSchema);
