import { createContext, useContext } from "react";
import { useQuery } from "@tanstack/react-query";
import { fetchCurrentUser } from "../services/usersApi";

const AuthContext = createContext(null);

export function AuthProvider({ children, token }) {
  const hasToken = !!token && token !== "EXPIRED";

  const {
    data: user,
    isLoading,
    error,
  } = useQuery({
    queryKey: ["currentUser"],
    queryFn: fetchCurrentUser,
    enabled: hasToken,
    staleTime: 5 * 60 * 1000,
    retry: false,
  });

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
