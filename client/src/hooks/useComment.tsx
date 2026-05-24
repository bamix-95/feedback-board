import { useState, useEffect } from "react";
import { axiosInstance } from "../lib/axios";
import useCommentStore from "../stores/comment.store";
import { getErrorMessage } from "../utils/getErrorMessage";
import { toast } from "sonner";
import type { Comment } from "../@types";
import type { CreateCommentInput } from "../schemas/comment.schema";

export const useGetComments = (postId: string) => {
  const [isLoading, setIsLoading] = useState(false);
  const setComments = useCommentStore((state) => state.setComments);

  useEffect(() => {
    const fetchComments = async () => {
      setIsLoading(true);
      try {
        const response = await axiosInstance.get<{ data: Comment[] }>(
          `/posts/${postId}/comments`,
        );
        setComments(response.data.data);
      } catch (error) {
        toast.error(getErrorMessage(error));
      } finally {
        setIsLoading(false);
      }
    };

    fetchComments();
  }, [postId, setComments]);

  return { isLoading };
};

export const useCreateComment = () => {
  const [isLoading, setIsLoading] = useState(false);
  const addComment = useCommentStore((state) => state.addComment);

  const createComment = async (
    postId: string,
    payload: CreateCommentInput,
    onSuccess?: () => void,
  ) => {
    setIsLoading(true);
    try {
      const response = await axiosInstance.post<{ data: Comment }>(
        `/posts/${postId}/comments`,
        payload,
      );
      addComment(response.data.data);
      toast.success("Comment added!");
      onSuccess?.();
    } catch (error) {
      toast.error(getErrorMessage(error));
    } finally {
      setIsLoading(false);
    }
  };

  return { createComment, isLoading };
};

export const useDeleteComment = () => {
  const [isLoading, setIsLoading] = useState(false);
  const deleteComment = useCommentStore((state) => state.deleteComment);

  const remove = async (postId: string, commentId: string) => {
    setIsLoading(true);
    try {
      await axiosInstance.delete(`/posts/${postId}/comments/${commentId}`);
      deleteComment(commentId);
      toast.success("Comment deleted.");
    } catch (error) {
      toast.error(getErrorMessage(error));
    } finally {
      setIsLoading(false);
    }
  };

  return { remove, isLoading };
};
