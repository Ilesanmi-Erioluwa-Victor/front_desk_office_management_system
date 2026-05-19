import React from "react";
import { createContext, useContext, useMemo, useState } from "react";
import { api } from "../api/client";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(() =>
    localStorage.getItem("frontdesk_token"),
  );
  const [user, setUser] = useState(() => {
    const stored = localStorage.getItem("frontdesk_user");
    return stored ? JSON.parse(stored) : null;
  });

  const login = async (email, password) => {
    const { data } = await api.post("/auth/login", { email, password });
    localStorage.setItem("frontdesk_token", data.token);
    localStorage.setItem("frontdesk_user", JSON.stringify(data.user));
    setToken(data.token);
    setUser(data.user);
    return data.user;
  };

  const logout = async () => {
    try {
      if (token) await api.post("/auth/logout");
    } finally {
      localStorage.removeItem("frontdesk_token");
      localStorage.removeItem("frontdesk_user");
      setToken(null);
      setUser(null);
    }
  };

  const value = useMemo(
    () => ({ token, user, isAuthenticated: Boolean(token), login, logout }),
    [token, user],
  );
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => useContext(AuthContext);
