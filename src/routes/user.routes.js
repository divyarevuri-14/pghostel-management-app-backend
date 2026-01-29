import express from "express";
import { protect } from "../middlewares/auth.middleware.js";
import { joinHostelRequest } from "../controllers/user.controller.js";

const router = express.Router();

router.post("/join-hostel", protect, joinHostelRequest);

export default router;
