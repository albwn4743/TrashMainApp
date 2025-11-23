import { createContext, useContext, useState } from "react";

// Create context
const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [session, setSession] = useState(null); // Session state

  const setAuth = (authUser) => {
    setUser(authUser);
  };

  const setUserData = (userData) => {
    setUser({ ...userData});
  };

  const setSessionData = (sessionData) => {
    setSession(sessionData);
  };

  return (
    <AuthContext.Provider
      value={{ user, session, setAuth, setUserData, setSessionData }}
    >
      {children}
    </AuthContext.Provider>
  );
};

// Hook to use the Auth context
export const useAuth = () => useContext(AuthContext);
