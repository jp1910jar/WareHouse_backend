import mongoose from "mongoose";

const expenseSchema = new mongoose.Schema(
  {
    type: {
      type: String,
      enum: ["recurring", "nonrecurring"],
      required: true,
    },
    category: {
      type: String,
      required: true,
    },
    amount: {
      type: Number,
      required: true,
    },
    date: {
      type: Date,
      required: true,
    },
    paidTo: {
      type: String, // Optional (only if Salary selected)
    },
  },
  { timestamps: true }
);

export default mongoose.model("Expense", expenseSchema);
