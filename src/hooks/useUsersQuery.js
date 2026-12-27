import { useQuery } from "@tanstack/react-query";
import { fetchCurrentUser, fetchUsers } from "../services/usersApi";

export function useCurrentUserQuery(hasToken) {
  return useQuery({
    queryKey: ["currentUser"],
    queryFn: fetchCurrentUser,
    enabled: hasToken,
    staleTime: 5 * 60 * 1000,
    retry: false,
  });
}

export function useUsersQuery(userId, isAdmin) {
  return useQuery({
    queryKey: ["users", userId],
    queryFn: fetchUsers,
    enabled: !!userId && isAdmin,
    retry: false,
  });
}
