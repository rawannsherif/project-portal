import { createContext, useContext, useState } from 'react';
import type { ReactNode } from 'react';
import { login } from '../api/mockApi';
import type { User } from '../types';

const SESSION_KEY = "project-portal-session";

interface AuthContextValue {
    user: User | null;
    signIn: (username: string) => Promise<void>;
    signOut: () => void;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

function isUser(value: unknown): value is User {
    if (typeof value !=='object' || value ===null) return false;
    return 'id' in value && typeof value.id === 'string'
        && 'username' in value && typeof value.username === 'string'
        && 'name' in value && typeof value.name === 'string'
        && 'role' in value && (value.role === 'admin' || value.role === 'member');
}

function restoreSession(): User | null {
  try {
    const stored = localStorage.getItem(SESSION_KEY);
    if (!stored) return null;
    const parsed: unknown = JSON.parse(stored);
    return isUser(parsed) ? parsed : null;
  } catch {
    return null;
  }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(restoreSession);

  async function signIn(username: string) {
    const signedInUser = await login(username);
    localStorage.setItem(SESSION_KEY, JSON.stringify(signedInUser));
    setUser(signedInUser);
  }

  function signOut() {
    localStorage.removeItem(SESSION_KEY);
    setUser(null);
  }

  return (
    <AuthContext.Provider value={{ user, signIn, signOut }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider.');
  return context;
}

    
