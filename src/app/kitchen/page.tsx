"use client";

import React, { useState } from "react";
import {
    ClipboardList,
    Clock,
    CheckCircle2,
    ChefHat,
    AlertCircle,
    Timer,
    ChevronRight,
    ChevronLeft,
    Search
} from "lucide-react";
import { cn } from "@/lib/utils";

// Sample Data for UI Demonstration
const initialOrdersData = [
    { id: "#1024", table: "T-05", items: ["Paneer Tikka (1)", "Butter Naan (2)"], status: "New", time: "5m ago", type: "Dining" },
    { id: "#1025", table: "T-08", items: ["Veg Biryani (2)", "Coke (2)"], status: "Preparing", time: "8m ago", type: "Dining" },
    { id: "#1023", table: "T-12", items: ["Chicken Biryani (1)"], status: "Ready", time: "15m ago", type: "Takeaway" },
    { id: "#1026", table: "T-02", items: ["Dal Makhani (1)", "Roti (4)"], status: "New", time: "2m ago", type: "Dining" },
    { id: "#1027", table: "T-09", items: ["Veg Manchow Soup (2)", "Spring Rolls (1)"], status: "Preparing", time: "12m ago", type: "Dining" },
    { id: "#1028", table: "T-15", items: ["Hakka Noodles (1)", "Chilli Paneer (1)"], status: "Ready", time: "20m ago", type: "Dining" },
];

