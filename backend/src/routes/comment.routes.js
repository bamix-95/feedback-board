import { Router } from "express";
import {
  getCommentsByPostController,
  createCommentController,
  deleteCommentController,
} from "../controllers/comment.controller.js";
import { authenticate } from "../middlewares/auth.middleware.js";
import { validate } from "../middlewares/validate.middleware.js";
import { createCommentSchema } from "../schemas/comment.schema.js";

const router = Router({ mergeParams: true });

router.get("/", getCommentsByPostController);
router.post(
  "/",
  authenticate,
  validate(createCommentSchema),
  createCommentController,
);
router.delete("/:commentId", authenticate, deleteCommentController);

export default router;
