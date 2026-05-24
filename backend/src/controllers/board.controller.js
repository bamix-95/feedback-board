import { asyncHandler } from "../utils/asyncHandler.js";
import {
  createBoardService,
  deleteBoardService,
  getAllBoardsService,
  getBoardByIdService,
  updateBoardService,
} from "../services/board.service.js";

export const getAllBoardsController = asyncHandler(async (req, res) => {
  const boards = await getAllBoardsService();
  res.status(200).json({ success: true, data: boards });
});

export const getBoardByIdController = asyncHandler(async (req, res) => {
  const board = await getBoardByIdService(req.params.id);
  res.status(200).json({ success: true, data: board });
});

export const createBoardController = asyncHandler(async (req, res) => {
  const board = await createBoardService(req.body, req.user.sub);
  res.status(201).json({ success: true, data: board });
});

export const updateBoardController = asyncHandler(async (req, res) => {
  const board = await updateBoardService(req.params.id, req.body);
  res.status(200).json({ success: true, data: board });
});

export const deleteBoardController = asyncHandler(async (req, res) => {
  await deleteBoardService(req.params.id);
  res
    .status(200)
    .json({ success: true, message: "Board deleted successfully." });
});
