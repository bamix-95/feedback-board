import { create } from "zustand";
import type { Board } from "../@types";

interface BoardStoreProps {
  boards: Board[];
  selectedBoard: Board | null;
  setBoards: (boards: Board[]) => void;
  setSelectedBoard: (board: Board) => void;
  addBoard: (board: Board) => void;
  updateBoard: (board: Board) => void;
  deleteBoard: (id: string) => void;
}

const useBoardStore = create<BoardStoreProps>()((set) => ({
  boards: [],
  selectedBoard: null,

  setBoards: (boards) => set({ boards }),

  setSelectedBoard: (board) => set({ selectedBoard: board }),

  addBoard: (board) => set((state) => ({ boards: [board, ...state.boards] })),

  updateBoard: (board) =>
    set((state) => ({
      boards: state.boards.map((b) => (b.id === board.id ? board : b)),
    })),

  deleteBoard: (id) =>
    set((state) => ({
      boards: state.boards.filter((b) => b.id !== id),
    })),
}));

export default useBoardStore;
