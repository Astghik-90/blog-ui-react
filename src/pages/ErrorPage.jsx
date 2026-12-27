import { Link, useRouteError, isRouteErrorResponse } from "react-router-dom";

export default function ErrorPage() {
  const error = useRouteError();

  console.error("Route error:", error);

  let title = "Something went wrong!";
  let message = "An unexpected error occurred.";

  if (isRouteErrorResponse(error)) {
    if (error.status === 404) {
      title = "404 - Page Not Found";
      message = "The page you are looking for does not exist.";
    }

    if (error.status === 403) {
      title = "403 - Access Denied";
      message = "You do not have permission to access this page.";
    }

    if (error.status === 401) {
      title = "401 - Unauthorized";
      message = "Please log in to continue.";
    }
  }

  return (
    <div className="max-w-md mx-auto p-6 text-center">
      <h1 className="text-2xl font-bold mb-4">{title}</h1>

      <p className="text-gray-600 mb-6">{message}</p>

      <Link
        to="/"
        className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
      >
        Back to Home
      </Link>
    </div>
  );
}
