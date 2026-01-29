import mongoose from "mongoose";

const paymentSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    amount: Number,
    month: String,
    status: { type: String, default: "PAID" },
  },
  { timestamps: true }
);

export default mongoose.model("Payment", paymentSchema);
