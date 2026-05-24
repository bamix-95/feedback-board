import { Router } from "express";
import {
  createBoardController,
  deleteBoardController,
  getAllBoardsController,
  getBoardByIdController,
  updateBoardController,
} from "../controllers/board.controller.js";
import { authenticate } from "../middlewares/auth.middleware.js";
import { adminOnly } from "../middlewares/auth.middleware.js";

const router = Router();

router.get("/", getAllBoardsController);
router.get("/:id", getBoardByIdController);
router.post("/", authenticate, adminOnly, createBoardController);
router.patch("/:id", authenticate, adminOnly, updateBoardController);
router.delete("/:id", authenticate, adminOnly, deleteBoardController);

export default router;
