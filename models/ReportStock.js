import mongoose from "mongoose";

const stockSchema = new mongoose.Schema({
  product: { type: String, required: true },
  stockIn: { type: Number, required: true },
  purchase: { type: Number, required: true },
  sale: { type: Number, required: true }
});

export default mongoose.model("Stock", stockSchema);
