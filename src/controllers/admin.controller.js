import User from "../models/User.js";
import Room from "../models/Room.js";
import Payment from "../models/payment.js";
import Complaint from "../models/Complaint.js";

export const adminDashboard = async (req, res) => {
  const users = await User.countDocuments();
  const rooms = await Room.countDocuments();
  const payments = await Payment.countDocuments();
  const complaints = await Complaint.countDocuments();

  res.json({ users, rooms, payments, complaints });
};
