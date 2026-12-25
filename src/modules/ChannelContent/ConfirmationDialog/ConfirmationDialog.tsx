import { Button } from "@telephotos/ui";
import { Dialog, DialogContent, DialogTitle } from "@telephotos/ui/Dialog";
import { AlertTriangle } from "lucide-react";
import React from "react";

interface ConfirmationDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title?: string;
  message?: string;
  confirmLabel?: string;
  isLoading?: boolean;
}

const ConfirmationDialog: React.FC<ConfirmationDialogProps> = ({
  isOpen,
  onClose,
  onConfirm,
  isLoading,
  confirmLabel = "Delete All",
  title = "Delete all media?",
  message = "This action will permanently delete all media files. This cannot be undone.",
}) => {
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent
        aria-label="Confirmation Dialog"
        className="sm:max-w-[400px] bg-popover border-foreground/10 p-6 rounded-3xl"
      >
        <div className="flex flex-col items-center gap-4 py-2">
          <div className="w-12 h-12 rounded-full bg-destructive/10 flex items-center justify-center">
            <AlertTriangle className="w-6 h-6 text-destructive" />
          </div>
          
          <div className="space-y-2 text-center">
            <DialogTitle className="text-xl font-semibold text-foreground text-center">
              {title}
            </DialogTitle>
            <p className="text-sm text-foreground/60 text-center">
              {message}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 mt-4">
          <Button
            onClick={onClose}
            variant="ghost"
            className="w-full bg-foreground/[0.06] text-foreground shadow-none hover:bg-foreground/10"
          >
            Cancel
          </Button>
          <Button
            onClick={onConfirm}
            variant="delete"
            className="w-full bg-destructive text-destructive-foreground hover:bg-destructive/90 rounded-full"
            loading={isLoading}
          >
            {isLoading ? "Deleting..." : confirmLabel}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default ConfirmationDialog;
