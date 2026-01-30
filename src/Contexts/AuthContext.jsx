import { createContext, useEffect, useState, useCallback } from "react";
import {
  onAuthStateChanged,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  signInWithPopup,
  signInWithRedirect,
  updateProfile,
} from "firebase/auth";
import { auth, googleProvider } from "../Firebase/Firebase";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [initializing, setInitializing] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      console.log("onAuthStateChanged ->", currentUser);
      setUser(currentUser);
      if (initializing) setInitializing(false);
    });
    return () => unsubscribe();
  }, [initializing]);

  const signup = useCallback(async (email, password, username) => {
    const cred = await createUserWithEmailAndPassword(auth, email, password);
    if (username) {
      try {
        await updateProfile(cred.user, { displayName: username });
        setUser({ ...cred.user, displayName: username });
      } catch (e) {
        console.warn("Failed to update profile:", e);
      }
    }
    return cred;
  }, []);

  const login = useCallback(async (email, password) => {
    return await signInWithEmailAndPassword(auth, email, password);
  }, []);

  const logout = useCallback(async () => {
    await signOut(auth);
    setUser(null);
  }, []);

  const signInWithGoogle = useCallback(async () => {
    try {
      const res = await signInWithPopup(auth, googleProvider);
      return res;
    } catch (err) {
      try {
        await signInWithRedirect(auth, googleProvider);
      } catch (e) {
        throw e;
      }
      throw err;
    }
  }, []);

  const value = {
    user,
    initializing,
    signup,
    login,
    logout,
    signInWithGoogle,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
