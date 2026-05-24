import { create } from "zustand";

interface VoteState {
  votes: Record<string, { count: number; hasVoted: boolean }>;
  setVote: (postId: string, count: number, hasVoted: boolean) => void;
  toggleVote: (postId: string) => void;
}

const useVoteStore = create<VoteState>()((set) => ({
  votes: {},

  setVote: (postId, count, hasVoted) =>
    set((state) => ({
      votes: { ...state.votes, [postId]: { count, hasVoted } },
    })),

  toggleVote: (postId) =>
    set((state) => {
      const current = state.votes[postId] ?? { count: 0, hasVoted: false };
      return {
        votes: {
          ...state.votes,
          [postId]: {
            count: current.hasVoted ? current.count - 1 : current.count + 1,
            hasVoted: !current.hasVoted,
          },
        },
      };
    }),
}));

export default useVoteStore;
