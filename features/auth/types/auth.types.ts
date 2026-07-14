import type { User } from "firebase/auth";

export type AuthUser = Pick<User, "displayName" | "email" | "photoURL" | "uid">;

export interface AuthState {
  error: string | null;
  isLoading: boolean;
  user: AuthUser | null;
}
