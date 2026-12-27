import { useAuth } from "../store/authContext";

function HomePage() {
  const { user, isAuthenticated, isLoading } = useAuth();

  return (
    <div className="max-w-md mx-auto p-6">
      <h1 className="text-2xl font-bold">
        Welcome to Tech Blog
        {!isLoading && isAuthenticated && (
          <span className="text-600">, {user.username}</span>
        )}
        !
      </h1>
    </div>
  );
}

export default HomePage;
