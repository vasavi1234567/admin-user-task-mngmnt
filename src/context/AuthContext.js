import React, { createContext, useState } from "react";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [role, setRole] = useState(localStorage.getItem("role"));
  const [username, setUsername] = useState(localStorage.getItem("username"));

  const login = (user, userRole) => {
    localStorage.setItem("role", userRole);
    localStorage.setItem("username", user);

    setUsername(user);
    setRole(userRole);
  };

  const logout = () => {
    localStorage.removeItem("role");
    localStorage.removeItem("username");

    setUsername(null);
    setRole(null);
  };
  return (
    <AuthContext.Provider value={{ role, username, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
