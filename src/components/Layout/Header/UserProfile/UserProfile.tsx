"use client";

import { useQueryClient } from "@tanstack/react-query";
import { logout } from "@telephotos/app/login/actions";
import {
  Avatar,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@telephotos/ui";
import { Skeleton } from "@telephotos/ui/Skeleton";
import { CONFIG } from "@telephotos/utils/config";
import { Cookie, LogOut } from "lucide-react";
import { resetAdConsent } from "../../../Consent";
import { useRouter } from "next/navigation";
import useUserProfile from "./useUserProfile";

const UserProfile: React.FC = () => {
  const router = useRouter();
  const queryClient = useQueryClient();
  const { data, isLoading } = useUserProfile();

  const handleLogout = async () => {
    await logout();
    // Drop cached profile/channels/media so the next user never sees them
    queryClient.clear();
    router.push("/login");
  };

  if (isLoading) {
    return <Skeleton className="size-9 rounded-full" />;
  }

  // lastName (and username) are optional on Telegram accounts
  const fullName = [data?.firstName, data?.lastName].filter(Boolean).join(" ");

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button
          type="button"
          aria-label="Open account menu"
          className="rounded-full p-0.5 ring-2 ring-transparent transition-shadow hover:ring-foreground/10 focus-visible:outline-none focus-visible:ring-primary/60 data-[state=open]:ring-foreground/15"
        >
          <Avatar name={fullName} size="sm" className="h-9 w-9 hover:scale-100 active:scale-100" />
        </button>
      </DropdownMenuTrigger>

      <DropdownMenuContent
        align="end"
        sideOffset={8}
        className="w-64 max-h-none rounded-2xl border-foreground/10 bg-popover p-1.5 shadow-2xl shadow-black/50"
      >
        <div className="flex items-center gap-3 px-2.5 py-2.5">
          <Avatar name={fullName} size="md" className="hover:scale-100 active:scale-100" />
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold text-foreground">{fullName}</p>
            {data?.username && (
              <p className="truncate text-xs text-foreground/50">@{data.username}</p>
            )}
          </div>
        </div>
        <DropdownMenuSeparator className="mx-0 bg-foreground/[0.08]" />
        {CONFIG.ADS_ENABLED && (
          <DropdownMenuItem
            onClick={resetAdConsent}
            className="gap-2.5 rounded-xl px-2.5 py-2 text-foreground/80 hover:bg-foreground/[0.06] focus:bg-foreground/[0.06]"
          >
            <Cookie className="h-4 w-4" aria-hidden="true" /> Cookie settings
          </DropdownMenuItem>
        )}
        <DropdownMenuItem
          onClick={handleLogout}
          className="gap-2.5 rounded-xl px-2.5 py-2 text-red-400 hover:bg-red-500/10 focus:bg-red-500/10"
        >
          <LogOut className="h-4 w-4" aria-hidden="true" /> Log out
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default UserProfile;
