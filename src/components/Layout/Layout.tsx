"use client";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import React, { useCallback, useEffect, useState } from "react";
import AdBanner160x600 from "../AdBanner160x600";
import { ConsentBanner, useAdsAllowed } from "../Consent";
import { GlobalDropzone } from "./GlobalDropzone";
import { Header } from "./Header";
import { Sidebar } from "./Sidebar";
import { LayoutProps } from "./types";

const Layout: React.FC<LayoutProps> = ({ children }) => {
  // One client per mount — a module-level client would be shared across
  // server requests (and users) during SSR
  const [queryClient] = useState(() => new QueryClient());
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  // Ad scripts only load once the visitor allows ad cookies
  const adsAllowed = useAdsAllowed();

  const handleToggleSidebar = () => {
    setIsSidebarOpen((prev) => !prev);
  };

  const closeSidebar = useCallback(() => setIsSidebarOpen(false), []);

  // Escape closes the mobile drawer
  useEffect(() => {
    if (!isSidebarOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeSidebar();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isSidebarOpen, closeSidebar]);

  return (
    <QueryClientProvider client={queryClient}>
      <GlobalDropzone>
        {/* dvh = the visible height; 100vh on mobile Safari includes the hidden toolbar area, which let the page scroll and slide the sub-header under the header */}
        <div className="h-dvh flex flex-col overflow-hidden bg-shell">
          <Header
            onToggleMenu={handleToggleSidebar}
            isSidebarOpen={isSidebarOpen}
          />
          <div className="flex flex-1 min-h-0 overflow-hidden">
            {/* Left: Channel Sidebar */}
            <Sidebar sidebarOpen={isSidebarOpen} onClose={closeSidebar} />

            {/* Centre: Main content, framed as a raised panel on large screens */}
            <main className="flex-1 min-w-0 min-h-0 lg:pr-3 lg:pb-3">
              <div className="h-full overflow-auto bg-panel lg:rounded-2xl lg:border lg:border-foreground/[0.06]">
                {children}
              </div>
            </main>

            {/* Right: Ad sidebar — hidden on mobile, visible on large screens */}
            {adsAllowed && (
              <aside
                aria-label="Advertisement sidebar"
                className="hidden xl:flex flex-col items-center pt-2 pb-3 pr-3 gap-3 shrink-0"
                style={{ width: 184 }}
              >
                <span className="select-none text-[9px] uppercase tracking-[0.1em] text-foreground/25">
                  Advertisement
                </span>
                <div className="sticky top-6 w-full px-2">
                  <AdBanner160x600 />
                </div>
              </aside>
            )}
          </div>
        </div>
        <ConsentBanner />
      </GlobalDropzone>
    </QueryClientProvider>
  );
};

export default Layout;
