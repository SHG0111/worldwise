import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/fakeAuthContext";
import { useEffect } from "react";

function ProtectedRoute({ children }) {
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();
  useEffect(() => {
    if (isAuthenticated !== true) {
      navigate("/", { replace: true });
    }
  }, [isAuthenticated, navigate]);
  return children;
}

export default ProtectedRoute;
