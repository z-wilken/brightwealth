import { create } from 'zustand';

interface AppState {
  isLoggedIn: boolean;
  login: () => void;
  logout: () => void;
}

export const useStore = create<AppState>((set) => ({
  isLoggedIn: false,
  login: () => set({ isLoggedIn: true }),
  logout: () => set({ isLoggedIn: false }),
}));