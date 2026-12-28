"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { loginRequest, registerRequest } from "@/services/authService";
import { ROLE_LABELS } from "@/constants/roles";

const AuthContext = createContext(null);
const STORAGE_KEY = "swiftride_auth";

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Restore the login after a refresh
  // (remember me → localStorage, otherwise sessionStorage)
  useEffect(() => {
    try {
      const saved =
        localStorage.getItem(STORAGE_KEY) || sessionStorage.getItem(STORAGE_KEY);
      if (saved) setUser(JSON.parse(saved).user);
    } catch {
      localStorage.removeItem(STORAGE_KEY);
      sessionStorage.removeItem(STORAGE_KEY);
    }
    setLoading(false);
  }, []);

  async function login(credentials, { expectedRole, remember = true } = {}) {
    const data = await loginRequest(credentials);

    // The tab the user chose must match the role the server says they have
    if (expectedRole && data.user.role !== expectedRole) {
      throw new Error(
        `This account can't sign in as ${ROLE_LABELS[expectedRole]}. Please choose the right tab.`
      );
    }

    const storage = remember ? localStorage : sessionStorage;
    storage.setItem(
      STORAGE_KEY,
      JSON.stringify({ token: data.token, user: data.user })
    );
    setUser(data.user);
    return data.user;
  }

  async function register(form) {
    await registerRequest(form);
    // After creating the account, log in automatically
    return login({ email: form.email, password: form.password });
  }

  function logout() {
    localStorage.removeItem(STORAGE_KEY);
    sessionStorage.removeItem(STORAGE_KEY);
    setUser(null);
  }

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside <AuthProvider>");
  return ctx;
}