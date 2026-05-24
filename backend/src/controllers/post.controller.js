import { asyncHandler } from "../utils/asyncHandler.js";
import {
  createPostService,
  deletePostService,
  getPostsByBoardService,
  getPostByIdService,
  updatePostStatusService,
} from "../services/post.service.js";

export const getPostsByBoardController = asyncHandler(async (req, res) => {
  const posts = await getPostsByBoardService(req.params.boardId);
  res.status(200).json({ success: true, data: posts });
});

export const getPostByIdController = asyncHandler(async (req, res) => {
  const post = await getPostByIdService(req.params.postId);
  res.status(200).json({ success: true, data: post });
});

export const createPostController = asyncHandler(async (req, res) => {
  const post = await createPostService(
    req.body,
    req.params.boardId,
    req.user.sub,
  );
  res.status(201).json({ success: true, data: post });
});

export const updatePostStatusController = asyncHandler(async (req, res) => {
  const post = await updatePostStatusService(req.params.postId, req.body);
  res.status(200).json({ success: true, data: post });
});

export const deletePostController = asyncHandler(async (req, res) => {
  await deletePostService(req.params.postId);
  res
    .status(200)
    .json({ success: true, message: "Post deleted successfully." });
});
