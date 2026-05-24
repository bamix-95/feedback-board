import { useState, useEffect } from "react";
import { axiosInstance } from "../lib/axios";
import usePostStore from "../stores/post.store";
import { getErrorMessage } from "../utils/getErrorMessage";
import { toast } from "sonner";
import type { Post } from "../@types";
import type { CreatePostInput, UpdatePostInput } from "../schemas/post.schema";
import useVoteStore from "../stores/vote.store";

export const useGetPostsByBoard = (boardId: string) => {
  const [isLoading, setIsLoading] = useState(false);
  const setPosts = usePostStore((state) => state.setPosts);
  const setVote = useVoteStore((state) => state.setVote);

  useEffect(() => {
    const fetchPosts = async () => {
      setIsLoading(true);
      try {
        const response = await axiosInstance.get<{ data: Post[] }>(
          `/boards/${boardId}/posts`,
        );
        setPosts(response.data.data);
        await Promise.all(
          response.data.data.map(async (post) => {
            try {
              const voteRes = await axiosInstance.get<{
                data: { count: number; hasVoted: boolean };
              }>(`/posts/${post.id}/votes`);
              setVote(
                post.id,
                voteRes.data.data.count,
                voteRes.data.data.hasVoted,
              );
            } catch {
              setVote(post.id, 0, false);
            }
          }),
        );
      } catch (error) {
        toast.error(getErrorMessage(error));
      } finally {
        setIsLoading(false);
      }
    };

    fetchPosts();
  }, [boardId, setPosts, setVote]);

  return { isLoading };
};

export const useCreatePost = () => {
  const [isLoading, setIsLoading] = useState(false);
  const addPost = usePostStore((state) => state.addPost);

  const createPost = async (
    boardId: string,
    payload: CreatePostInput,
    onSuccess?: () => void,
  ) => {
    setIsLoading(true);
    try {
      const response = await axiosInstance.post<{ data: Post }>(
        `/boards/${boardId}/posts`,
        payload,
      );
      addPost(response.data.data);
      toast.success("Post created successfully!");
      onSuccess?.();
    } catch (error) {
      toast.error(getErrorMessage(error));
    } finally {
      setIsLoading(false);
    }
  };

  return { createPost, isLoading };
};

export const useUpdatePostStatus = () => {
  const [isLoading, setIsLoading] = useState(false);
  const updatePost = usePostStore((state) => state.updatePost);

  const updateStatus = async (
    boardId: string,
    postId: string,
    payload: UpdatePostInput,
    onSuccess?: () => void,
  ) => {
    setIsLoading(true);
    try {
      const response = await axiosInstance.patch<{ data: Post }>(
        `/boards/${boardId}/posts/${postId}`,
        payload,
      );
      updatePost(response.data.data);
      toast.success("Post status updated!");
      onSuccess?.();
    } catch (error) {
      toast.error(getErrorMessage(error));
    } finally {
      setIsLoading(false);
    }
  };

  return { updateStatus, isLoading };
};

export const useDeletePost = () => {
  const [isLoading, setIsLoading] = useState(false);
  const deletePost = usePostStore((state) => state.deletePost);

  const remove = async (
    boardId: string,
    postId: string,
    onSuccess?: () => void,
  ) => {
    setIsLoading(true);
    try {
      await axiosInstance.delete(`/boards/${boardId}/posts/${postId}`);
      deletePost(postId);
      toast.success("Post deleted successfully!");
      onSuccess?.();
    } catch (error) {
      toast.error(getErrorMessage(error));
    } finally {
      setIsLoading(false);
    }
  };

  return { remove, isLoading };
};
