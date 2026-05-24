import { Router } from "express";
import { authenticate } from "../middlewares/auth.middleware.js";
import {
  getMe,
  login,
  logout,
  register,
} from "../controllers/auth.controller.js";
import { authLimiter } from "../middlewares/rateLimit.middleware.js";

const router = Router();

router.post("/register", authLimiter, ...register);
router.post("/login", authLimiter, ...login);
router.post("/logout", authenticate, logout);
router.get("/me", authenticate, getMe);

export default router;
