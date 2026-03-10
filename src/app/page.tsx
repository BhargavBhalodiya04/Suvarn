import React from "react";
import Link from "next/link";
import {
  ShieldCheck,
  UtensilsCrossed,
  ChevronRight,
  Hotel,
  ClipboardList
} from "lucide-react";

export default function EntryPortal() {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-6">
      {/* Logo Section */}
      <div className="text-center mb-12 animate-in fade-in zoom-in duration-700">
        <div className="inline-flex items-center justify-center h-20 w-20 rounded-3xl bg-orange-600 text-white shadow-xl shadow-orange-100 mb-4">
          <Hotel size={40} />
        </div>
        <h1 className="text-4xl font-black text-gray-900 tracking-tight">Suvarn Hotel</h1>
        <p className="text-gray-500 mt-2 font-medium">Order Management System v1.0</p>
      </div>

      {/* Portal Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 w-full max-w-6xl">

        {/* Admin Card */}
        <Link href="/admin" className="group">
          <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm hover:shadow-2xl hover:border-orange-200 transition-all duration-300 flex flex-col h-full transform group-hover:-translate-y-2">
            <div className="h-14 w-14 rounded-2xl bg-orange-50 text-orange-600 flex items-center justify-center mb-6 group-hover:bg-orange-600 group-hover:text-white transition-colors duration-300">
              <ShieldCheck size={30} />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Admin Dashboard</h2>
            <p className="text-gray-500 text-sm mb-8 flex-1">
              Access billing, live order monitoring, menu management, and staff controls. Designed for Reception and Management.
            </p>
            <div className="flex items-center text-orange-600 font-bold group-hover:gap-2 transition-all">
              Enter Admin Panel <ChevronRight size={20} />
            </div>
          </div>
        </Link>

        {/* Kitchen Card */}
        <Link href="/kitchen" className="group">
          <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm hover:shadow-2xl hover:border-zinc-800 transition-all duration-300 flex flex-col h-full transform group-hover:-translate-y-2">
            <div className="h-14 w-14 rounded-2xl bg-zinc-100 text-zinc-800 flex items-center justify-center mb-6 group-hover:bg-zinc-800 group-hover:text-zinc-100 transition-colors duration-300">
              <ClipboardList size={30} />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Kitchen Display</h2>
            <p className="text-gray-500 text-sm mb-8 flex-1">
              Live order monitor with 3-stage preparation workflow. Optimized for Kitchen touchscreens.
            </p>
            <div className="flex items-center text-zinc-800 font-bold group-hover:gap-2 transition-all">
              Enter Kitchen View <ChevronRight size={20} />
            </div>
          </div>
        </Link>

        {/* Waiter Card */}
        <Link href="/waiter" className="group">
          <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm hover:shadow-2xl hover:border-blue-200 transition-all duration-300 flex flex-col h-full transform group-hover:-translate-y-2">
            <div className="h-14 w-14 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center mb-6 group-hover:bg-blue-600 group-hover:text-white transition-colors duration-300">
              <UtensilsCrossed size={30} />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Waiter Mobile App</h2>
            <p className="text-gray-500 text-sm mb-8 flex-1">
              Quickly place orders, manage tables, and get instant kitchen updates. Optimized for Android devices.
            </p>
            <div className="flex items-center text-blue-600 font-bold group-hover:gap-2 transition-all">
              Launch Waiter App <ChevronRight size={20} />
            </div>
          </div>
        </Link>

      </div>

      {/* Footer */}
      <div className="mt-16 text-center text-gray-400 text-xs font-semibold uppercase tracking-widest">
        &copy; 2024 Suvarn Hotel &bull; Powered by Bhargav Bhalodiya
      </div>
    </div>
  );
}
