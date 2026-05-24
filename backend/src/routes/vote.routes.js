import { Router } from "express";
import {
  toggleVoteController,
  getVotesController,
} from "../controllers/vote.controller.js";
import { authenticate } from "../middlewares/auth.middleware.js";

const router = Router({ mergeParams: true });

router.get("/", authenticate, getVotesController);
router.post("/", authenticate, toggleVoteController);

export default router;
