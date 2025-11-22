import mongoose from "mongoose";

const salesSchema = new mongoose.Schema({
  year: { type: Number, required: true },
  month: { type: String, required: true },
  product: { type: String, required: true },
  totalSales: { type: Number, required: true },
  totalProfit: { type: Number, required: true }
});

export default mongoose.model("Sales", salesSchema);
