import User from "../models/User.js";

export const joinHostelRequest = async (req, res) => {
  const user = await User.findById(req.user.id);

  if (user.status !== "NEW") {
    return res.status(400).json({ message: "Already requested or joined" });
  }

  user.hostel = req.body.hostelId;
  user.status = "PENDING";
  await user.save();

  res.json({ message: "Join request sent" });
};
