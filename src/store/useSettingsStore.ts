import { create } from 'zustand';

export type Theme = 'light' | 'dark' | 'system';

export interface RulesConfig {
  email: boolean;
  creditCard: boolean;
  phone: boolean;
  ssn: boolean;
}

interface SettingsStore {
  theme: Theme;
  rules: RulesConfig;
  setTheme: (theme: Theme) => void;
  setRule: (key: keyof RulesConfig, value: boolean) => void;
  resetRules: () => void;
}

const DEFAULT_RULES: RulesConfig = {
  email: true,
  creditCard: true,
  phone: true,
  ssn: true,
};

export const useSettingsStore = create<SettingsStore>((set) => ({
  theme: 'system',
  rules: { ...DEFAULT_RULES },
  setTheme: (theme) => set({ theme }),
  setRule: (key, value) =>
    set((state) => ({ rules: { ...state.rules, [key]: value } })),
  resetRules: () => set({ rules: { ...DEFAULT_RULES } }),
}));
