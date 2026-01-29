import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  name: String,
  email: { type: String, unique: true },
  password: String,

  role: {
    type: String,
    enum: ["USER", "ADMIN"],
    default: "USER"
  },

  hostel: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Hostel",
    default: null
  },

  room: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Room",
    default: null
  },

  status: {
    type: String,
    enum: ["NEW", "PENDING", "ACTIVE"],
    default: "NEW"
  }
});

export default mongoose.model("User", userSchema);
