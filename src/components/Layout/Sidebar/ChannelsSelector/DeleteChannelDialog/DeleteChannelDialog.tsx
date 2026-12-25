"use client";

import { Button } from "@telephotos/ui/Button";
import {
    Dialog,
    DialogContent,
    DialogFooter,
    DialogTitle,
} from "@telephotos/ui/Dialog";
import { AlertTriangle } from "lucide-react";
import { DeleteChannelDialogProps } from "./types";
import { useDeleteChannelModal } from "./useDeleteChannelDialog";

const DeleteChannelDialog: React.FC<DeleteChannelDialogProps> = ({
  isOpen,
  onClose,
  channelId,
  channelName,
}) => {
  const { handleDelete, handleClose, isDeletingChannel } =
    useDeleteChannelModal({ onClose, channelId });

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-[420px]">
        <div className="flex flex-col items-center gap-4 py-4">
          <div className="w-12 h-12 rounded-full bg-destructive/10 flex items-center justify-center">
            <AlertTriangle className="w-6 h-6 text-destructive" />
          </div>
          
          <div className="space-y-2 text-center">
            <DialogTitle className="text-lg font-semibold tracking-tight text-foreground break-words">
              Delete &quot;{channelName}&quot;?
            </DialogTitle>
          </div>

          {/* The backend deletes the channel on Telegram itself, not just in this app */}
          <p className="w-full rounded-xl border border-destructive/25 bg-destructive/10 px-4 py-3 text-sm text-center text-foreground/90 leading-relaxed">
            All its photos will be permanently deleted{" "}
            <span className="font-semibold text-destructive">from Telegram too</span>.
            <br />
            This can&apos;t be undone.
          </p>
        </div>

        <DialogFooter className="grid grid-cols-2 gap-3 sm:gap-3">
          <Button
            type="button"
            variant="ghost"
            size="lg"
            onClick={handleClose}
            disabled={isDeletingChannel}
            className="w-full bg-foreground/[0.06] text-foreground shadow-none hover:bg-foreground/10"
          >
            Cancel
          </Button>
          <Button
            type="button"
            variant="delete"
            size="lg"
            onClick={handleDelete}
            loading={isDeletingChannel}
            className="w-full"
          >
            Delete channel
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default DeleteChannelDialog;
