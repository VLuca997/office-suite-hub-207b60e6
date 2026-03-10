import React, { createContext, useContext, useState, useEffect, useCallback } from "react";
import type { NavPosition } from "@/config/navigation";

interface NavContextType {
  position: NavPosition;
  setPosition: (p: NavPosition) => void;
  isCollapsed: boolean;
  toggleCollapse: () => void;
  isMobileOpen: boolean;
  setMobileOpen: (v: boolean) => void;
}

const NavContext = createContext<NavContextType | null>(null);

export function useNav() {
  const ctx = useContext(NavContext);
  if (!ctx) throw new Error("useNav must be inside NavProvider");
  return ctx;
}

export function NavProvider({ children }: { children: React.ReactNode }) {
  const [position, setPositionState] = useState<NavPosition>(() => {
    try {
      return (localStorage.getItem("nav-position") as NavPosition) || "left";
    } catch {
      return "left";
    }
  });
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isMobileOpen, setMobileOpen] = useState(false);

  const setPosition = useCallback((p: NavPosition) => {
    setPositionState(p);
    localStorage.setItem("nav-position", p);
    setIsCollapsed(false);
    setMobileOpen(false);
  }, []);

  const toggleCollapse = useCallback(() => setIsCollapsed((c) => !c), []);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) setMobileOpen(false);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <NavContext.Provider
      value={{ position, setPosition, isCollapsed, toggleCollapse, isMobileOpen, setMobileOpen }}
    >
      {children}
    </NavContext.Provider>
  );
}
