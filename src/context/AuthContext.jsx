
import { createContext, useContext, useEffect, useState } from "react";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged
} from "firebase/auth";

import { doc, getDoc, setDoc } from "firebase/firestore";
import { auth, db } from "../firebase";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);

  // Check logged-in user
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      try {
        if (user) {
          const userRef = doc(db, "users", user.uid);
          const userSnap = await getDoc(userRef);

          if (userSnap.exists()) {
            setCurrentUser({
              id: user.uid,
              ...userSnap.data()
            });
          } else {
            setCurrentUser({
              id: user.uid,
              email: user.email
            });
          }
        } else {
          setCurrentUser(null);
        }
      } catch (error) {
        console.error("User details error:", error);
        setCurrentUser(null);
      } finally {
        setAuthLoading(false);
      }
    });

    return () => unsubscribe();
  }, []);

  // Register
  const register = async (userData) => {
    try {
      const email = userData.email.trim().toLowerCase();

      const userCredential = await createUserWithEmailAndPassword(
        auth,
        email,
        userData.password
      );

      const newUser = {
        name: userData.name,
        email,
        phone: userData.phone,
        role: userData.role
      };

      await setDoc(
        doc(db, "users", userCredential.user.uid),
        newUser
      );

      setCurrentUser({
        id: userCredential.user.uid,
        ...newUser
      });

      return {
        success: true,
        message: "Registration successful!"
      };
    } catch (error) {
      console.error("Firebase Register Error:", error);

      let message = "Registration failed. Please try again.";

      if (error.code === "auth/email-already-in-use") {
        message = "Email already registered!";
      } else if (error.code === "auth/weak-password") {
        message = "Password should contain at least 6 characters.";
      } else if (error.code === "auth/invalid-email") {
        message = "Invalid email address.";
      } else if (error.code === "permission-denied") {
        message = "Firestore permission denied. Please check Firebase Rules.";
      }

      return {
        success: false,
        message
      };
    }
  };

  // Login
  const login = async (email, password) => {
    try {
      const userCredential = await signInWithEmailAndPassword(
        auth,
        email.trim().toLowerCase(),
        password
      );

      const userRef = doc(db, "users", userCredential.user.uid);
      const userSnap = await getDoc(userRef);

      if (!userSnap.exists()) {
        await signOut(auth);

        return {
          success: false,
          message: "User profile not found. Please register again."
        };
      }

      const user = {
        id: userCredential.user.uid,
        ...userSnap.data()
      };

      setCurrentUser(user);

      return {
        success: true,
        user
      };
    } catch (error) {
      console.error("Firebase Login Error:", error);

      let message = "Login failed. Please try again.";

      if (
        error.code === "auth/invalid-credential" ||
        error.code === "auth/wrong-password" ||
        error.code === "auth/user-not-found"
      ) {
        message = "Invalid email or password!";
      } else if (error.code === "permission-denied") {
        message = "Firestore permission denied. Please check Firebase Rules.";
      } else if (error.code === "auth/network-request-failed") {
        message = "Network error. Please check your internet connection.";
      }

      return {
        success: false,
        message
      };
    }
  };

  // Logout
  const logout = async () => {
    try {
      await signOut(auth);
      setCurrentUser(null);
    } catch (error) {
      console.error("Logout Error:", error);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        currentUser,
        authLoading,
        register,
        login,
        logout
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
