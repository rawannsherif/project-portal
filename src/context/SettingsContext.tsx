import { createContext, useContext, useState } from 'react';
import type { ReactNode } from 'react';

const STORAGE_KEY = 'project-portal-compact';
interface SettingsContextValue {
  compact: boolean;
  setCompact: (value: boolean) => void;
}
const SettingsContext = createContext<SettingsContextValue | undefined>(undefined);

function restoreCompact() {
  try {
    return localStorage.getItem(STORAGE_KEY) === 'true';
  } catch {
    return false;
  }
}

export function SettingsProvider({ children }: { children: ReactNode }) {
  const [compact, updateCompact] = useState(restoreCompact);

  function setCompact(value: boolean) {
    localStorage.setItem(STORAGE_KEY, String(value));
    updateCompact(value);
  }

  return (
    <SettingsContext.Provider value={{ compact, setCompact }}>
      {children}
    </SettingsContext.Provider>
  );
}

export function useSettings() {
  const context = useContext(SettingsContext);
  if (!context) throw new Error('useSettings must be used within SettingsProvider.');
  return context;
}
