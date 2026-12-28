import { create } from "zustand";
import type { Movie } from "~/types/tmdb-type";

interface ModalStore {
  showModal: boolean;
  movie: Movie | null;
  setShowModal: (showModal: boolean) => void;
  setMovie: (movie: Movie | null) => void;
}

export const useModalStore = create<ModalStore>()((set) => ({
  showModal: false,
  movie: null,
  setShowModal: (showModal) => set({ showModal }),
  setMovie: (movie) => set({ movie }),
}));
