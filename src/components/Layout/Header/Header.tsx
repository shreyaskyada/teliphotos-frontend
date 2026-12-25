"use client";

import { Menu, Search, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { AvatarProfile } from "./UserProfile";

type HeaderProps = {
  onToggleMenu: () => void;
  isSidebarOpen: boolean;
};

const Header: React.FC<HeaderProps> = ({ onToggleMenu, isSidebarOpen }) => {
  return (
    <header className="relative z-40 flex h-16 shrink-0 items-center bg-shell px-2 sm:px-3">
      {/* Left: menu + logo. On lg it is as wide as the sidebar, so the search lines up with the content panel */}
      <div className="flex shrink-0 items-center gap-1 lg:w-[244px]">
        <button
          type="button"
          aria-label={isSidebarOpen ? "Close sidebar" : "Open sidebar"}
          aria-expanded={isSidebarOpen}
          aria-controls="app-sidebar"
          className="grid h-10 w-10 place-items-center rounded-full text-foreground/70 transition-colors hover:bg-foreground/[0.06] hover:text-foreground lg:hidden"
          onClick={() => onToggleMenu()}
        >
          {isSidebarOpen ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" aria-hidden="true" />
          )}
        </button>

        <Link
          href="/"
          className="flex items-center gap-2.5 rounded-xl px-1.5 py-1 transition-opacity hover:opacity-80 lg:px-2"
          aria-label="Telephotos — Go to home"
        >
          <Image src="/logo.png" alt="" width={32} height={32} className="h-8 w-8 rounded-lg object-cover" />
          <span className="text-[17px] font-semibold tracking-tight">Telephotos</span>
        </Link>
      </div>

      {/* Search */}
      <div className="hidden min-w-0 flex-1 md:block md:pl-4 lg:pl-0">
        <div className="relative max-w-2xl">
          <label htmlFor="dashboard-search" className="sr-only">Search photos</label>
          <Search className="pointer-events-none absolute left-4 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-foreground/45" aria-hidden="true" />
          <input
            id="dashboard-search"
            type="search"
            placeholder="Search your photos"
            className="h-11 w-full rounded-full border border-transparent bg-foreground/[0.06] pl-11 pr-4 text-sm text-foreground outline-none transition-colors placeholder:text-foreground/45 hover:bg-foreground/[0.08] focus:border-foreground/10 focus:bg-panel"
          />
        </div>
      </div>

      {/* Right: profile */}
      <div className="ml-auto flex items-center pl-3 pr-1">
        <AvatarProfile />
      </div>
    </header>
  );
};

export default Header;
