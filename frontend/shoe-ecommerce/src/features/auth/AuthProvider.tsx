import { useCallback, useMemo, useState } from "react";
import { AuthContext } from "./AuthContext";
import type { AuthContextValue } from "./AuthContext";
import { loginRequest, logoutRequest } from "./authApi";
import type { AuthUser } from "./types";

// TODO: bỏ sessionStorage khi nối API thật. Chiến lược lưu token (TBD-02): xem ghi chú cuối bài.
const STORAGE_KEY = "mock_auth_user";

function readStoredUser(): AuthUser | null {
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as AuthUser) : null;
  } catch {
    return null;
  }
}

export default function AuthProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [user, setUser] = useState<AuthUser | null>(readStoredUser);

  const login = useCallback(async (email: string, password: string) => {
    const loggedIn = await loginRequest(email, password);
    setUser(loggedIn);
    try {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(loggedIn));
    } catch {
      /* bỏ qua */
    }
  }, []);

  const logout = useCallback(async () => {
    try {
      await logoutRequest();
    } finally {
      setUser(null);
      try {
        sessionStorage.removeItem(STORAGE_KEY);
      } catch {
        /* bỏ qua */
      }
    }
  }, []);

  const value = useMemo<AuthContextValue>(
    () => ({ user, isAuthenticated: user !== null, login, logout }),
    [user, login, logout],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
