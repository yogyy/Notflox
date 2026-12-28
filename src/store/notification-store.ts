import { create } from "zustand";
import { persist } from "zustand/middleware";

interface NotificationStore {
  clicked: boolean;
  setClicked: (clicked: boolean) => void;
}

export const useNotificationStore = create<NotificationStore>()(
  persist(
    (set) => ({
      clicked: false,
      setClicked: (clicked) => set({ clicked }),
    }),
    { name: "notif" },
  ),
);
