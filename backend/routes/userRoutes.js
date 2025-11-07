import express from "express";
import { getUserProfile, updateRewards } from "../controller/userController.js";
import { protect } from "../middlewares/authMiddleware.js";

const router = express.Router();

router.get("/profile", protect, getUserProfile);
router.put("/rewards", protect, updateRewards);

export default router;
