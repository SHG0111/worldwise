import { useContext } from "react";
import { AuthContext } from "../context/fakeAuthContext";
const useAuth = () => {
  const context = useContext(AuthContext);
  return context === undefined
    ? console.error("useAuth must be used within an AuthProvider")
    : context;
};

export default useAuth;
