"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import {
  Users,
  Package,
  DollarSign,
  FileText,
  ShoppingCart,
  Target,
  Boxes,
  Ship,
  ClipboardList,
  Truck,
  AlertTriangle,
  BarChart3,
  LayoutDashboard,
  Settings,
  ChevronDown,
  ChevronRight,
  Globe,
  Anchor,
} from "lucide-react";
import { ScrollArea } from "@/components/ui/scroll-area";

interface NavItem {
  title: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
  badge?: number;
  children?: NavItem[];
}

const navItems: NavItem[] = [
  {
    title: "Dashboard",
    href: "/",
    icon: LayoutDashboard,
  },
  {
    title: "Customers & Buyers",
    href: "/customers",
    icon: Users,
    children: [
      { title: "Customer Registry", href: "/customers", icon: Users },
      { title: "Add Customer", href: "/customers/new", icon: Users },
    ],
  },
  {
    title: "Product Catalog",
    href: "/products",
    icon: Package,
    children: [
      { title: "SKU Registry", href: "/products", icon: Package },
      { title: "Add Product", href: "/products/new", icon: Package },
    ],
  },
  {
    title: "Pricing",
    href: "/pricing",
    icon: DollarSign,
    children: [
      { title: "Price Lists", href: "/pricing", icon: DollarSign },
      { title: "Commodity Prices", href: "/pricing/commodity", icon: DollarSign },
    ],
  },
  {
    title: "Quotations",
    href: "/quotations",
    icon: FileText,
    badge: 3,
  },
  {
    title: "Sales Orders",
    href: "/orders",
    icon: ShoppingCart,
    badge: 6,
    children: [
      { title: "All Orders", href: "/orders", icon: ShoppingCart },
      { title: "Contracts", href: "/orders/contracts", icon: FileText },
    ],
  },
  {
    title: "Market Linkage",
    href: "/opportunities",
    icon: Target,
    badge: 5,
    children: [
      { title: "Opportunities", href: "/opportunities", icon: Target },
      { title: "Pipeline", href: "/opportunities/pipeline", icon: Globe },
    ],
  },
  {
    title: "Allocations",
    href: "/allocations",
    icon: Boxes,
    badge: 2,
  },
  {
    title: "Shipments",
    href: "/shipments",
    icon: Ship,
    badge: 4,
    children: [
      { title: "All Shipments", href: "/shipments", icon: Ship },
      { title: "Containers", href: "/shipments/containers", icon: Anchor },
    ],
  },
  {
    title: "Documentation",
    href: "/documents",
    icon: ClipboardList,
    badge: 8,
    children: [
      { title: "Packing Lists", href: "/documents", icon: ClipboardList },
      { title: "Export Docs", href: "/documents/export", icon: FileText },
    ],
  },
  {
    title: "Dispatch & Delivery",
    href: "/dispatch",
    icon: Truck,
  },
  {
    title: "Claims & Returns",
    href: "/claims",
    icon: AlertTriangle,
    badge: 3,
  },
  {
    title: "Analytics",
    href: "/analytics",
    icon: BarChart3,
    children: [
      { title: "Sales Analytics", href: "/analytics", icon: BarChart3 },
      { title: "Export Analytics", href: "/analytics/export", icon: Ship },
      { title: "Market Analytics", href: "/analytics/market", icon: Globe },
    ],
  },
  {
    title: "Settings",
    href: "/settings",
    icon: Settings,
  },
];

interface SidebarItemProps {
  item: NavItem;
  isCollapsed?: boolean;
}

