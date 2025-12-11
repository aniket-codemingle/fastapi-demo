import { createContext, useState } from "react";
import { useNavigate } from "react-router-dom";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(localStorage.getItem("access_token") || null);
  const navigate = useNavigate();

  const login = (newToken) => {
    localStorage.setItem("access_token", newToken);
    setToken(newToken);
    navigate("/users");
  };

  const logout = () => {
    localStorage.removeItem("access_token");
    setToken(null);
    navigate("/login");
  };

  return (
    <AuthContext.Provider value={{ token, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
