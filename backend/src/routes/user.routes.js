import { Router } from "express";
import { asyncHandler } from "../utils/asyncHandler.js";
import { getPostsByUserService } from "../services/post.service.js";
import { authenticate } from "../middlewares/auth.middleware.js";

const router = Router();

router.get(
  "/me/posts",
  authenticate,
  asyncHandler(async (req, res) => {
    const posts = await getPostsByUserService(req.user.sub);
    res.status(200).json({ success: true, data: posts });
  }),
);

export default router;