function SidebarItem({ item, isCollapsed }: SidebarItemProps) {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const hasChildren = item.children && item.children.length > 0;
  const isActive = pathname === item.href || pathname.startsWith(`${item.href}/`);

  if (hasChildren) {
    return (
      <div>
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className={cn(
            "flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-sm font-medium transition-all duration-200",
            isActive
              ? "bg-slate-800/80 text-cyan-400"
              : "text-slate-300 hover:bg-slate-800/50 hover:text-white"
          )}
        >
          <div className="flex items-center gap-3">
            <item.icon className={cn("h-4.5 w-4.5", isActive && "text-cyan-400")} />
            {!isCollapsed && <span>{item.title}</span>}
          </div>
          {!isCollapsed && (
            <div className="flex items-center gap-2">
              {item.badge && (
                <span className="rounded-full bg-amber-500/20 px-2 py-0.5 text-xs font-semibold text-amber-400">
                  {item.badge}
                </span>
              )}
              {isOpen ? (
                <ChevronDown className="h-4 w-4 text-slate-400" />
              ) : (
                <ChevronRight className="h-4 w-4 text-slate-400" />
              )}
            </div>
          )}
        </button>
        {!isCollapsed && isOpen && (
          <div className="ml-4 mt-1 space-y-1 border-l border-slate-700/50 pl-3">
            {item.children?.map((child) => (
              <Link
                key={child.href}
                href={child.href}
                className={cn(
                  "flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm transition-all duration-200",
                  pathname === child.href
                    ? "bg-slate-800/60 text-cyan-400"
                    : "text-slate-400 hover:bg-slate-800/40 hover:text-white"
                )}
              >
                <span className="h-1.5 w-1.5 rounded-full bg-current opacity-60" />
                <span>{child.title}</span>
              </Link>
            ))}
          </div>
        )}
      </div>
    );
  }

  return (
    <Link
      href={item.href}
      className={cn(
        "flex items-center justify-between rounded-lg px-3 py-2.5 text-sm font-medium transition-all duration-200",
        isActive
          ? "bg-slate-800/80 text-cyan-400"
          : "text-slate-300 hover:bg-slate-800/50 hover:text-white"
      )}
    >
      <div className="flex items-center gap-3">
        <item.icon className={cn("h-4.5 w-4.5", isActive && "text-cyan-400")} />
        {!isCollapsed && <span>{item.title}</span>}
      </div>
      {!isCollapsed && item.badge && (
        <span className="rounded-full bg-amber-500/20 px-2 py-0.5 text-xs font-semibold text-amber-400">
          {item.badge}
        </span>
      )}
    </Link>
  );
}

export function Sidebar() {
  return (
    <aside className="fixed left-0 top-0 z-40 h-screen w-64 border-r border-slate-800/50 bg-gradient-to-b from-slate-900 via-slate-900 to-slate-950">
      {/* Logo */}
      <div className="flex h-16 items-center gap-3 border-b border-slate-800/50 px-5">
        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-cyan-500 to-teal-600 shadow-lg shadow-cyan-500/20">
          <Globe className="h-5 w-5 text-white" />
        </div>
        <div className="flex flex-col">
          <span className="text-sm font-bold tracking-wide text-white">ESMLMS</span>
          <span className="text-[10px] font-medium uppercase tracking-wider text-slate-500">
            Export & Sales
          </span>
        </div>
      </div>

      {/* Navigation */}
      <ScrollArea className="h-[calc(100vh-4rem)] px-3 py-4">
        <nav className="space-y-1">
          {navItems.map((item) => (
            <SidebarItem key={item.href} item={item} />
          ))}
        </nav>

        {/* System Status */}
        <div className="mt-8 rounded-xl bg-gradient-to-br from-slate-800/50 to-slate-800/30 p-4">
          <div className="flex items-center gap-2">
            <div className="h-2 w-2 animate-pulse rounded-full bg-emerald-500" />
            <span className="text-xs font-medium text-slate-300">System Online</span>
          </div>
          <p className="mt-2 text-[11px] text-slate-500">
            Kikori Basin Export Hub
          </p>
          <p className="text-[10px] text-slate-600">
            v2.1.0 - March 2026
          </p>
        </div>
      </ScrollArea>
    </aside>
  );
}
