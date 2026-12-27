import { useQuery } from "@tanstack/react-query";
import { fetchPosts, fetchPost } from "../services/postsApi";

export function usePostsQuery(filters = {}) {
  return useQuery({
    queryKey: ["posts", filters],
    queryFn: () => fetchPosts(filters),
  });
}

export function usePostQuery(postId) {
  return useQuery({
    queryKey: ["post", postId],
    queryFn: () => fetchPost(postId),
    enabled: !!postId,
  });
}
