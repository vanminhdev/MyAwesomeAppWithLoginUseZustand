import { create } from 'zustand';

interface AuthState {
  isLoggedIn: boolean;
  users: Record<string, string>;
  login: (username: string, password: string) => boolean;
  logout: () => void;
  register: (username: string, password: string) => boolean;
}

export const useAuthStore = create<AuthState>((set, get) => ({
  isLoggedIn: false,
  users: {},
  login: (username, password) => {
    const { users } = get();
    if (users[username] !== undefined && users[username] === password) {
      set({ isLoggedIn: true });
      return true;
    }
    return false;
  },
  logout: () => set({ isLoggedIn: false }),
  register: (username, password) => {
    const { users } = get();
    if (users[username] !== undefined) return false;
    set({ users: { ...users, [username]: password } });
    return true;
  }
}));