export default function KitchenPage() {
    const [orders, setOrders] = useState(initialOrdersData);

    const updateStatus = (id: string, newStatus: string) => {
        setOrders(prev => prev.map(o => o.id === id ? { ...o, status: newStatus } : o));
    };

    const clearReady = () => {
        setOrders(prev => prev.filter(o => o.status !== "Ready"));
    };

    const ordersByStatus = (status: string) => orders.filter(o => o.status === status);

    return (
        <div className="min-h-screen bg-zinc-950 text-zinc-100 flex flex-col font-sans">
            {/* KDS Header */}
            <header className="h-20 bg-zinc-900 border-b border-zinc-800 px-8 flex items-center justify-between sticky top-0 z-50">
                <div className="flex items-center gap-4">
                    <div className="h-12 w-12 rounded-2xl bg-orange-600 flex items-center justify-center shadow-lg shadow-orange-900/20">
                        <ChefHat size={28} className="text-white" />
                    </div>
                    <div>
                        <h1 className="text-xl font-black tracking-tight flex items-center gap-2">
                            KITCHEN DISPLAY <span className="text-orange-500 font-mono text-sm px-2 py-0.5 bg-zinc-800 rounded-md">LIVE</span>
                        </h1>
                        <p className="text-xs text-zinc-500 font-bold uppercase tracking-widest leading-none mt-1">Suvarn Hotel &bull; 10:15 AM</p>
                    </div>
                </div>

                <div className="flex items-center gap-6">
                    <div className="hidden md:flex items-center gap-3 px-4 py-2 bg-zinc-800 rounded-xl border border-zinc-700">
                        <div className="flex flex-col items-center border-r border-zinc-700 pr-4">
                            <span className="text-[10px] text-zinc-500 font-bold uppercase leading-none mb-1">Incoming</span>
                            <span className="text-lg font-black text-blue-500">{ordersByStatus("New").length.toString().padStart(2, '0')}</span>
                        </div>
                        <div className="flex flex-col items-center border-r border-zinc-700 px-4">
                            <span className="text-[10px] text-zinc-500 font-bold uppercase leading-none mb-1">Cooking</span>
                            <span className="text-lg font-black text-orange-500 border-zinc-700">{ordersByStatus("Preparing").length.toString().padStart(2, '0')}</span>
                        </div>
                        <div className="flex flex-col items-center pl-4">
                            <span className="text-[10px] text-zinc-500 font-bold uppercase leading-none mb-1">Ready</span>
                            <span className="text-lg font-black text-green-500">{ordersByStatus("Ready").length.toString().padStart(2, '0')}</span>
                        </div>
                    </div>
                    <button className="h-12 w-12 rounded-xl bg-zinc-800 flex items-center justify-center text-zinc-400 hover:text-white hover:bg-zinc-700 transition-all">
                        <Search size={24} />
                    </button>
                </div>
            </header>

            {/* Main Grid View */}
            <main className="flex-1 p-8 grid grid-cols-1 lg:grid-cols-3 gap-8 overflow-hidden">

                {/* Stage 1: NEW ORDERS (Accept) */}
                <div className="flex flex-col gap-6">
                    <div className="flex items-center justify-between px-2">
                        <h2 className="text-sm font-black text-zinc-500 tracking-[0.2em] uppercase flex items-center gap-3">
                            <span className="h-2 w-2 rounded-full bg-blue-500 animate-pulse"></span>
                            New Tickets ({ordersByStatus("New").length})
                        </h2>
                        <button className="text-[10px] font-bold text-zinc-600 hover:text-zinc-400">EXPAND ALL</button>
                    </div>
                    <div className="space-y-6 overflow-y-auto max-h-[calc(100vh-16rem)] pr-2 scrollbar-thin scrollbar-thumb-zinc-800">
                        {ordersByStatus("New").map((order) => (
                            <div key={order.id} className="bg-zinc-900 border-l-4 border-blue-600 rounded-2xl overflow-hidden shadow-xl ring-1 ring-zinc-800/50 group animate-in slide-in-from-left duration-300">
                                <div className="p-6">
                                    <div className="flex justify-between items-start mb-4">
                                        <div>
                                            <h3 className="text-2xl font-black text-white">{order.table}</h3>
                                            <span className="text-[10px] font-bold font-mono text-zinc-500">{order.id} &bull; {order.type}</span>
                                        </div>
                                        <div className="text-right">
                                            <p className="text-xl font-black text-blue-500 leading-none">{order.time}</p>
                                            <span className="text-[10px] font-bold text-zinc-500 uppercase">Wait Time</span>
                                        </div>
                                    </div>

                                    <div className="space-y-3 mb-8 border-y border-zinc-800/50 py-4">
                                        {order.items.map((item, idx) => (
                                            <div key={idx} className="flex items-center gap-4 group/item">
                                                <div className="h-8 w-8 rounded-lg bg-zinc-800 flex items-center justify-center text-zinc-400 font-bold text-sm group-hover/item:bg-blue-600 group-hover/item:text-white transition-all">
                                                    {item.match(/\((\d+)\)/)?.[1] || "1"}
                                                </div>
                                                <span className="text-lg font-bold text-zinc-200">{item.split(" (")[0]}</span>
                                            </div>
                                        ))}
                                    </div>

                                    <button
                                        onClick={() => updateStatus(order.id, "Preparing")}
                                        className="w-full py-5 bg-blue-600 text-white font-black text-lg rounded-xl hover:bg-blue-500 active:scale-[0.98] transition-all shadow-lg shadow-blue-900/20 uppercase tracking-widest flex items-center justify-center gap-2"
                                    >
                                        Accept Order <ChevronRight size={24} />
                                    </button>
                                </div>
                            </div>
                        ))}
                        {ordersByStatus("New").length === 0 && (
                            <div className="text-center py-20 bg-zinc-900/30 rounded-3xl border border-dashed border-zinc-800 text-zinc-600">
                                <ClipboardList size={48} className="mx-auto mb-4 opacity-20" />
                                <p className="font-bold uppercase tracking-widest text-xs">No New Tickets</p>
                            </div>
                        )}
                    </div>
                </div>

                {/* Stage 2: PROCESSING (Cooking) */}
                <div className="flex flex-col gap-6">
                    <div className="flex items-center justify-between px-2">
                        <h2 className="text-sm font-black text-zinc-500 tracking-[0.2em] uppercase flex items-center gap-3">
                            <span className="h-2 w-2 rounded-full bg-orange-500"></span>
                            In Cooking ({ordersByStatus("Preparing").length})
                        </h2>
                        <button className="text-[10px] font-bold text-zinc-600 hover:text-zinc-400">HISTORY</button>
                    </div>
                    <div className="space-y-6 overflow-y-auto max-h-[calc(100vh-16rem)] pr-2 scrollbar-thin scrollbar-thumb-zinc-800">
                        {ordersByStatus("Preparing").map((order) => (
                            <div key={order.id} className="bg-zinc-900 border-l-4 border-orange-600 rounded-2xl overflow-hidden shadow-xl ring-1 ring-zinc-800/50 group animate-in slide-in-from-bottom duration-300">
                                <div className="p-6">
                                    <div className="flex justify-between items-start mb-4">
                                        <div>
                                            <h3 className="text-2xl font-black text-white">{order.table}</h3>
                                            <span className="text-[10px] font-bold font-mono text-zinc-500">{order.id} &bull; {order.type}</span>
                                        </div>
                                        <div className="text-right">
                                            <div className="flex items-center gap-1 text-orange-500">
                                                <Timer size={18} />
                                                <p className="text-xl font-black leading-none">{order.time}</p>
                                            </div>
                                            <span className="text-[10px] font-bold text-zinc-500 uppercase">Cooking Time</span>
                                        </div>
                                    </div>

                                    <div className="space-y-3 mb-8 border-y border-zinc-800/50 py-4">
                                        {order.items.map((item, idx) => (
                                            <div key={idx} className="flex items-center gap-4">
                                                <div className="h-8 w-8 rounded-lg bg-orange-950/30 text-orange-500 flex items-center justify-center font-bold text-sm ring-1 ring-orange-900/50">
                                                    {item.match(/\((\d+)\)/)?.[1] || "1"}
                                                </div>
                                                <span className="text-lg font-bold text-zinc-200">{item.split(" (")[0]}</span>
                                            </div>
                                        ))}
                                    </div>

                                    <button
                                        onClick={() => updateStatus(order.id, "Ready")}
                                        className="w-full py-5 bg-orange-600 text-white font-black text-lg rounded-xl hover:bg-orange-500 active:scale-[0.98] transition-all shadow-lg shadow-orange-900/20 uppercase tracking-widest flex items-center justify-center gap-2"
                                    >
                                        Mark As Ready <CheckCircle2 size={24} />
                                    </button>
                                </div>
                            </div>
                        ))}
                        {ordersByStatus("Preparing").length === 0 && (
                            <div className="text-center py-20 bg-zinc-900/30 rounded-3xl border border-dashed border-zinc-800 text-zinc-600">
                                <ChefHat size={48} className="mx-auto mb-4 opacity-20" />
                                <p className="font-bold uppercase tracking-widest text-xs">Nothing Cooking</p>
                            </div>
                        )}
                    </div>
                </div>

                {/* Stage 3: READY (Completed) */}
                <div className="flex flex-col gap-6">
                    <div className="flex items-center justify-between px-2">
                        <h2 className="text-sm font-black text-zinc-500 tracking-[0.2em] uppercase flex items-center gap-3">
                            <span className="h-2 w-2 rounded-full bg-green-500"></span>
                            Completed ({ordersByStatus("Ready").length})
                        </h2>
                        <button
                            onClick={clearReady}
                            className="text-[10px] font-bold text-zinc-600 hover:text-zinc-400"
                        >
                            CLEAR ALL
                        </button>
                    </div>
                    <div className="space-y-6 overflow-y-auto max-h-[calc(100vh-16rem)] pr-2 scrollbar-thin scrollbar-thumb-zinc-800 opacity-60 hover:opacity-100 transition-opacity">
                        {ordersByStatus("Ready").map((order) => (
                            <div key={order.id} className="bg-zinc-900/50 border-l-4 border-green-600 rounded-2xl overflow-hidden shadow-lg ring-1 ring-zinc-800/30 group grayscale-[0.5] hover:grayscale-0 transition-all">
                                <div className="p-6">
                                    <div className="flex justify-between items-start mb-4">
                                        <div>
                                            <h3 className="text-2xl font-black text-white">{order.table}</h3>
                                            <span className="text-[10px] font-bold font-mono text-zinc-500">{order.id} &bull; {order.type}</span>
                                        </div>
                                        <CheckCircle2 size={32} className="text-green-500" />
                                    </div>

                                    <div className="space-y-3 mb-8 border-y border-zinc-800/50 py-4">
                                        {order.items.map((item, idx) => (
                                            <div key={idx} className="flex items-center gap-4">
                                                <span className="text-lg font-bold text-zinc-400 line-through decoration-zinc-600">{item}</span>
                                            </div>
                                        ))}
                                    </div>

                                    <button
                                        onClick={() => updateStatus(order.id, "Preparing")}
                                        className="w-full py-4 border-2 border-zinc-800 text-zinc-400 font-black text-sm rounded-xl hover:bg-zinc-800 active:scale-[0.98] transition-all uppercase tracking-widest flex items-center justify-center gap-2"
                                    >
                                        Recall Order <ChevronLeft size={20} />
                                    </button>
                                </div>
                            </div>
                        ))}
                        {ordersByStatus("Ready").length === 0 && (
                            <div className="text-center py-20 bg-zinc-900/30 rounded-3xl border border-dashed border-zinc-800 text-zinc-600">
                                <AlertCircle size={48} className="mx-auto mb-4 opacity-20" />
                                <p className="font-bold uppercase tracking-widest text-xs">No Ready Items</p>
                            </div>
                        )}
                    </div>
                </div>

            </main>

            {/* Persistent Footer Stats */}
            <footer className="h-14 bg-zinc-900 border-t border-zinc-800 px-8 flex items-center justify-between text-xs font-bold text-zinc-500 uppercase tracking-widest">
                <div className="flex gap-8 italic">
                    <span>Avg Cook Time: 12.5m</span>
                    <span className="text-orange-500">Busy Period: 10AM - 1PM</span>
                </div>
                <div className="flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-green-500"></span>
                    System Online &bull; Local IP: 192.168.1.45
                </div>
            </footer>
        </div>
    );
}
