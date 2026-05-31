import { useCallback, useEffect, useState } from "react";

const SESSION_KEY = "cardio-ai-demo-session";
const AUTH_EVENT = "cardio-ai-auth-change";

export type DemoUser = {
  id: number;
  name: string;
  email: string;
  role: string;
  createdAt: string;
};

const defaultUser: DemoUser = {
  id: 1,
  name: "Demo Patient",
  email: "patient@example.com",
  role: "user",
  createdAt: new Date().toISOString(),
};

function readSession(): DemoUser | null {
  try {
    return JSON.parse(localStorage.getItem(SESSION_KEY) || "null");
  } catch {
    return null;
  }
}

export function useAuth() {
  const [user, setUser] = useState<DemoUser | null>(() => readSession());

  useEffect(() => {
    const syncSession = () => setUser(readSession());

    window.addEventListener("storage", syncSession);
    window.addEventListener(AUTH_EVENT, syncSession);
    return () => {
      window.removeEventListener("storage", syncSession);
      window.removeEventListener(AUTH_EVENT, syncSession);
    };
  }, []);

  const login = useCallback((credentials: { email: string; password: string }) => {
    if (!credentials.email.trim() || !credentials.password.trim()) {
      throw new Error("Email and password are required.");
    }

    const nextUser: DemoUser = {
      ...defaultUser,
      email: credentials.email.trim(),
      name: credentials.email.split("@")[0] || defaultUser.name,
      createdAt: new Date().toISOString(),
    };

    localStorage.setItem(SESSION_KEY, JSON.stringify(nextUser));
    window.dispatchEvent(new Event(AUTH_EVENT));
    setUser(nextUser);
    return nextUser;
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem(SESSION_KEY);
    window.dispatchEvent(new Event(AUTH_EVENT));
    setUser(null);
  }, []);

  return {
    loading: false,
    user,
    isAuthenticated: Boolean(user),
    login,
    logout,
  };
}
