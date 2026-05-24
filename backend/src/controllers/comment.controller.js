import { asyncHandler } from "../utils/asyncHandler.js";
import {
  getCommentsByPostService,
  createCommentService,
  deleteCommentService,
} from "../services/comment.service.js";

export const getCommentsByPostController = asyncHandler(async (req, res) => {
  const comments = await getCommentsByPostService(req.params.postId);
  res.status(200).json({ success: true, data: comments });
});

export const createCommentController = asyncHandler(async (req, res) => {
  const comment = await createCommentService(
    req.body,
    req.params.postId,
    req.user.sub,
  );
  res.status(201).json({ success: true, data: comment });
});

export const deleteCommentController = asyncHandler(async (req, res) => {
  await deleteCommentService(req.params.commentId, req.user.sub, req.user.role);
  res
    .status(200)
    .json({ success: true, message: "Comment deleted successfully." });
});
