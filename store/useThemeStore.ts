import { Appearance } from 'react-native';
import { create } from 'zustand';

interface ThemeState {
  colorScheme: 'light' | 'dark';
  setTheme: (theme: 'light' | 'dark') => void;
  hasHydrated: boolean;
  setHasHydrated: (status: boolean) => void;
}

export const useThemeStore = create<ThemeState>((set) => ({
  colorScheme: (Appearance.getColorScheme() as 'light' | 'dark') ?? 'light',
  setTheme: (theme) => set({ colorScheme: theme }),
  hasHydrated: false,
  setHasHydrated: (status) => set({ hasHydrated: status }),
}));

// Lắng nghe sự thay đổi của hệ điều hành
Appearance.addChangeListener(({ colorScheme }) => {
  if (colorScheme) {
    useThemeStore.getState().setTheme(colorScheme as 'light' | 'dark');
  }
});