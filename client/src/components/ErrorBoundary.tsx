import { Component, type ReactNode } from "react";
import { LayoutDashboard } from "lucide-react";

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  message: string;
}

class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false, message: "" };
  }

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, message: error.message };
  }

  render() {
    if (this.state.hasError) {
      return (
        <main className="min-h-screen flex flex-col items-center justify-center px-4 text-center gap-6 bg-background">
          <div className="w-16 h-16 flex items-center justify-center rounded-2xl bg-surface-raised text-error">
            <LayoutDashboard size={28} />
          </div>
          <div className="space-y-2">
            <h1 className="text-2xl font-black text-foreground">
              Something went wrong
            </h1>
            <p className="text-sm text-muted max-w-xs">
              An unexpected error occurred. Please refresh the page.
            </p>
            {this.state.message && (
              <p className="text-xs text-muted font-mono bg-surface-raised px-3 py-2 rounded-lg mt-2 max-w-sm">
                {this.state.message}
              </p>
            )}
          </div>
          <button
            onClick={() => window.location.reload()}
            className="text-sm font-semibold text-primary hover:text-primary-hover transition-colors"
          >
            Refresh page
          </button>
        </main>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
