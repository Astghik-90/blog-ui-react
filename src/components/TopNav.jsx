import { Form, NavLink } from "react-router-dom";
import logoImg from "../assets/logo192.png";
import { useAuth } from "../store/authContext";

function TopNav() {
  const { isAuthenticated, isAdmin, isLoading } = useAuth();

  return (
    <header className="flex items-center px-6 h-14 border-b">
      <nav>
        <ul className="flex items-center gap-4">
          <li>
            <NavLink
              to="/"
              className={({ isActive }) =>
                isActive ? "text-blue-600" : "text-gray-600"
              }
              end
            >
              <img src={logoImg} alt="Logo" className="h-6" />
            </NavLink>
          </li>

          {/* Authenticated user navigation */}
          {isAuthenticated && (
            <>
              <li>
                <NavLink
                  to="/profile"
                  className={({ isActive }) =>
                    isActive ? "text-blue-600" : "text-gray-600"
                  }
                >
                  Profile
                </NavLink>
              </li>

              <li>
                <NavLink
                  to="/posts"
                  className={({ isActive }) =>
                    isActive ? "text-blue-600" : "text-gray-600"
                  }
                >
                  Posts
                </NavLink>
              </li>

              {/* Admin-only navigation */}
              {isAdmin && (
                <li>
                  <NavLink
                    to="/admin"
                    className={({ isActive }) =>
                      isActive ? "text-blue-600" : "text-gray-600"
                    }
                  >
                    Admin Dashboard
                  </NavLink>
                </li>
              )}
            </>
          )}

          {/* Guest navigation */}
          {!isAuthenticated && !isLoading && (
            <>
              <li>
                <NavLink
                  to="/login"
                  className={({ isActive }) =>
                    isActive ? "text-blue-600" : "text-gray-600"
                  }
                >
                  Login
                </NavLink>
              </li>

              <li>
                <NavLink
                  to="/register"
                  className={({ isActive }) =>
                    isActive ? "text-blue-600" : "text-gray-600"
                  }
                >
                  Register
                </NavLink>
              </li>
            </>
          )}

          {/* Loading user profile */}
          {isLoading && <li className="text-gray-500">Loading...</li>}

          {/* Current user and logout */}
          {isAuthenticated && (
            <>
              <li>
                <Form action="/logout" method="POST">
                  <button className="bg-transparent hover:bg-blue-500 text-blue-700 font-semibold hover:text-white py-2 px-4 border border-blue-500 hover:border-transparent rounded">
                    Logout
                  </button>
                </Form>
              </li>
            </>
          )}
        </ul>
      </nav>
    </header>
  );
}

export default TopNav;
