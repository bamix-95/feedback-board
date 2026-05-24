import { create } from "zustand";
import type { Comment } from "../@types";

interface CommentStoreProps {
  comments: Comment[];
  setComments: (comments: Comment[]) => void;
  addComment: (comment: Comment) => void;
  deleteComment: (id: string) => void;
}

const useCommentStore = create<CommentStoreProps>()((set) => ({
  comments: [],

  setComments: (comments) => set({ comments }),

  addComment: (comment) =>
    set((state) => ({ comments: [...state.comments, comment] })),

  deleteComment: (id) =>
    set((state) => ({
      comments: state.comments.filter((c) => c.id !== id),
    })),
}));

export default useCommentStore;
