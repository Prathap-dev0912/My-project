import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

type AuthState = {
  userId: string | null;
  email: string | null;
  firstName?: string | null;
  lastName?: string | null;

  isAuthenticated: boolean;
  hasHydrated: boolean;

  setAuth: (data: {
    userId: string;
    email: string;
    firstName?: string | null;
    lastName?: string | null;
  }) => void;

  updateProfile: (data: {
    email?: string | null;
    firstName?: string | null;
    lastName?: string | null;
  }) => void;

  clearAuth: () => void;
  clearEmail: () => void;
  setHasHydrated: (hydrated: boolean) => void;
};

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      userId: null,
      email: null,
      firstName: null,
      lastName: null,

      isAuthenticated: false,
      hasHydrated: false,

      setAuth: ({ userId, email, firstName = null, lastName = null }) =>
        set({
          userId,
          email,
          firstName,
          lastName,
          isAuthenticated: true,
        }),

      updateProfile: ({ email, firstName, lastName }) =>
        set((state) => ({
          email: email ?? state.email,
          firstName: firstName ?? state.firstName,
          lastName: lastName ?? state.lastName,
        })),
      clearEmail: () =>
        set((state) => ({
          ...state,
          email: null,
        })),
      clearAuth: () =>
        set({
          userId: null,
          email: null,
          firstName: null,
          lastName: null,
          isAuthenticated: false,
        }),

      setHasHydrated: (hydrated) => set({ hasHydrated: hydrated }),
    }),
    {
      name: "auth-storage",
      storage: createJSONStorage(() =>
        typeof window === "undefined" ? undefined! : window.sessionStorage,
      ),

      onRehydrateStorage: () => (state) => {
        state?.setHasHydrated(true);
      },
    },
  ),
);
