import { useReducer } from "react";
import { AuthContext } from "../context/fakeAuthContext.jsx";
const initialState = {
  user: null,
  isAuthenticated: false,
};
const reducer = (state, action) => {
  switch (action.type) {
    case "LOGIN":
      return { ...state, user: action.payload, isAuthenticated: true };
    case "LOGOUT":
      return { ...state, user: null, isAuthenticated: false };
    default:
      return initialState;
  }
};
const FAKE_USER = {
  name: "shahenda",
  email: "shahenda@example.com",
  password: "123456",
  avatar: "https://i.pravatar.cc/100?u=zz",
};

export default function AuthProvider({ children }) {
  const [{ user, isAuthenticated }, dispatch] = useReducer(
    reducer,
    initialState,
  );

  const login = (email, password) => {
    // Fake login implementation
    email === FAKE_USER.email && password === FAKE_USER.password
      ? dispatch({ type: "LOGIN", payload: FAKE_USER })
      : alert("Invalid email or password");
    return FAKE_USER;
    // In a real app, you would make an API call to authenticate the user
  };
  const logout = () => {
    dispatch({ type: "LOGOUT" });
    // In a real app, you would clear the user's session on the server
  };

  return (
    <AuthContext.Provider value={{ login, logout, user, isAuthenticated }}>
      {children}
    </AuthContext.Provider>
  );
}
