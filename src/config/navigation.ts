export type NavPosition = "left" | "right" | "top" | "bottom";

export interface NavItem {
  id: string;
  title: string;
  icon: string;
  path: string;
  children?: NavItem[];
}

export const NAV_ITEMS: NavItem[] = [
  {
    id: "dashboard",
    title: "Dashboard",
    icon: "LayoutDashboard",
    path: "/",
  },
  {
    id: "analytics",
    title: "Analytics",
    icon: "BarChart3",
    path: "/analytics",
    children: [
      { id: "overview", title: "Panoramica", icon: "Eye", path: "/analytics/overview" },
      { id: "reports", title: "Report", icon: "FileText", path: "/analytics/reports" },
      { id: "realtime", title: "Tempo Reale", icon: "Activity", path: "/analytics/realtime" },
    ],
  },
  {
    id: "projects",
    title: "Progetti",
    icon: "FolderKanban",
    path: "/projects",
    children: [
      { id: "active", title: "Attivi", icon: "Zap", path: "/projects/active" },
      { id: "archived", title: "Archiviati", icon: "Archive", path: "/projects/archived" },
    ],
  },
  {
    id: "users",
    title: "Utenti",
    icon: "Users",
    path: "/users",
  },
  {
    id: "messages",
    title: "Messaggi",
    icon: "MessageSquare",
    path: "/messages",
  },
  {
    id: "settings",
    title: "Impostazioni",
    icon: "Settings",
    path: "/settings",
  },
];
