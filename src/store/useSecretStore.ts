import { create } from 'zustand';
import { SecretEntry } from '../lib/scrubber'; 

interface SecretStore {
  secrets: SecretEntry[];
  addSecrets: (newSecrets: SecretEntry[]) => void;
  clearSecrets: () => void;
}

export const useSecretStore = create<SecretStore>((set) => ({
  secrets: [],
  addSecrets: (newSecrets) => 
    set((state) => ({ 
      secrets: [...state.secrets, ...newSecrets] 
    })),
  clearSecrets: () => set({ secrets: [] }),
}));