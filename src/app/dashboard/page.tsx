"use client";

import { useGetPrivateChannels } from "@telephotos/services/channels";
import { FolderPlus } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

const DashboardPage = () => {
  const { data: channelsData, isLoading, error } = useGetPrivateChannels();
  const router = useRouter();

  useEffect(() => {
    if (!isLoading && !error && channelsData?.channels && channelsData.channels.length > 0) {
      router.replace(`/dashboard/${channelsData.channels[0].channelId}`);
    }
  }, [channelsData, isLoading, error, router]);

  if (isLoading) {
    return (
      <div className="flex h-full min-h-[400px] items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <div className="h-7 w-7 animate-spin rounded-full border-2 border-foreground/15 border-t-primary" />
          <span className="text-sm text-foreground/50">Loading channels…</span>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex h-full min-h-[400px] flex-col items-center justify-center p-6 text-center text-destructive">
        <h2 className="text-xl font-semibold mb-2">Error loading channels</h2>
        <p>{error.message || "Something went wrong. Please try again later."}</p>
      </div>
    );
  }

  // If no channels exist, we show a message.
  if (!channelsData?.channels || channelsData.channels.length === 0) {
    return (
      <div className="flex h-full min-h-[400px] flex-col items-center justify-center p-6 pb-16 text-center">
        <div className="relative mb-6">
          <div aria-hidden="true" className="absolute inset-2 rounded-full bg-primary/25 blur-2xl" />
          <div className="relative grid h-20 w-20 place-items-center rounded-3xl bg-gradient-to-b from-foreground/[0.10] to-foreground/[0.03] ring-1 ring-inset ring-foreground/10">
            <FolderPlus className="h-9 w-9 text-primary" strokeWidth={1.5} aria-hidden="true" />
          </div>
        </div>
        <h2 className="text-lg font-semibold tracking-tight">Create your first channel</h2>
        <p className="mt-1.5 max-w-sm text-sm text-foreground/50">
          Channels hold your photos. Use <span className="text-foreground/80">New channel</span> in the sidebar to get started.
        </p>
      </div>
    );
  }

  return null;
};

export default DashboardPage;


