import mongoose from "mongoose";

const complaintSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    hostelId: { type: mongoose.Schema.Types.ObjectId, ref: "Hostel" },
    message: String,
    status: { type: String, default: "OPEN" },
  },
  { timestamps: true }
);

export default mongoose.model("Complaint", complaintSchema);
