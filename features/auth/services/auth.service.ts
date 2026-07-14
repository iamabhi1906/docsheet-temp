import {
  GoogleAuthProvider,
  onAuthStateChanged,
  signInWithPopup,
  signOut,
  type Unsubscribe,
  type User,
} from "firebase/auth";
import { auth } from "@/lib/firebase";
import type { AuthUser } from "../types/auth.types";

const provider = new GoogleAuthProvider();
provider.setCustomParameters({ prompt: "select_account" });

function toAuthUser(user: User): AuthUser {
  return {
    displayName: user.displayName,
    email: user.email,
    photoURL: user.photoURL,
    uid: user.uid,
  };
}

export const AuthService = {
  async signInWithGoogle(): Promise<AuthUser> {
    const result = await signInWithPopup(auth, provider);
    return toAuthUser(result.user);
  },

  async signOut(): Promise<void> {
    await signOut(auth);
  },

  subscribe(onChange: (user: AuthUser | null) => void): Unsubscribe {
    return onAuthStateChanged(auth, (user) => {
      onChange(user ? toAuthUser(user) : null);
    });
  },
};
