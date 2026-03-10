import React from "react";
import Sidebar from "@/components/Sidebar";
import { User } from "lucide-react";

export default function AdminLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="min-h-screen bg-gray-50 flex">
            {/* Sidebar */}
            <Sidebar />

            {/* Main Content */}
            <main className="flex-1 ml-64 min-h-screen flex flex-col">
                {/* Header */}
                <header className="h-16 bg-white border-b border-gray-200 px-8 flex items-center justify-between sticky top-0 z-10">
                    <h2 className="text-xl font-bold text-gray-800">Admin Control Panel</h2>

                    <div className="flex items-center gap-4">
                        <div className="text-right">
                            <p className="text-sm font-semibold text-gray-900 leading-tight">Bhargav Admin</p>
                            <p className="text-xs text-gray-500">Master Receptionist</p>
                        </div>
                        <div className="h-10 w-10 rounded-full bg-orange-100 flex items-center justify-center text-orange-600 border border-orange-200 shadow-sm">
                            <User size={22} />
                        </div>
                    </div>
                </header>

                {/* Page Content */}
                <div className="p-8 flex-1">
                    {children}
                </div>
            </main>
        </div>
    );
}
