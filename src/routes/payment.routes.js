import express from "express";
import { myPayments, allPayments } from "../controllers/payment.controller.js";
import { protect } from "../middlewares/auth.middleware.js";
import { authorize } from "../middlewares/role.middleware.js";

const router = express.Router();

router.get("/my", protect, myPayments);
router.get("/all", protect, authorize("ADMIN"), allPayments);

export default router;
