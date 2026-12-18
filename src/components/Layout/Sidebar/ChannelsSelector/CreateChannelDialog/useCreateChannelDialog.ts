import { useCreateChannel } from "@telephotos/services";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { CreateChannelData, UseCreateChannelModal } from "./types";

export const useCreateChannelModal = ({ onClose }: UseCreateChannelModal) => {
  const form = useForm<CreateChannelData>({
    defaultValues: {
      name: "",
      description: "",
    },
  });

  const router = useRouter();
  const { mutateAsync: createChannel, isPending: isCreatingChannel } =
    useCreateChannel();

  const handleSubmit = async (data: CreateChannelData) => {
    try {
      const response = await createChannel({
        name: data.name.trim(),
        description: data.description?.trim() || "",
      });

      form.reset();
      onClose();

      // Open the new channel; the sidebar selection follows the URL
      const newChannelId = response?.channel?.channelId;
      if (newChannelId) {
        router.push(`/dashboard/${newChannelId}`);
      }
    } catch (error) {
      console.error("Failed to create channel:", error);
    }
  };

  const handleClose = () => {
    onClose();
    if (!isCreatingChannel) {
      form.reset();
    }
  };

  const resetForm = () => {
    form.reset();
  };

  return {
    form,
    handleSubmit,
    handleClose,
    resetForm,
    isCreatingChannel,
  };
};
