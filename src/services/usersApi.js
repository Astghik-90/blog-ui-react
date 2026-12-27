import { getToken } from "../utils/auth";

export async function fetchCurrentUser({ signal }) {
  const token = getToken();

  const response = await fetch("/users/me", {
    headers: {
      Authorization: `Bearer ${token}`,
    },
    signal,
  });

  if (!response.ok) {
    const error = new Error("Failed to fetch current user");
    error.status = response.status;
    throw error;
  }

  return response.json();
}

// Get all users - Admin only
export async function fetchUsers({ signal }) {
  const token = getToken();

  const response = await fetch("/users", {
    headers: {
      Authorization: `Bearer ${token}`,
    },
    signal,
  });

  if (!response.ok) {
    const error = new Error("Failed to fetch users");
    error.status = response.status;
    throw error;
  }

  return response.json();
}
