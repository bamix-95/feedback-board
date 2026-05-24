import { Trash2 } from "lucide-react";

interface ConfirmDialogProps {
  isOpen: boolean;
  title: string;
  description: string;
  isLoading?: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}

const ConfirmDialog = ({
  isOpen,
  title,
  description,
  isLoading,
  onConfirm,
  onCancel,
}: ConfirmDialogProps) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
      <div
        className="absolute inset-0 bg-foreground/20 backdrop-blur-sm"
        onClick={onCancel}
      />
      <div className="relative w-full max-w-sm bg-surface border border-border rounded-xl shadow-lg p-6 z-10 space-y-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-error/10 flex items-center justify-center text-error shrink-0">
            <Trash2 size={18} />
          </div>
          <div>
            <h2 className="font-black text-foreground">{title}</h2>
            <p className="text-sm text-muted">{description}</p>
          </div>
        </div>

        <div className="flex items-center gap-3 pt-2">
          <button
            onClick={onCancel}
            className="flex-1 px-4 py-2.5 text-sm font-semibold text-muted border border-border rounded-lg hover:text-foreground hover:border-foreground transition-colors outline-none"
          >
            Cancel
          </button>
          <button
            onClick={onConfirm}
            disabled={isLoading}
            className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold bg-error text-error-foreground rounded-lg hover:opacity-90 transition-opacity disabled:opacity-60 disabled:cursor-not-allowed outline-none"
          >
            {isLoading ? (
              <span className="w-4 h-4 border-2 border-error-foreground border-t-transparent rounded-full animate-spin" />
            ) : null}
            Delete
          </button>
        </div>
      </div>
    </div>
  );
};

export default ConfirmDialog;
