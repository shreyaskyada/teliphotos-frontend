"use client";

import { Skeleton } from "@telephotos/ui";
import { Plus, Trash2 } from "lucide-react";
import { useState } from "react";
import { CreateChannelDialog } from "./CreateChannelDialog";
import { DeleteChannelDialog } from "./DeleteChannelDialog";
import { useChannelSelector } from "./useChannelSelector";

interface ChannelsSelectorProps {
  selectedChannels: string[];
  toggleChannel: (channelId: string) => void;
}

// Hues for the channel glyphs (Telegram-like avatar colours); a channel always gets the same one
const GLYPH_HUES = [214, 262, 330, 22, 145, 190, 0, 290];

const glyphHue = (title: string) => {
  let hash = 0;
  for (let i = 0; i < title.length; i++) {
    hash = (hash * 31 + title.charCodeAt(i)) | 0;
  }
  return GLYPH_HUES[Math.abs(hash) % GLYPH_HUES.length];
};

// "Channel 1" → "C1", "Trips" → "T". Array.from keeps emoji intact
const glyphText = (title: string) =>
  title
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => Array.from(word)[0] ?? "")
    .join("")
    .toUpperCase() || "#";

const ChannelGlyph: React.FC<{ title: string; active: boolean }> = ({
  title,
  active,
}) => {
  const hue = glyphHue(title);
  return (
    <span
      aria-hidden="true"
      className={`grid h-7 w-7 shrink-0 place-items-center rounded-[8px] text-[11px] font-semibold tracking-tight text-white shadow-sm shadow-black/30 transition-opacity ${
        active ? "opacity-100" : "opacity-80 group-hover:opacity-100"
      }`}
      style={{
        backgroundImage: `linear-gradient(145deg, hsl(${hue} 75% 64%), hsl(${hue} 65% 46%))`,
      }}
    >
      {glyphText(title)}
    </span>
  );
};

const ChannelsSelector: React.FC<ChannelsSelectorProps> = ({
  toggleChannel,
  selectedChannels,
}) => {
  const {
    channels,
    isLoading,
    error,
    isCreateModalOpen,
    openCreateModal,
    closeCreateModal,
  } = useChannelSelector({
    selectedChannels,
    toggleChannel,
  });

  const [deleteChannelData, setDeleteChannelData] = useState<{
    isOpen: boolean;
    channelId: string;
    channelName: string;
  }>({
    isOpen: false,
    channelId: "",
    channelName: "",
  });

  const openDeleteModal = (channelId: string, channelName: string) => {
    setDeleteChannelData({
      isOpen: true,
      channelId,
      channelName,
    });
  };

  const closeDeleteModal = () => {
    setDeleteChannelData({
      isOpen: false,
      channelId: "",
      channelName: "",
    });
  };

  return (
    <nav
      aria-label="Channels"
      className="scrollbar-thin flex-1 min-h-0 overflow-y-auto px-3 pt-2"
    >
      <h2 className="px-3 pb-1.5 pt-2 text-[11px] font-medium uppercase tracking-[0.08em] text-foreground/35">
        Channels
      </h2>

      {/* Error State */}
      {error && <div className="px-3 py-2 text-sm text-destructive">{error}</div>}

      {/* Loading State (Skeletons) */}
      {isLoading &&
        Array.from({ length: 4 }).map((_, idx) => (
          <div key={idx} className="flex h-10 items-center gap-3 px-2">
            <Skeleton className="h-7 w-7 rounded-[8px]" style={{ animationDelay: `${idx * 0.1}s` }} />
            <Skeleton className={`h-3.5 rounded-full ${idx % 2 === 0 ? "w-28" : "w-20"}`} style={{ animationDelay: `${idx * 0.1}s` }} />
          </div>
        ))}

      {/* Channel list */}
      {!isLoading && !error && (
        <ul className="space-y-0.5">
          {channels.map((channel) => {
            const isActive = selectedChannels.includes(channel.channelId);
            return (
              <li key={channel._id} className="group relative">
                <button
                  type="button"
                  aria-current={isActive ? "page" : undefined}
                  aria-label={`Open channel ${channel.title}`}
                  onClick={() => toggleChannel(channel.channelId)}
                  className={`flex h-10 w-full items-center gap-3 rounded-xl pl-1.5 pr-10 text-left text-sm transition-colors ${
                    isActive
                      ? "bg-foreground/[0.08] font-medium text-foreground"
                      : "text-foreground/65 hover:bg-foreground/[0.04] hover:text-foreground"
                  }`}
                >
                  <ChannelGlyph title={channel.title} active={isActive} />
                  <span className="truncate">{channel.title}</span>
                </button>

                {/* Delete — always shown on touch screens, on hover/focus elsewhere */}
                <button
                  type="button"
                  aria-label={`Delete channel ${channel.title}`}
                  onClick={(e) => {
                    e.stopPropagation();
                    openDeleteModal(channel.channelId, channel.title);
                  }}
                  className="absolute right-1.5 top-1/2 grid h-7 w-7 -translate-y-1/2 place-items-center rounded-[8px] text-foreground/35 transition hover:bg-red-500/10 hover:text-red-400 focus-visible:opacity-100 [@media(hover:hover)]:opacity-0 [@media(hover:hover)]:group-hover:opacity-100"
                >
                  <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </li>
            );
          })}
        </ul>
      )}

      <button
        type="button"
        aria-label="Create new channel"
        onClick={openCreateModal}
        className="mt-0.5 flex h-10 w-full items-center gap-3 rounded-xl pl-1.5 text-sm text-foreground/50 transition-colors hover:bg-foreground/[0.04] hover:text-foreground"
      >
        <span className="grid h-7 w-7 place-items-center rounded-[8px] border border-dashed border-foreground/20">
          <Plus className="h-4 w-4" aria-hidden="true" />
        </span>
        New channel
      </button>

      {/* Create Channel Dialog */}
      <CreateChannelDialog
        isOpen={isCreateModalOpen}
        onClose={closeCreateModal}
      />

      {/* Delete Channel Dialog */}
      <DeleteChannelDialog
        isOpen={deleteChannelData.isOpen}
        onClose={closeDeleteModal}
        channelId={deleteChannelData.channelId}
        channelName={deleteChannelData.channelName}
      />
    </nav>
  );
};

export default ChannelsSelector;
