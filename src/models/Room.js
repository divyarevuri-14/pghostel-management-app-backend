import mongoose from "mongoose";

const roomSchema = new mongoose.Schema(
  {
    hostelId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Hostel",
    },
    roomNo: String,
    totalBeds: Number,
    occupiedBeds: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export default mongoose.model("Room", roomSchema);
