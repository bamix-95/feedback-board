import { useState, useEffect } from "react";
import { axiosInstance } from "../lib/axios";
import useVoteStore from "../stores/vote.store";
import { getErrorMessage } from "../utils/getErrorMessage";
import { toast } from "sonner";

export const useGetVotes = (postId: string) => {
  const [isLoading, setIsLoading] = useState(false);
  const setVote = useVoteStore((state) => state.setVote);

  useEffect(() => {
    const fetchVotes = async () => {
      setIsLoading(true);
      try {
        const response = await axiosInstance.get<{
          data: { count: number; hasVoted: boolean };
        }>(`/posts/${postId}/votes`);
        setVote(postId, response.data.data.count, response.data.data.hasVoted);
      } catch (error) {
        console.error(getErrorMessage(error));
      } finally {
        setIsLoading(false);
      }
    };

    fetchVotes();
  }, [postId, setVote]);

  return { isLoading };
};

export const useToggleVote = () => {
  const [isLoading, setIsLoading] = useState(false);
  const toggleVote = useVoteStore((state) => state.toggleVote);

  const toggle = async (postId: string) => {
    toggleVote(postId);
    setIsLoading(true);
    try {
      await axiosInstance.post(`/posts/${postId}/votes`);
    } catch (error) {
      toggleVote(postId);
      toast.error(getErrorMessage(error));
    } finally {
      setIsLoading(false);
    }
  };

  return { toggle, isLoading };
};
