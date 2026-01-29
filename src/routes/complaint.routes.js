import express from "express";
import {
  createComplaint,
  myComplaints,
  allComplaints,
} from "../controllers/complaint.controller.js";
import { protect } from "../middlewares/auth.middleware.js";
import { authorize } from "../middlewares/role.middleware.js";

const router = express.Router();

router.post("/", protect, createComplaint);
router.get("/my", protect, myComplaints);
router.get("/all", protect, authorize("ADMIN"), allComplaints);

export default router;
