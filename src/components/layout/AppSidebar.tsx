import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronDown, ChevronRight, ChevronLeft, PanelLeftClose, PanelLeftOpen,
  GripVertical, Menu, X,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { NAV_ITEMS, type NavItem, type NavPosition } from "@/config/navigation";
import { useNav } from "@/context/NavContext";
import { NavIcon } from "./NavIcon";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";

/* ─── Position Dropdown ─── */
function PositionDropdown() {
  const { position, setPosition } = useNav();
  const [open, setOpen] = useState(false);
  const positions: { value: NavPosition; label: string }[] = [
    { value: "left", label: "Sinistra" },
    { value: "right", label: "Destra" },
    { value: "top", label: "Alto" },
    { value: "bottom", label: "Basso" },
  ];

  return (
    <div className="relative">
      <button
        onClick={() => setOpen(!open)}
        className="p-1.5 rounded-md hover:bg-accent text-muted-foreground hover:text-foreground transition-colors"
      >
        <GripVertical className="w-4 h-4" />
      </button>
      <AnimatePresence>
        {open && (
          <>
            <div className="fixed inset-0 z-40" onClick={() => setOpen(false)} />
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.15 }}
              className={cn(
                "absolute z-50 bg-popover border rounded-lg shadow-lg p-1 min-w-[140px]",
                position === "bottom" ? "bottom-full mb-2 left-0" :
                position === "top" ? "top-full mt-2 left-0" :
                position === "right" ? "right-full mr-2 top-0" :
                "left-full ml-2 top-0"
              )}
            >
              {positions.map((p) => (
                <button
                  key={p.value}
                  onClick={() => { setPosition(p.value); setOpen(false); }}
                  className={cn(
                    "w-full text-left px-3 py-1.5 text-sm rounded-md transition-colors",
                    position === p.value
                      ? "bg-primary text-primary-foreground"
                      : "hover:bg-accent text-foreground"
                  )}
                >
                  {p.label}
                </button>
              ))}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ─── VERTICAL SIDEBAR (left / right) ─── */
function VerticalSidebar() {
  const { position, isCollapsed, toggleCollapse } = useNav();
  const location = useLocation();
  const navigate = useNavigate();
  const [expandedIds, setExpandedIds] = useState<Set<string>>(new Set());

  const toggleExpand = (id: string) =>
    setExpandedIds((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });

  const isActive = (path: string) => location.pathname === path;

  const renderItem = (item: NavItem, depth = 0) => {
    const hasChildren = item.children && item.children.length > 0;
    const expanded = expandedIds.has(item.id);
    const active = isActive(item.path);

    return (
      <div key={item.id}>
        <TooltipProvider delayDuration={0}>
          <Tooltip>
            <TooltipTrigger asChild>
              <button
                onClick={() => {
                  if (hasChildren) toggleExpand(item.id);
                  else navigate(item.path);
                }}
                className={cn(
                  "w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-all duration-200",
                  active
                    ? "bg-primary/10 text-primary font-medium"
                    : "text-muted-foreground hover:bg-accent hover:text-foreground",
                  depth > 0 && "pl-9"
                )}
              >
                <NavIcon name={item.icon} className="w-5 h-5 shrink-0" />
                {!isCollapsed && (
                  <>
                    <span className="flex-1 text-left truncate">{item.title}</span>
                    {hasChildren && (
                      <ChevronDown
                        className={cn("w-4 h-4 transition-transform", expanded && "rotate-180")}
                      />
                    )}
                  </>
                )}
              </button>
            </TooltipTrigger>
            {isCollapsed && (
              <TooltipContent side={position === "left" ? "right" : "left"}>
                {item.title}
              </TooltipContent>
            )}
          </Tooltip>
        </TooltipProvider>

        {/* Children */}
        <AnimatePresence>
          {hasChildren && expanded && !isCollapsed && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="overflow-hidden"
            >
              {item.children!.map((child) => renderItem(child, depth + 1))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    );
  };

  return (
    <aside
      className={cn(
        "h-screen flex flex-col border-border bg-sidebar transition-all duration-300",
        position === "left" ? "border-r" : "border-l",
        isCollapsed ? "w-16" : "w-64"
      )}
    >
      {/* Header */}
      <div className="h-14 flex items-center justify-between px-3 border-b border-border shrink-0">
        {!isCollapsed && (
          <span className="font-bold text-lg text-foreground tracking-tight">Menu</span>
        )}
        <div className="flex items-center gap-1">
          <PositionDropdown />
          <button onClick={toggleCollapse} className="p-1.5 rounded-md hover:bg-accent text-muted-foreground">
            {isCollapsed ? <PanelLeftOpen className="w-4 h-4" /> : <PanelLeftClose className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Nav Items */}
      <nav className="flex-1 overflow-y-auto p-2 space-y-1">
        {NAV_ITEMS.map((item) => renderItem(item))}
      </nav>
    </aside>
  );
}

/* ─── TOP MEGA-MENU ─── */
function TopNavbar() {
  const navigate = useNavigate();
  const location = useLocation();
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const isActive = (path: string) => location.pathname === path;

  return (
    <header className="h-14 border-b border-border bg-sidebar/80 backdrop-blur-md flex items-center px-4 relative z-40">
      <span className="font-bold text-lg text-foreground tracking-tight mr-8">Menu</span>
      <nav className="flex items-center gap-1 flex-1">
        {NAV_ITEMS.map((item) => {
          const hasChildren = item.children && item.children.length > 0;
          return (
            <div
              key={item.id}
              className="relative"
              onMouseEnter={() => hasChildren && setHoveredId(item.id)}
              onMouseLeave={() => setHoveredId(null)}
            >
              <button
                onClick={() => !hasChildren && navigate(item.path)}
                className={cn(
                  "flex items-center gap-2 px-3 py-2 rounded-lg text-sm transition-colors",
                  isActive(item.path)
                    ? "bg-primary/10 text-primary font-medium"
                    : "text-muted-foreground hover:bg-accent hover:text-foreground"
                )}
              >
                <NavIcon name={item.icon} className="w-4 h-4" />
                <span>{item.title}</span>
                {hasChildren && <ChevronDown className="w-3 h-3" />}
              </button>

              {/* Mega dropdown */}
              <AnimatePresence>
                {hasChildren && hoveredId === item.id && (
                  <motion.div
                    initial={{ opacity: 0, y: -4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.15 }}
                    className="absolute top-full left-0 mt-1 bg-popover border rounded-xl shadow-xl p-2 min-w-[200px] z-50"
                  >
                    {item.children!.map((child) => (
                      <button
                        key={child.id}
                        onClick={() => { navigate(child.path); setHoveredId(null); }}
                        className={cn(
                          "w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-colors",
                          isActive(child.path)
                            ? "bg-primary/10 text-primary font-medium"
                            : "text-muted-foreground hover:bg-accent hover:text-foreground"
                        )}
                      >
                        <NavIcon name={child.icon} className="w-4 h-4" />
                        <span>{child.title}</span>
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </nav>
      <PositionDropdown />
    </header>
  );
}

/* ─── BOTTOM DOCK (macOS-style) ─── */
function BottomDock() {
  const navigate = useNavigate();
  const location = useLocation();
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [openPopupId, setOpenPopupId] = useState<string | null>(null);

  const isActive = (path: string) => location.pathname === path;

  return (
    <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-50">
      <motion.div
        className="flex items-end gap-1 px-3 py-2 bg-sidebar/80 backdrop-blur-xl border border-border rounded-2xl shadow-2xl"
        layout
      >
        <div className="pr-2 border-r border-border mr-1 flex items-center">
          <PositionDropdown />
        </div>
        {NAV_ITEMS.map((item) => {
          const hasChildren = item.children && item.children.length > 0;
          const isHovered = hoveredId === item.id;
          const active = isActive(item.path);

          return (
            <div
              key={item.id}
              className="relative flex flex-col items-center"
              onMouseEnter={() => setHoveredId(item.id)}
              onMouseLeave={() => {
                setHoveredId(null);
                if (!openPopupId) setOpenPopupId(null);
              }}
            >
              {/* Popup for children */}
              <AnimatePresence>
                {hasChildren && openPopupId === item.id && (
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 8, scale: 0.95 }}
                    transition={{ duration: 0.2 }}
                    className="absolute bottom-full mb-3 bg-popover border rounded-xl shadow-xl p-2 min-w-[180px] z-50"
                    onMouseEnter={() => setHoveredId(item.id)}
                    onMouseLeave={() => { setHoveredId(null); setOpenPopupId(null); }}
                  >
                    {item.children!.map((child) => (
                      <button
                        key={child.id}
                        onClick={() => { navigate(child.path); setOpenPopupId(null); }}
                        className={cn(
                          "w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors",
                          isActive(child.path)
                            ? "bg-primary/10 text-primary font-medium"
                            : "text-muted-foreground hover:bg-accent hover:text-foreground"
                        )}
                      >
                        <NavIcon name={child.icon} className="w-4 h-4" />
                        <span>{child.title}</span>
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Tooltip label */}
              <AnimatePresence>
                {isHovered && openPopupId !== item.id && (
                  <motion.span
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 4 }}
                    className="absolute -top-8 bg-foreground text-background text-xs px-2 py-1 rounded-md whitespace-nowrap pointer-events-none"
                  >
                    {item.title}
                  </motion.span>
                )}
              </AnimatePresence>

              {/* Icon button with magnification */}
              <motion.button
                onClick={() => {
                  if (hasChildren) setOpenPopupId(openPopupId === item.id ? null : item.id);
                  else { navigate(item.path); setOpenPopupId(null); }
                }}
                animate={{
                  scale: isHovered ? 1.35 : 1,
                  y: isHovered ? -6 : 0,
                }}
                transition={{ type: "spring", stiffness: 400, damping: 20 }}
                className={cn(
                  "relative w-11 h-11 flex items-center justify-center rounded-xl transition-colors",
                  active
                    ? "bg-primary text-primary-foreground shadow-lg"
                    : "text-muted-foreground hover:bg-accent hover:text-foreground"
                )}
              >
                <NavIcon name={item.icon} className="w-5 h-5" />
                {active && (
                  <span className="absolute -bottom-1.5 w-1 h-1 rounded-full bg-primary" />
                )}
              </motion.button>
            </div>
          );
        })}
      </motion.div>
    </div>
  );
}

/* ─── MOBILE OVERLAY ─── */
function MobileOverlay() {
  const { isMobileOpen, setMobileOpen } = useNav();
  const navigate = useNavigate();
  const location = useLocation();
  const [expandedIds, setExpandedIds] = useState<Set<string>>(new Set());

  const toggleExpand = (id: string) =>
    setExpandedIds((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });

  const isActive = (path: string) => location.pathname === path;

  return (
    <AnimatePresence>
      {isMobileOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setMobileOpen(false)}
            className="fixed inset-0 bg-black/40 z-40 lg:hidden"
          />
          <motion.aside
            initial={{ x: -280 }}
            animate={{ x: 0 }}
            exit={{ x: -280 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="fixed inset-y-0 left-0 w-72 bg-sidebar border-r border-border z-50 lg:hidden flex flex-col"
          >
            <div className="h-14 flex items-center justify-between px-4 border-b border-border">
              <span className="font-bold text-lg">Menu</span>
              <button onClick={() => setMobileOpen(false)} className="p-1.5 rounded-md hover:bg-accent">
                <X className="w-5 h-5" />
              </button>
            </div>
            <nav className="flex-1 overflow-y-auto p-3 space-y-1">
              {NAV_ITEMS.map((item) => {
                const hasChildren = item.children && item.children.length > 0;
                const expanded = expandedIds.has(item.id);
                return (
                  <div key={item.id}>
                    <button
                      onClick={() => {
                        if (hasChildren) toggleExpand(item.id);
                        else { navigate(item.path); setMobileOpen(false); }
                      }}
                      className={cn(
                        "w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-colors",
                        isActive(item.path)
                          ? "bg-primary/10 text-primary font-medium"
                          : "text-muted-foreground hover:bg-accent hover:text-foreground"
                      )}
                    >
                      <NavIcon name={item.icon} className="w-5 h-5" />
                      <span className="flex-1 text-left">{item.title}</span>
                      {hasChildren && (
                        <ChevronDown className={cn("w-4 h-4 transition-transform", expanded && "rotate-180")} />
                      )}
                    </button>
                    <AnimatePresence>
                      {hasChildren && expanded && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          className="overflow-hidden"
                        >
                          {item.children!.map((child) => (
                            <button
                              key={child.id}
                              onClick={() => { navigate(child.path); setMobileOpen(false); }}
                              className={cn(
                                "w-full flex items-center gap-3 pl-11 pr-3 py-2 rounded-lg text-sm transition-colors",
                                isActive(child.path)
                                  ? "bg-primary/10 text-primary font-medium"
                                  : "text-muted-foreground hover:bg-accent hover:text-foreground"
                              )}
                            >
                              <NavIcon name={child.icon} className="w-4 h-4" />
                              <span>{child.title}</span>
                            </button>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </nav>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}

/* ─── MAIN EXPORT ─── */
export function AppSidebar() {
  const { position } = useNav();
  const isVertical = position === "left" || position === "right";

  return (
    <>
      {/* Desktop */}
      <div className="hidden lg:contents">
        {isVertical && <VerticalSidebar />}
        {position === "top" && <TopNavbar />}
        {position === "bottom" && <BottomDock />}
      </div>

      {/* Mobile */}
      <MobileOverlay />
    </>
  );
}

/* Mobile trigger */
export function MobileNavTrigger() {
  const { setMobileOpen } = useNav();
  return (
    <button
      onClick={() => setMobileOpen(true)}
      className="lg:hidden p-2 rounded-lg hover:bg-accent text-muted-foreground"
    >
      <Menu className="w-5 h-5" />
    </button>
  );
}
