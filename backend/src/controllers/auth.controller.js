import { loginSchema, registerSchema } from "../schemas/auth.schema.js";
import {
  loginService,
  registerService,
  getUserByIdService,
} from "../services/auth.service.js";
import { AppError } from "../utils/appError.js";
import { env } from "../config/env.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { signAndSendAuthToken } from "../utils/token.utils.js";
import { validate } from "../middlewares/validate.middleware.js";

export const register = [
  validate(registerSchema),
  asyncHandler(async (req, res) => {
    const user = await registerService(req.body);
    signAndSendAuthToken(res, user.id, user.role);
    res.status(201).json({
      success: true,
      message: "Registration successful",
      data: { user },
    });
  }),
];

export const login = [
  validate(loginSchema),
  asyncHandler(async (req, res) => {
    const user = await loginService(req.body);
    signAndSendAuthToken(res, user.id, user.role);
    res.status(200).json({
      success: true,
      message: "Login successful",
      data: { user },
    });
  }),
];

export const logout = asyncHandler(async (req, res) => {
  res.clearCookie("accessToken", {
    httpOnly: true,
    secure: env.NODE_ENV === "production",
    sameSite: env.NODE_ENV === "production" ? "strict" : "lax",
    path: "/",
  });

  return res.status(200).json({
    success: true,
    message: "Logged out successfully",
  });
});

export const getMe = asyncHandler(async (req, res) => {
  const userId = req.user.sub;
  const user = await getUserByIdService(userId);
  return res.status(200).json({
    success: true,
    data: { user },
  });
});
