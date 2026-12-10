
import { createContext, useContext, useState } from "react";
import {
  getUsers,
  saveUsers,
  getCurrentUser,
  saveCurrentUser
} from "../utils/storage";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {

  const [currentUser, setCurrentUser] = useState(getCurrentUser());

  // Register User
  const register = (userData) => {
    const users = getUsers();

    const existingUser = users.find(
      (user) => user.email === userData.email
    );

    if (existingUser) {
      return {
        success: false,
        message: "Email already registered!"
      };
    }

    const newUser = {
      id: Date.now(),
      name: userData.name,
      email: userData.email,
      phone: userData.phone,
      password: userData.password,
      role: userData.role
    };

    saveUsers([...users, newUser]);

    return {
      success: true,
      message: "Registration successful!"
    };
  };

  // Login User
  const login = (email, password) => {
    const users = getUsers();

    const user = users.find(
      (user) => user.email === email
    );

    if (!user) {
      return {
        success: false,
        message: "No user found. Please register first!"
      };
    }

    if (user.password !== password) {
      return {
        success: false,
        message: "Incorrect password!"
      };
    }

    const loggedInUser = {
      id: user.id,
      name: user.name,
      email: user.email,
      phone: user.phone,
      role: user.role
    };

    saveCurrentUser(loggedInUser);
    setCurrentUser(loggedInUser);

    return {
      success: true,
      user: loggedInUser
    };
  };

  // Logout User
  const logout = () => {
    localStorage.removeItem("currentUser");
    setCurrentUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        currentUser,
        register,
        login,
        logout
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

// Custom Hook
export const useAuth = () => {
  return useContext(AuthContext);
};
