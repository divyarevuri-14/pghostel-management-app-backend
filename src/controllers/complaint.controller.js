import Complaint from "../models/Complaint.js";

export const createComplaint = async (req, res) => {
  const complaint = await Complaint.create({
    userId: req.user.id,
    hostelId: req.body.hostelId,
    message: req.body.message,
  });

  res.json(complaint);
};

export const myComplaints = async (req, res) => {
  const complaints = await Complaint.find({ userId: req.user.id });
  res.json(complaints);
};

export const allComplaints = async (req, res) => {
  const complaints = await Complaint.find()
    .populate("userId")
    .populate("hostelId");
  res.json(complaints);
};
