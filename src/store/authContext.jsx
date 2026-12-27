import { createContext, useContext } from "react";
import { useCurrentUserQuery } from "../hooks/useUsersQuery";

const AuthContext = createContext(null);

export function AuthProvider({ children, token }) {
  const hasToken = !!token && token !== "EXPIRED";

  const { data: user, isLoading, error } = useCurrentUserQuery(hasToken);

  const currentUser = hasToken ? user : null;

  const value = {
    user: currentUser,
    userId: currentUser?.id,
    isAdmin: currentUser?.role === 1,
    isAuthenticated: !!currentUser,
    isLoading,
    error,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  return useContext(AuthContext);
}
