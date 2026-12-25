"use client";
import { Settings, Star, Tag } from "lucide-react";
import { useParams, useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";
import { ChannelsSelector } from "./ChannelsSelector";

export type Channel = {
  id: string;
  name: string;
  type: "private" | "public";
  memberCount: number;
  mediaCount: number;
  lastActivity: string;
  color: string;
};

export type SidebarFilterType = "all" | "photos";

export interface SidebarProps {
  sidebarOpen: boolean;
  /** Closes the mobile drawer */
  onClose: () => void;
}

const COMING_SOON = [
  { label: "Favorites", icon: Star },
  { label: "Tags", icon: Tag },
  { label: "Settings", icon: Settings },
];

const Sidebar: React.FC<SidebarProps> = ({ sidebarOpen, onClose }) => {
  const router = useRouter();
  const { channelId } = useParams();
  const [selectedChannels, setSelectedChannels] = useState<string[]>(["all"]);

  useEffect(() => {
    if (channelId && typeof channelId === "string") {
      setSelectedChannels([channelId]);
    }
  }, [channelId]);

  const toggleChannel = (channelId: string) => {
    setSelectedChannels([channelId]);

    router.push(`/dashboard/${channelId}`);
    onClose();
  };

  return (
    <>
      {/* Mobile backdrop — tap outside the drawer to close it */}
      <div
        aria-hidden="true"
        onClick={onClose}
        className={`fixed inset-x-0 bottom-0 top-16 z-20 bg-black/60 transition-opacity duration-300 lg:hidden ${
          sidebarOpen ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      />

      <aside
        id="app-sidebar"
        aria-label="Main navigation"
        className={`fixed bottom-0 left-0 top-16 z-30 flex w-[272px] flex-col bg-shell transition-transform duration-300 ease-out lg:static lg:z-auto lg:w-[256px] lg:shrink-0 lg:translate-x-0 lg:shadow-none ${
          sidebarOpen
            ? "translate-x-0 shadow-2xl shadow-black/60"
            : "-translate-x-full"
        }`}
      >
        {/* Channels - scrollable */}
        <ChannelsSelector
          selectedChannels={selectedChannels}
          toggleChannel={toggleChannel}
        />

        {/* Upcoming features */}
        <div className="shrink-0 px-3 pb-4 pt-3">
          <p className="px-3 pb-1.5 text-[11px] font-medium uppercase tracking-[0.08em] text-foreground/35">
            Coming soon
          </p>
          <ul aria-label="Coming soon">
            {COMING_SOON.map(({ label, icon: Icon }) => (
              <li
                key={label}
                className="flex h-9 cursor-default select-none items-center gap-3 rounded-xl px-3 text-sm text-foreground/40"
              >
                <Icon className="h-4 w-4" aria-hidden="true" />
                {label}
              </li>
            ))}
          </ul>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
