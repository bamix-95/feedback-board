import { ChevronUp } from "lucide-react";
import { useToggleVote } from "../../hooks/useVote";
import useVoteStore from "../../stores/vote.store";
import useAuthStore from "../../stores/auth.store";
import { toast } from "sonner";

interface VoteButtonProps {
  postId: string;
}

const VoteButton = ({ postId }: VoteButtonProps) => {
  const { toggle, isLoading } = useToggleVote();
  const vote = useVoteStore((state) => state.votes[postId]);
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);

  const count = vote?.count ?? 0;
  const hasVoted = vote?.hasVoted ?? false;

  const handleVote = () => {
    if (!isAuthenticated) {
      toast.error("Please login to vote.");
      return;
    }
    toggle(postId);
  };

  return (
    <button
      onClick={handleVote}
      disabled={isLoading}
      className={`flex flex-col items-center gap-0.5 transition-colors outline-none group disabled:opacity-50
        ${hasVoted ? "text-primary" : "text-muted hover:text-primary"}`}
    >
      <ChevronUp
        size={20}
        className={`transition-transform ${hasVoted ? "-translate-y-0.5" : "group-hover:-translate-y-0.5"}`}
      />
      <span className="text-xs font-bold">{count}</span>
    </button>
  );
};

export default VoteButton;
