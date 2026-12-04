import { createContext, useContext } from 'react';
import type { Student } from '@/lib/wordpress/types';

export interface AuthValue {
  student: Student | null;
  login: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  refreshProfile: () => Promise<void>;
}

// Separate from refreshable components so provider and consumers share one context.
export const AuthContext = createContext<AuthValue | null>(null);

export function useAcademyAuth() {
  const value = useContext(AuthContext);
  if (!value) throw new Error('AcademyAuth is required');
  return value;
}