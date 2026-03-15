"use client";

import { useState } from "react";
import {
  Bell,
  Search,
  Settings,
  User,
  LogOut,
  HelpCircle,
  Moon,
  Sun,
  ChevronDown,
  Ship,
  FileText,
  AlertTriangle,
  Package,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";

const notifications = [
  {
    id: 1,
    title: "Shipment SHP-2026-0002 ready for loading",
    time: "5 min ago",
    icon: Ship,
    type: "info",
  },
  {
    id: 2,
    title: "Export documents pending for Rotterdam shipment",
    time: "1 hour ago",
    icon: FileText,
    type: "warning",
  },
  {
    id: 3,
    title: "New claim submitted by Seoul Premium Imports",
    time: "2 hours ago",
    icon: AlertTriangle,
    type: "error",
  },
  {
    id: 4,
    title: "Stock allocation completed for SO-2026-0006",
    time: "3 hours ago",
    icon: Package,
    type: "success",
  },
];

export function Header() {
  const [isDark, setIsDark] = useState(true);

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-slate-200/10 bg-slate-900/80 px-6 backdrop-blur-xl">
      {/* Search */}
      <div className="flex items-center gap-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
          <Input
            placeholder="Search orders, customers, products..."
            className="w-80 border-slate-700/50 bg-slate-800/50 pl-10 text-sm text-slate-200 placeholder:text-slate-500 focus:border-cyan-500/50 focus:ring-cyan-500/20"
          />
          <kbd className="absolute right-3 top-1/2 -translate-y-1/2 rounded bg-slate-700 px-1.5 py-0.5 text-[10px] font-medium text-slate-400">
            /
          </kbd>
        </div>
      </div>

      {/* Right Section */}
      <div className="flex items-center gap-3">
        {/* Quick Stats */}
        <div className="hidden items-center gap-4 rounded-lg bg-slate-800/50 px-4 py-2 lg:flex">
          <div className="flex items-center gap-2">
            <span className="text-xs text-slate-500">Orders Today</span>
            <span className="text-sm font-semibold text-emerald-400">12</span>
          </div>
          <div className="h-4 w-px bg-slate-700" />
          <div className="flex items-center gap-2">
            <span className="text-xs text-slate-500">Pending</span>
            <span className="text-sm font-semibold text-amber-400">6</span>
          </div>
          <div className="h-4 w-px bg-slate-700" />
          <div className="flex items-center gap-2">
            <span className="text-xs text-slate-500">Export Value</span>
            <span className="text-sm font-semibold text-cyan-400">$3.86M</span>
          </div>
        </div>

        {/* Theme Toggle */}
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setIsDark(!isDark)}
          className="h-9 w-9 text-slate-400 hover:bg-slate-800 hover:text-white"
        >
          {isDark ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
        </Button>

        {/* Notifications */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              variant="ghost"
              size="icon"
              className="relative h-9 w-9 text-slate-400 hover:bg-slate-800 hover:text-white"
            >
              <Bell className="h-4 w-4" />
              <span className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-[10px] font-bold text-white">
                4
              </span>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent
            align="end"
            className="w-80 border-slate-700 bg-slate-800 p-0"
          >
            <DropdownMenuLabel className="border-b border-slate-700 px-4 py-3">
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold text-white">Notifications</span>
                <Badge variant="secondary" className="bg-slate-700 text-cyan-400">
                  4 new
                </Badge>
              </div>
            </DropdownMenuLabel>
            <div className="max-h-80 overflow-y-auto">
              {notifications.map((notification) => (
                <DropdownMenuItem
                  key={notification.id}
                  className="cursor-pointer border-b border-slate-700/50 px-4 py-3 focus:bg-slate-700/50"
                >
                  <div className="flex gap-3">
                    <div
                      className={`mt-0.5 rounded-lg p-2 ${
                        notification.type === "error"
                          ? "bg-red-500/20 text-red-400"
                          : notification.type === "warning"
                            ? "bg-amber-500/20 text-amber-400"
                            : notification.type === "success"
                              ? "bg-emerald-500/20 text-emerald-400"
                              : "bg-cyan-500/20 text-cyan-400"
                      }`}
                    >
                      <notification.icon className="h-4 w-4" />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm text-slate-200">{notification.title}</p>
                      <p className="mt-0.5 text-xs text-slate-500">{notification.time}</p>
                    </div>
                  </div>
                </DropdownMenuItem>
              ))}
            </div>
            <div className="border-t border-slate-700 p-2">
              <Button
                variant="ghost"
                className="w-full text-sm text-cyan-400 hover:bg-slate-700 hover:text-cyan-300"
              >
                View all notifications
              </Button>
            </div>
          </DropdownMenuContent>
        </DropdownMenu>

        {/* Help */}
        <Button
          variant="ghost"
          size="icon"
          className="h-9 w-9 text-slate-400 hover:bg-slate-800 hover:text-white"
        >
          <HelpCircle className="h-4 w-4" />
        </Button>

        {/* User Menu */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              variant="ghost"
              className="flex h-9 items-center gap-2 px-2 text-slate-300 hover:bg-slate-800 hover:text-white"
            >
              <Avatar className="h-7 w-7">
                <AvatarFallback className="bg-gradient-to-br from-cyan-500 to-teal-600 text-xs font-semibold text-white">
                  JS
                </AvatarFallback>
              </Avatar>
              <div className="hidden flex-col items-start md:flex">
                <span className="text-sm font-medium">John Smith</span>
                <span className="text-[10px] text-slate-500">Commercial Manager</span>
              </div>
              <ChevronDown className="ml-1 h-4 w-4 text-slate-500" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent
            align="end"
            className="w-56 border-slate-700 bg-slate-800"
          >
            <DropdownMenuLabel className="text-slate-300">
              <div className="flex flex-col">
                <span>John Smith</span>
                <span className="text-xs font-normal text-slate-500">
                  john.smith@esmlms.com
                </span>
              </div>
            </DropdownMenuLabel>
            <DropdownMenuSeparator className="bg-slate-700" />
            <DropdownMenuItem className="cursor-pointer text-slate-300 focus:bg-slate-700 focus:text-white">
              <User className="mr-2 h-4 w-4" />
              Profile
            </DropdownMenuItem>
            <DropdownMenuItem className="cursor-pointer text-slate-300 focus:bg-slate-700 focus:text-white">
              <Settings className="mr-2 h-4 w-4" />
              Settings
            </DropdownMenuItem>
            <DropdownMenuSeparator className="bg-slate-700" />
            <DropdownMenuItem className="cursor-pointer text-red-400 focus:bg-red-500/10 focus:text-red-400">
              <LogOut className="mr-2 h-4 w-4" />
              Log out
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}
