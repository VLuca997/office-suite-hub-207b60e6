import React from "react";
import { Outlet } from "react-router-dom";
import { cn } from "@/lib/utils";
import { useNav } from "@/context/NavContext";
import { AppSidebar, MobileNavTrigger } from "./AppSidebar";

export default function AppLayout() {
  const { position } = useNav();
  const isVertical = position === "left" || position === "right";

  return (
    <div
      className={cn(
        "min-h-screen flex w-full",
        isVertical
          ? position === "right" ? "flex-row-reverse" : "flex-row"
          : "flex-col"
      )}
    >
      <AppSidebar />

      <main
        className={cn(
          "flex-1 flex flex-col min-h-0",
          position === "bottom" && "pb-20"
        )}
      >
        {/* Mobile header */}
        <header className="lg:hidden h-14 flex items-center px-4 border-b border-border bg-sidebar/80 backdrop-blur-md sticky top-0 z-30">
          <MobileNavTrigger />
          <span className="ml-3 font-bold text-lg text-foreground">Menu</span>
        </header>

        <div className="flex-1 p-6">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
