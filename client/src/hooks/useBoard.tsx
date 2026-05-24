import { useState, useEffect } from "react";
import { axiosInstance } from "../lib/axios";
import useBoardStore from "../stores/board.store";
import { getErrorMessage } from "../utils/getErrorMessage";
import { toast } from "sonner";
import type { Board } from "../@types";
import type {
  CreateBoardInput,
  UpdateBoardInput,
} from "../schemas/board.schema";

export const useGetBoards = () => {
  const [isLoading, setIsLoading] = useState(false);
  const setBoards = useBoardStore((state) => state.setBoards);

  useEffect(() => {
    const fetchBoards = async () => {
      setIsLoading(true);
      try {
        const response = await axiosInstance.get<{ data: Board[] }>("/boards");
        setBoards(response.data.data);
      } catch (error) {
        toast.error(getErrorMessage(error));
      } finally {
        setIsLoading(false);
      }
    };

    fetchBoards();
  }, [setBoards]);

  return { isLoading };
};

export const useGetBoardById = (id: string) => {
  const [isLoading, setIsLoading] = useState(false);
  const setSelectedBoard = useBoardStore((state) => state.setSelectedBoard);

  useEffect(() => {
    const fetchBoard = async () => {
      setIsLoading(true);
      try {
        const response = await axiosInstance.get<{ data: Board }>(
          `/boards/${id}`,
        );
        setSelectedBoard(response.data.data);
      } catch (error) {
        toast.error(getErrorMessage(error));
      } finally {
        setIsLoading(false);
      }
    };

    fetchBoard();
  }, [id, setSelectedBoard]);

  return { isLoading };
};

export const useCreateBoard = () => {
  const [isLoading, setIsLoading] = useState(false);
  const addBoard = useBoardStore((state) => state.addBoard);

  const createBoard = async (
    payload: CreateBoardInput,
    onSuccess?: () => void,
  ) => {
    setIsLoading(true);
    try {
      const response = await axiosInstance.post<{ data: Board }>(
        "/boards",
        payload,
      );
      addBoard(response.data.data);
      toast.success("Board created successfully!");
      onSuccess?.();
    } catch (error) {
      toast.error(getErrorMessage(error));
    } finally {
      setIsLoading(false);
    }
  };

  return { createBoard, isLoading };
};

export const useUpdateBoard = () => {
  const [isLoading, setIsLoading] = useState(false);
  const updateBoard = useBoardStore((state) => state.updateBoard);

  const update = async (
    id: string,
    payload: UpdateBoardInput,
    onSuccess?: () => void,
  ) => {
    setIsLoading(true);
    try {
      const response = await axiosInstance.patch<{ data: Board }>(
        `/boards/${id}`,
        payload,
      );
      updateBoard(response.data.data);
      toast.success("Board updated successfully!");
      onSuccess?.();
    } catch (error) {
      toast.error(getErrorMessage(error));
    } finally {
      setIsLoading(false);
    }
  };

  return { update, isLoading };
};

export const useDeleteBoard = () => {
  const [isLoading, setIsLoading] = useState(false);
  const deleteBoard = useBoardStore((state) => state.deleteBoard);

  const remove = async (id: string, onSuccess?: () => void) => {
    setIsLoading(true);
    try {
      await axiosInstance.delete(`/boards/${id}`);
      deleteBoard(id);
      toast.success("Board deleted successfully!");
      onSuccess?.();
    } catch (error) {
      toast.error(getErrorMessage(error));
    } finally {
      setIsLoading(false);
    }
  };

  return { remove, isLoading };
};
