import { createContext, useContext, useMemo, useState } from "react";

const AuthContext = createContext(null);
export function AuthProvider({ children }) {
  const [token, setToken] = useState(() => localStorage.getItem("medi_token"));
  const [user, setUser] = useState(() => {
    try { return JSON.parse(localStorage.getItem("medi_user") || "null"); }
    catch { return null; }
  });

  function login(data) {
    localStorage.setItem("medi_token", data.token);
    localStorage.setItem("medi_user", JSON.stringify(data.user));
    setToken(data.token); setUser(data.user);
  }
  function logout() {
    localStorage.removeItem("medi_token"); localStorage.removeItem("medi_user");
    setToken(null); setUser(null);
  }
  const value = useMemo(() => ({ token, user, login, logout }), [token, user]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used inside AuthProvider");
  return context;
}
