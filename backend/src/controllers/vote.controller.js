import { asyncHandler } from "../utils/asyncHandler.js";
import {
  toggleVoteService,
  getVoteCountService,
  getUserVoteService,
} from "../services/vote.service.js";

export const toggleVoteController = asyncHandler(async (req, res) => {
  const result = await toggleVoteService(req.params.postId, req.user.sub);
  const count = await getVoteCountService(req.params.postId);

  res.status(200).json({
    success: true,
    data: { ...result, count },
  });
});

export const getVotesController = asyncHandler(async (req, res) => {
  const count = await getVoteCountService(req.params.postId);
  const hasVoted = req.user
    ? await getUserVoteService(req.params.postId, req.user.sub)
    : false;

  res.status(200).json({
    success: true,
    data: { count, hasVoted },
  });
});
