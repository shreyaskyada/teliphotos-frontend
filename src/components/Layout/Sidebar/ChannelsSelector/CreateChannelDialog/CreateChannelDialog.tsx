"use client";

import { FormInput } from "@telephotos/form-components";
import { Button } from "@telephotos/ui/Button";
import {
    Dialog,
    DialogContent,
    DialogFooter,
    DialogTitle,
} from "@telephotos/ui/Dialog";
import { Form } from "@telephotos/ui/Form";
import { CreateChannelData, CreateChannelDialogProps } from "./types";
import { useCreateChannelModal } from "./useCreateChannelDialog";

const CreateChannelDialog: React.FC<CreateChannelDialogProps> = ({
  isOpen,
  onClose,
}) => {
  const { form, handleSubmit, handleClose, isCreatingChannel } =
    useCreateChannelModal({ onClose });

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-[440px]">
        <DialogTitle className="text-lg font-semibold tracking-tight text-foreground">
          New channel
        </DialogTitle>
        <p className="mt-1 text-sm text-foreground/50">
          A private Telegram channel that holds your photos.
        </p>

        <Form {...form}>
          <form
            onSubmit={form.handleSubmit(handleSubmit)}
            className="mt-6 space-y-5"
          >
            {/* Channel Name */}
            <FormInput<CreateChannelData>
              name="name"
              label="Name"
              required
              placeholder="e.g. Family trip"
              disabled={isCreatingChannel}
              maxLength={50}
              helperText={`${form.watch("name")?.length || 0}/50 characters`}
            />

            {/* Description */}
            <FormInput<CreateChannelData>
              name="description"
              label="Description (optional)"
              placeholder="What's this channel for?"
              disabled={isCreatingChannel}
              maxLength={200}
              helperText={`${
                form.watch("description")?.length || 0
              }/200 characters`}
            />

            <DialogFooter className="flex justify-end gap-2 pt-2">
              <Button
                type="button"
                variant="ghost"
                onClick={handleClose}
                disabled={isCreatingChannel}
                className="w-auto bg-foreground/[0.06] px-5 text-foreground shadow-none hover:bg-foreground/10"
              >
                Cancel
              </Button>
              <Button
                type="submit"
                loading={isCreatingChannel}
                disabled={!form.watch("name")?.trim()}
                className="w-auto bg-foreground px-6 text-background shadow-none hover:bg-foreground/90"
              >
                Create channel
              </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
};

export default CreateChannelDialog;
