import Payment from "../models/payment.js";

export const myPayments = async (req, res) => {
  const payments = await Payment.find({ userId: req.user.id });
  res.json(payments);
};

export const allPayments = async (req, res) => {
  const payments = await Payment.find().populate("userId");
  res.json(payments);
};
