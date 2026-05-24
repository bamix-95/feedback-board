import { create } from "zustand";
import type { Post } from "../@types";

interface PostStoreProps {
  posts: Post[];
  selectedPost: Post | null;
  setPosts: (posts: Post[]) => void;
  setSelectedPost: (post: Post) => void;
  addPost: (post: Post) => void;
  updatePost: (post: Post) => void;
  deletePost: (id: string) => void;
}

const usePostStore = create<PostStoreProps>()((set) => ({
  posts: [],
  selectedPost: null,

  setPosts: (posts) => set({ posts }),

  setSelectedPost: (post) => set({ selectedPost: post }),

  addPost: (post) => set((state) => ({ posts: [post, ...state.posts] })),

  updatePost: (post) =>
    set((state) => ({
      posts: state.posts.map((p) => (p.id === post.id ? post : p)),
    })),

  deletePost: (id) =>
    set((state) => ({
      posts: state.posts.filter((p) => p.id !== id),
    })),
}));

export default usePostStore;
