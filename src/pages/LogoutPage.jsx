import { redirect } from "react-router-dom";
import { clearToken } from "../utils/auth";
import { queryClient } from "../queryClient";

export async function action() {
  clearToken();

  queryClient.removeQueries({
    queryKey: ["currentUser"],
  });

  return redirect("/");
}