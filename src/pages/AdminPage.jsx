import { Navigate } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";

import { useAuth } from "../store/authContext";
import { fetchUsers } from "../services/usersApi";

function AdminPage() {
  const {
    userId,
    isAuthenticated,
    isAdmin,
    isLoading: authLoading,
    error: authError,
  } = useAuth();

  const {
    data: users,
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ["users", userId],
    queryFn: fetchUsers,
    enabled: isAuthenticated && isAdmin,
    retry: false,
  });

  if (authLoading || isLoading) {
    return <p className="p-6">Loading...</p>;
  }

  if (authError) {
    return <p className="p-6">Failed to load profile.</p>;
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (!isAdmin) {
    return <Navigate to="/" replace />;
  }

  if (isError) {
    return <p className="p-6">Error: {error.message}</p>;
  }

  return (
    <div className="max-w-2xl mx-auto p-6">
      <h2 className="text-2xl font-bold mb-4">Admin Dashboard</h2>

      <p>Total users: {users.length}</p>

      <ul>
        {users.map((user) => (
          <li key={user.id} className="border-b py-4">
            <h3 className="font-semibold">{user.username}</h3>
            <p>Email: {user.email}</p>
            <p>Role: {user.role === 1 ? "Admin" : "Author"}</p>
            <p>Joined: {new Date(user.created_at).toLocaleDateString()}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default AdminPage;
