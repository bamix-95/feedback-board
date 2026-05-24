import { Router } from "express";
import {
  createPostController,
  deletePostController,
  getPostsByBoardController,
  getPostByIdController,
  updatePostStatusController,
} from "../controllers/post.controller.js";
import { authenticate } from "../middlewares/auth.middleware.js";
import { adminOnly } from "../middlewares/auth.middleware.js";
import { validate } from "../middlewares/validate.middleware.js";
import { createPostSchema, updatePostSchema } from "../schemas/post.schema.js";

const router = Router({ mergeParams: true });

router.get("/", getPostsByBoardController);
router.get("/:postId", getPostByIdController);
router.post(
  "/",
  authenticate,
  validate(createPostSchema),
  createPostController,
);
router.patch(
  "/:postId",
  authenticate,
  adminOnly,
  validate(updatePostSchema),
  updatePostStatusController,
);
router.delete("/:postId", authenticate, adminOnly, deletePostController);

export default router;
