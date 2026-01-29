import express from "express";
import { adminDashboard } from "../controllers/admin.controller.js";
import { protect } from "../middlewares/auth.middleware.js";
import { authorize } from "../middlewares/role.middleware.js";


const router = express.Router();

router.get("/dashboard", protect, authorize("ADMIN"), adminDashboard);

export default router;
