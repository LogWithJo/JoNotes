import { create } from "zustand";
import { devtools, persist } from "zustand/middleware";
import type { UserData } from "@/lib/type";

interface AUTH_TYPE {
  userData: UserData | null;
  updateUserData: (newData: UserData) => void;
}

export const useUserData = create<AUTH_TYPE>()(
  devtools(
    persist(
      (set) => ({
        userData: null,
        updateUserData: (newData) => set({ userData: newData }),
      }),
      { name: "user-data-storage" },
    ),
  ),
);
