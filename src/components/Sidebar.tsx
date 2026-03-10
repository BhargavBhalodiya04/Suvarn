"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BarChart3,
  UtensilsCrossed,
  ClipboardList,
  CreditCard,
  Users,
  Settings,
  LayoutDashboard,
  LogOut,
  Warehouse,
  Database
} from "lucide-react";
import { cn } from "@/lib/utils";

const menuItems = [
  { name: "Dashboard", icon: LayoutDashboard, href: "/admin" },
  { name: "Live Orders", icon: UtensilsCrossed, href: "/admin/orders" },
  { name: "Billing", icon: CreditCard, href: "/admin/billing" },
  { name: "Menu", icon: ClipboardList, href: "/admin/menu" },
  { name: "Tables", icon: Warehouse, href: "/admin/tables" },
  { name: "Staff", icon: Users, href: "/admin/staff" },
  { name: "Reports", icon: BarChart3, href: "/admin/reports" },
  { name: "Backup", icon: Database, href: "/admin/backup" },
  { name: "Settings", icon: Settings, href: "/admin/settings" },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="fixed left-0 top-0 h-screen w-64 bg-white border-r border-gray-200 flex flex-col shadow-sm">
      <div className="p-6">
        <h1 className="text-2xl font-bold text-orange-600 flex items-center gap-2">
          <UtensilsCrossed size={28} />
          <span>Suvarn HOTEL</span>
        </h1>
        <p className="text-xs text-gray-400 mt-1 uppercase tracking-widest font-semibold">
          Order Management
        </p>
      </div>

      <nav className="flex-1 px-4 space-y-1 overflow-y-auto">
        {menuItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                "flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 group",
                isActive
                  ? "bg-orange-50 text-orange-600 font-medium"
                  : "text-gray-600 hover:bg-gray-50 hover:text-orange-500"
              )}
            >
              <item.icon
                size={20}
                className={cn(
                  "transition-colors",
                  isActive ? "text-orange-600" : "text-gray-400 group-hover:text-orange-500"
                )}
              />
              <span>{item.name}</span>
            </Link>
          );
        })}
      </nav>

      <div className="p-4 border-t border-gray-100">
        <button className="flex items-center gap-3 px-4 py-3 w-full text-left rounded-lg text-gray-600 hover:bg-red-50 hover:text-red-600 transition-all duration-200">
          <LogOut size={20} />
          <span>Logout</span>
        </button>
      </div>
    </aside>
  );
}
