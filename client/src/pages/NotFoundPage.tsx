import { Link } from "react-router-dom";
import { LayoutDashboard, ArrowLeft } from "lucide-react";
import usePageTitle from "../hooks/usePageTitle";

const NotFoundPage = () => {
  usePageTitle("404 Not Found");
  return (
    <main className="min-h-[80vh] flex flex-col items-center justify-center px-4 text-center gap-6">
      <div className="w-16 h-16 flex items-center justify-center rounded-2xl bg-surface-raised text-primary">
        <LayoutDashboard size={28} />
      </div>
      <div className="space-y-2">
        <h1 className="text-6xl font-black text-foreground">404</h1>
        <p className="text-xl font-bold text-foreground">Page not found</p>
        <p className="text-sm text-muted max-w-xs">
          The page you're looking for doesn't exist or has been moved.
        </p>
      </div>
      <Link
        to="/"
        className="flex items-center gap-2 text-sm font-medium text-primary hover:text-primary-hover transition-colors"
      >
        <ArrowLeft size={16} />
        Back to home
      </Link>
    </main>
  );
};

export default NotFoundPage;
