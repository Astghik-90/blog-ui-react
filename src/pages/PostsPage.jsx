import { usePostsQuery } from "../hooks/usePostsQuery";
import PostsList from "../components/PostsList";

export default function PostsPage() {
  const { data: posts, isLoading, isError, error } = usePostsQuery();

  if (isLoading) {
    return <div className="max-w-md mx-auto p-6">Loading...</div>;
  }

  if (isError) {
    return <div className="max-w-md mx-auto p-6">Error: {error.message}</div>;
  }

  return (
    <div className="max-w-md mx-auto p-6">
      <h2 className="text-2xl font-bold mb-4">Posts feed</h2>
      <p>Here you can see all posts.</p>
      <PostsList posts={posts} />
    </div>
  );
}
