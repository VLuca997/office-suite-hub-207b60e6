import React from "react";
import {
  LayoutDashboard, BarChart3, FolderKanban, Users, MessageSquare,
  Settings, Eye, FileText, Activity, Zap, Archive,
} from "lucide-react";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  LayoutDashboard, BarChart3, FolderKanban, Users, MessageSquare,
  Settings, Eye, FileText, Activity, Zap, Archive,
};

export function NavIcon({ name, className }: { name: string; className?: string }) {
  const Icon = iconMap[name];
  if (!Icon) return null;
  return <Icon className={className} />;
}
