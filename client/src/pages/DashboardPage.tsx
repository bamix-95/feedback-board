import { useEffect, useState } from "react";
import { axiosInstance } from "../lib/axios";
import useAuthStore from "../stores/auth.store";
import useVoteStore from "../stores/vote.store";
import PostStatusBadge from "../components/posts/PostStatusBadge";
import PostTypeBadge from "../components/posts/PostTypeBadge";
import Spinner from "../components/ui/Spinner";
import EmptyState from "../components/ui/EmptyState";
import { getErrorMessage } from "../utils/getErrorMessage";
import { toast } from "sonner";
import { LayoutDashboard, ThumbsUp, FileText } from "lucide-react";
import type { Post } from "../@types";
import usePageTitle from "../hooks/usePageTitle";

const StatCard = ({
  icon: Icon,
  label,
  value,
}: {
  icon: React.ElementType;
  label: string;
  value: number;
}) => (
  <div className="flex items-center gap-4 p-5 bg-surface border border-border rounded-xl">
    <div className="w-10 h-10 flex items-center justify-center rounded-lg bg-surface-raised text-primary shrink-0">
      <Icon size={18} />
    </div>
    <div>
      <p className="text-2xl font-black text-foreground">{value}</p>
      <p className="text-xs text-muted">{label}</p>
    </div>
  </div>
);

const DashboardPage = () => {
  usePageTitle("Dashboard");
  const [posts, setPosts] = useState<Post[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const user = useAuthStore((state) => state.user);
  const votes = useVoteStore((state) => state.votes);

  useEffect(() => {
    const fetchMyPosts = async () => {
      setIsLoading(true);
      try {
        const response = await axiosInstance.get<{ data: Post[] }>(
          "/users/me/posts",
        );
        setPosts(response.data.data);
      } catch (error) {
        toast.error(getErrorMessage(error));
      } finally {
        setIsLoading(false);
      }
    };

    fetchMyPosts();
  }, []);

  const totalVotes = Object.values(votes).reduce(
    (acc, vote) => acc + vote.count,
    0,
  );

  const openPosts = posts.filter((p) => p.status === "open").length;

  return (
    <main className="max-w-4xl mx-auto px-4 py-10 w-full">
      {/* Header */}
      <div className="space-y-1 mb-8">
        <h1 className="text-2xl sm:text-3xl font-black text-foreground">
          Welcome back, {user?.name.split(" ")[0]}
        </h1>
        <p className="text-muted text-sm">
          Here's an overview of your submitted posts.
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10">
        <StatCard icon={FileText} label="Total Posts" value={posts.length} />
        <StatCard icon={LayoutDashboard} label="Open Posts" value={openPosts} />
        <StatCard icon={ThumbsUp} label="Total Votes" value={totalVotes} />
      </div>

      {/* Posts */}
      <div className="space-y-4">
        <h2 className="text-lg font-black text-foreground">Your Posts</h2>

        {isLoading ? (
          <Spinner />
        ) : posts.length === 0 ? (
          <EmptyState
            icon={FileText}
            title="No posts yet"
            description="You haven't submitted any posts yet. Go to a board and share your feedback."
          />
        ) : (
          <div className="flex flex-col gap-3">
            {posts.map((post) => (
              <div
                key={post.id}
                className="flex items-start justify-between gap-4 p-5 bg-surface border border-border rounded-xl"
              >
                <div className="space-y-2 min-w-0">
                  <p className="font-bold text-sm text-foreground truncate">
                    {post.title}
                  </p>
                  <p className="text-xs text-muted line-clamp-1">
                    {post.description}
                  </p>
                  <div className="flex items-center gap-2 flex-wrap">
                    <PostTypeBadge type={post.type} />
                    <PostStatusBadge status={post.status} />
                  </div>
                </div>
                <span className="text-xs text-muted shrink-0">
                  {new Date(post.createdAt).toLocaleDateString("en-US", {
                    month: "short",
                    day: "numeric",
                    year: "numeric",
                  })}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  );
};

export default DashboardPage;
