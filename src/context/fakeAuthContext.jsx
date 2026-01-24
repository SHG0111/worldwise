import { createContext, useContext } from "react";

export const AuthContext = createContext();
export const useAuth = () => {
  const context = useContext(AuthContext);
  return context === undefined
    ? console.error("useAuth must be used within an AuthProvider")
    : context;
};
