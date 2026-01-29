import mongoose from "mongoose";

const hostelSchema = new mongoose.Schema(
  {
    name: String,
    location: String,
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
  },
  { timestamps: true }
);

export default mongoose.model("Hostel", hostelSchema);
