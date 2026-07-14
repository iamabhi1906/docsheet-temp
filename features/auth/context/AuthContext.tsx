"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { AuthService } from "../services/auth.service";
import type { AuthState } from "../types/auth.types";

const initialState: AuthState = { error: null, isLoading: true, user: null };
const AuthContext = createContext<AuthState>(initialState);

interface AuthProviderProps {
  children: React.ReactNode;
}

export function AuthProvider({ children }: AuthProviderProps) {
  const [state, setState] = useState<AuthState>(initialState);

  useEffect(() => {
    const unsubscribe = AuthService.subscribe((user) => {
      setState({ error: null, isLoading: false, user });
    });
    return unsubscribe;
  }, []);

  return <AuthContext.Provider value={state}>{children}</AuthContext.Provider>;
}

export function useAuthContext(): AuthState {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuthContext must be used within AuthProvider");
  }
  return context;
}
