import { create } from "zustand";

interface AuthStore {
  state: "login" | "register";
  provider: "google" | "github" | null;
  setState: (state: AuthStore["state"]) => void;
  setProvider: (provider: AuthStore["provider"]) => void;
}

export const useAuthStore = create<AuthStore>()((set) => ({
  state: "login",
  provider: null,
  setState: (state) => set({ state }),
  setProvider: (provider) => set({ provider }),
}));
