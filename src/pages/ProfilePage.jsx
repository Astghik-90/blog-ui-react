import { Navigate } from "react-router-dom";
import { useAuth } from "../store/authContext";

function ProfilePage() {
  const { user, isAuthenticated, isAdmin, isLoading, error } = useAuth();

  if (isLoading) {
    return <p className="p-6">Loading...</p>;
  }

  if (error) {
    return <p className="p-6 text-red-600">Failed to load profile.</p>;
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" />;
  }

  return (
    <div className="max-w-2xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6">My Profile</h1>

      <div className="bg-white border rounded-lg shadow-sm p-6">
        {/* Profile header */}
        <div className="flex items-center gap-4 mb-6">
          <div className="w-16 h-16 rounded-full bg-blue-600 text-white flex items-center justify-center text-2xl font-bold">
            {user.username.charAt(0).toUpperCase()}
          </div>

          <div>
            <h2 className="text-xl font-semibold">{user.username}</h2>

            <p className="text-gray-500">{user.email}</p>
          </div>
        </div>

        {/* Profile details */}
        <div className="space-y-4">
          <div>
            <p className="text-sm text-gray-500">Username</p>
            <p className="font-medium">{user.username}</p>
          </div>

          <div>
            <p className="text-sm text-gray-500">Email</p>
            <p className="font-medium">{user.email}</p>
          </div>

          <div>
            <p className="text-sm text-gray-500 mb-1">Role</p>

            <span
              className={`px-3 py-1 rounded-full text-sm font-medium ${
                isAdmin
                  ? "bg-purple-100 text-purple-700"
                  : "bg-blue-100 text-blue-700"
              }`}
            >
              {isAdmin ? "Admin" : "Author"}
            </span>
          </div>

          <div>
            <p className="text-sm text-gray-500">Member Since</p>
            <p className="font-medium">
              {new Date(user.created_at).toLocaleDateString()}
            </p>
          </div>

          <div>
            <p className="text-sm text-gray-500">Last Updated</p>
            <p className="font-medium">
              {user.updated_at
                ? new Date(user.updated_at).toLocaleDateString()
                : "Never"}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProfilePage;
