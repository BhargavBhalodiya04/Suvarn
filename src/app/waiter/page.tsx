"use client";

import React, { useState, useMemo } from "react";
import {
    Smartphone,
    Download,
    UtensilsCrossed,
    ChevronLeft,
    Search,
    Plus,
    ShoppingCart,
    CheckCircle2,
    Armchair,
    ChevronRight,
    History,
    Trash2,
    CheckCircle,
    Receipt,
    User,
    ArrowRight
} from "lucide-react";
import { cn } from "@/lib/utils";
import Link from "next/link";

interface OrderItem {
    id: number;
    name: string;
    price: number;
}

interface TableOrder {
    tableId: string;
    customerName?: string;
    items: OrderItem[];
    status: "Active" | "Empty";
}

export default function WaiterPortal() {
    const [view, setView] = useState<"portal" | "preview">("portal");
    const [activeTab, setActiveTab] = useState<"Tables" | "Menu" | "Cart" | "NameEntry">("Tables");
    const [selectedTable, setSelectedTable] = useState<string | null>(null);
    const [tempCustomerName, setTempCustomerName] = useState("");

    // Local state to simulate database orders
    const [tableOrders, setTableOrders] = useState<Record<string, TableOrder>>({
        "1": { tableId: "1", items: [], status: "Empty" },
        "2": { tableId: "2", customerName: "Mr. Sharma", items: [{ id: 101, name: "Paneer Tikka", price: 240 }, { id: 102, name: "Butter Naan", price: 40 }], status: "Active" },
        "3": { tableId: "3", items: [], status: "Empty" },
        "4": { tableId: "4", items: [], status: "Empty" },
        "5": { tableId: "5", customerName: "Family 4", items: [{ id: 103, name: "Dal Makhani", price: 220 }], status: "Active" },
        "6": { tableId: "6", items: [], status: "Empty" },
    });

    const [currentCart, setCurrentCart] = useState<OrderItem[]>([]);

    const handleTableSelect = (tableId: string) => {
        setSelectedTable(tableId);
        const order = tableOrders[tableId];

        if (order.status === "Empty") {
            setActiveTab("NameEntry");
            setTempCustomerName("");
        } else {
            setActiveTab("Menu");
            setCurrentCart([]);
        }
    };

    const startOrderWithPossibleName = () => {
        if (!selectedTable) return;

        setActiveTab("Menu");
        setCurrentCart([]);
    };

    const addToCart = (item: OrderItem) => {
        setCurrentCart([...currentCart, item]);
    };

    const sendToKitchen = () => {
        if (!selectedTable) return;

        setTableOrders(prev => {
            const existingOrder = prev[selectedTable];
            return {
                ...prev,
                [selectedTable]: {
                    tableId: selectedTable,
                    customerName: existingOrder.status === "Empty" ? (tempCustomerName || `Guest ${selectedTable}`) : existingOrder.customerName,
                    items: [...existingOrder.items, ...currentCart],
                    status: "Active"
                }
            };
        });

        setCurrentCart([]);
        setActiveTab("Tables");
        setSelectedTable(null);
        setTempCustomerName("");
    };

    const checkoutTable = (tableId: string) => {
        setTableOrders(prev => ({
            ...prev,
            [tableId]: { tableId, items: [], status: "Empty" }
        }));
        if (selectedTable === tableId) {
            setSelectedTable(null);
            setActiveTab("Tables");
        }
    };

    if (view === "preview") {
        return (
            <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
                {/* Mobile Device Frame Mockup */}
                <div className="w-[380px] h-[780px] bg-white rounded-[3rem] shadow-2xl border-[8px] border-gray-900 overflow-hidden relative flex flex-col">
                    {/* Status Bar */}
                    <div className="h-6 bg-white px-8 pt-2 flex justify-between items-center text-[10px] font-bold text-gray-400">
                        <span>11:00 AM</span>
                        <div className="flex gap-1.5">
                            <div className="w-4 h-2 bg-gray-200 rounded-sm"></div>
                            <div className="w-3 h-2 bg-gray-200 rounded-sm"></div>
                        </div>
                    </div>

                    {/* App Header */}
                    <header className="px-6 py-4 flex justify-between items-center border-b border-gray-50 bg-white sticky top-0 z-20">
                        <div className="flex items-center gap-2">
                            <button
                                onClick={() => {
                                    if (activeTab === "NameEntry") { setActiveTab("Tables"); setSelectedTable(null); }
                                    else if (activeTab === "Cart") setActiveTab("Menu");
                                    else if (activeTab === "Menu") { setActiveTab("Tables"); setSelectedTable(null); }
                                    else setView("portal");
                                }}
                                className="p-1 hover:bg-gray-100 rounded-full transition-colors text-gray-400 hover:text-orange-600"
                            >
                                <ChevronLeft size={20} />
                            </button>
                            <h1 className="text-xs font-black tracking-tight text-gray-900 uppercase">
                                {activeTab === "Tables" ? "Select Table" :
                                    activeTab === "NameEntry" ? "Customer Details" :
                                        activeTab === "Menu" ? `Table ${selectedTable} - Serving` : "Review Cart"}
                            </h1>
                        </div>
                        <div className="h-8 w-8 rounded-full bg-orange-50 text-orange-600 flex items-center justify-center">
                            <Smartphone size={16} />
                        </div>
                    </header>

                    {/* App Content */}
                    <div className="flex-1 overflow-y-auto bg-[#F8FAFC]">
                        {activeTab === "Tables" && (
                            <div className="p-6 space-y-6">
                                <div>
                                    <h2 className="text-xl font-bold text-gray-800 tracking-tight">Waiter Terminal</h2>
                                    <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">Tap a table to manage</p>
                                </div>

                                <div className="grid grid-cols-2 gap-4">
                                    {Object.values(tableOrders).map((order) => (
                                        <div
                                            key={order.tableId}
                                            onClick={() => handleTableSelect(order.tableId)}
                                            className={cn(
                                                "h-40 rounded-[2.5rem] flex flex-col items-center justify-center gap-2 cursor-pointer transition-all active:scale-95 shadow-sm border p-4 text-center",
                                                order.status === "Active"
                                                    ? "bg-white border-orange-200 text-orange-600 shadow-orange-50"
                                                    : "bg-orange-500 border-orange-400 text-white shadow-orange-100"
                                            )}
                                        >
                                            <Armchair size={24} />
                                            <span className="text-sm font-black italic">TABLE {order.tableId}</span>
                                            {order.customerName && (
                                                <span className={cn("text-[9px] font-black px-2 py-0.5 rounded-full truncate max-w-full", order.status === "Active" ? "bg-orange-100 text-orange-700" : "bg-orange-700 text-white")}>
                                                    {order.customerName}
                                                </span>
                                            )}
                                            <div className={cn(
                                                "px-3 py-1 rounded-full text-[8px] font-black uppercase tracking-widest mt-1",
                                                order.status === "Active" ? "bg-orange-500 text-white" : "bg-orange-600 text-white"
                                            )}>
                                                {order.status === "Active" ? `${order.items.length} Active` : "Available"}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {activeTab === "NameEntry" && (
                            <div className="p-8 space-y-8 animate-in zoom-in duration-300">
                                <div className="space-y-2 text-center">
                                    <div className="h-16 w-16 bg-blue-50 text-blue-600 rounded-3xl mx-auto flex items-center justify-center">
                                        <User size={32} />
                                    </div>
                                    <h2 className="text-2xl font-black text-gray-900 tracking-tight">Customer Info</h2>
                                    <p className="text-xs text-gray-400 font-bold uppercase tracking-wider">Table {selectedTable} • Optional Step</p>
                                </div>

                                <div className="space-y-4">
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-black uppercase tracking-widest text-black ml-1">Customer Name / Note</label>
                                        <input
                                            type="text"
                                            placeholder="E.g. Rahul / Guest 4"
                                            value={tempCustomerName}
                                            onChange={(e) => setTempCustomerName(e.target.value)}
                                            className="w-full bg-white border border-gray-100 rounded-2xl px-6 py-4 text-sm font-bold text-black shadow-sm focus:ring-2 focus:ring-orange-500 outline-none transition-all placeholder:text-gray-400 placeholder:font-normal"
                                        />
                                    </div>
                                    <button
                                        onClick={startOrderWithPossibleName}
                                        className="w-full py-5 bg-zinc-900 text-white rounded-2xl font-black text-sm flex items-center justify-center gap-3 shadow-xl active:scale-95 transition-all uppercase tracking-widest"
                                    >
                                        Open Menu <ArrowRight size={20} />
                                    </button>
                                </div>

                                <div className="pt-8 text-center">
                                    <p className="text-[10px] text-gray-300 font-bold italic">You can skip this if you don't need a name.</p>
                                </div>
                            </div>
                        )}

                        {activeTab === "Menu" && selectedTable && (
                            <div className="p-4 space-y-6 animate-in fade-in slide-in-from-right duration-300 pb-24">
                                {/* Active Order Summary for Continuous Ordering */}
                                <div className="bg-white border border-gray-100 rounded-3xl p-5 space-y-3 shadow-sm">
                                    <div className="flex justify-between items-center">
                                        <div className="flex flex-col">
                                            <span className="text-[10px] font-black text-orange-600 uppercase tracking-widest flex items-center gap-2">
                                                <History size={12} /> {tableOrders[selectedTable].status === "Empty" ? "NEW ORDER" : "ACTIVE ORDER"}
                                            </span>
                                            <span className="text-sm font-black text-gray-900 italic">
                                                {tableOrders[selectedTable].customerName || tempCustomerName || `Guest ${selectedTable}`}
                                            </span>
                                        </div>
                                        {tableOrders[selectedTable].status === "Active" && (
                                            <button
                                                onClick={(e) => { e.stopPropagation(); checkoutTable(selectedTable); }}
                                                className="text-[10px] font-black text-red-500 uppercase flex items-center gap-1 border border-red-50 px-3 py-2 rounded-xl bg-red-50"
                                            >
                                                <Receipt size={14} /> Checkout
                                            </button>
                                        )}
                                    </div>

                                    {tableOrders[selectedTable].items.length > 0 && (
                                        <div className="pt-2 border-t border-gray-50 flex justify-between font-black text-gray-600 text-[10px] uppercase tracking-wider">
                                            <span>TOTAL PAID</span>
                                            <span>₹{tableOrders[selectedTable].items.reduce((acc, i) => acc + i.price, 0)}</span>
                                        </div>
                                    )}
                                </div>

                                <div className="space-y-4">
                                    <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
                                        {["All", "Starters", "Main", "Breads", "Desserts"].map((cat) => (
                                            <div key={cat} className={cn(
                                                "px-4 py-2 rounded-full text-[10px] font-bold shrink-0 transition-colors border",
                                                cat === "All" ? "bg-orange-600 border-orange-600 text-white" : "bg-white border-gray-100 text-gray-500 shadow-sm"
                                            )}>
                                                {cat}
                                            </div>
                                        ))}
                                    </div>

                                    <div className="space-y-3">
                                        <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Add Items</p>
                                        {[
                                            { id: 201, name: "Paneer Tikka Masala", price: 240 },
                                            { id: 202, name: "Dal Tadka", price: 180 },
                                            { id: 203, name: "Garlic Naan", price: 60 },
                                            { id: 204, name: "Masala Papad", price: 45 }
                                        ].map((item) => (
                                            <div key={item.id} className="flex gap-3 bg-white p-4 rounded-[2rem] border border-gray-100 shadow-sm items-center transition-all active:scale-[0.98]">
                                                <div className="h-12 w-12 bg-orange-50 rounded-2xl flex items-center justify-center text-orange-600">
                                                    <UtensilsCrossed size={20} />
                                                </div>
                                                <div className="flex-1">
                                                    <h4 className="text-xs font-black text-gray-900 leading-tight">{item.name}</h4>
                                                    <p className="text-[10px] text-orange-600 font-black italic">₹{item.price}</p>
                                                </div>
                                                <button
                                                    onClick={() => addToCart(item)}
                                                    className="h-10 w-10 rounded-xl bg-orange-500 text-white flex items-center justify-center shadow-lg shadow-orange-100"
                                                >
                                                    <Plus size={20} />
                                                </button>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        )}

                        {activeTab === "Cart" && (
                            <div className="p-6 space-y-6 animate-in slide-in-from-bottom duration-300">
                                <div className="flex items-center gap-3">
                                    <ShoppingCart className="text-orange-600" size={24} />
                                    <h2 className="text-xl font-bold text-gray-900 italic">New Items Cart</h2>
                                </div>

                                <div className="space-y-3 bg-white p-5 rounded-3xl border border-gray-100 shadow-sm">
                                    {currentCart.length === 0 ? (
                                        <p className="text-center py-10 text-gray-400 font-bold text-sm">Cart is empty.<br />Add items to send to kitchen.</p>
                                    ) : (
                                        currentCart.map((item, idx) => (
                                            <div key={idx} className="flex justify-between items-center py-2 border-b border-gray-50 last:border-0">
                                                <div className="flex flex-col">
                                                    <span className="text-sm font-black text-gray-800">{item.name}</span>
                                                    <span className="text-[10px] font-bold text-orange-600">₹{item.price}</span>
                                                </div>
                                                <button
                                                    onClick={() => setCurrentCart(currentCart.filter((_, i) => i !== idx))}
                                                    className="p-2 text-gray-400 hover:text-red-500"
                                                >
                                                    <Trash2 size={16} />
                                                </button>
                                            </div>
                                        ))
                                    )}
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Bottom Nav / Cart Logic */}
                    <footer className="p-4 bg-white border-t border-gray-100 sticky bottom-0 z-20">
                        {activeTab === "Menu" ? (
                            <button
                                onClick={() => setActiveTab("Cart")}
                                disabled={currentCart.length === 0}
                                className={cn(
                                    "w-full py-4 bg-zinc-900 text-white font-black text-sm rounded-2xl flex items-center justify-center gap-3 transition-all",
                                    currentCart.length === 0 ? "opacity-30" : "active:scale-95 shadow-xl shadow-zinc-100"
                                )}
                            >
                                VIEW CART <span className="bg-orange-500 text-[10px] px-2 py-0.5 rounded-lg">{currentCart.length}</span>
                            </button>
                        ) : activeTab === "Cart" ? (
                            <button
                                onClick={sendToKitchen}
                                disabled={currentCart.length === 0}
                                className={cn(
                                    "w-full py-4 bg-orange-600 text-white font-black text-sm rounded-2xl flex items-center justify-center gap-3 transition-all",
                                    currentCart.length === 0 ? "opacity-30" : "active:scale-95 shadow-xl shadow-orange-100"
                                )}
                            >
                                SEND TO KITCHEN <CheckCircle size={20} />
                            </button>
                        ) : activeTab === "Tables" ? (
                            <div className="flex justify-around items-center h-12">
                                <div className="flex flex-col items-center gap-1 opacity-100">
                                    <Armchair size={18} className="text-orange-600" />
                                    <span className="text-[8px] font-black text-orange-600 uppercase tracking-widest">Tables</span>
                                </div>
                                <div className="flex flex-col items-center gap-1 opacity-30">
                                    <History size={18} />
                                    <span className="text-[8px] font-black uppercase tracking-widest">History</span>
                                </div>
                                <div className="flex flex-col items-center gap-1 opacity-30">
                                    <Smartphone size={18} />
                                    <span className="text-[8px] font-black uppercase tracking-widest">Sync</span>
                                </div>
                            </div>
                        ) : null}
                    </footer>
                </div>

                {/* Floating Back Link */}
                <div className="fixed bottom-10 flex gap-4">
                    <button
                        onClick={() => setView("portal")}
                        className="px-6 py-3 bg-white text-gray-900 font-bold rounded-full shadow-xl flex items-center gap-2 hover:bg-gray-50 transition-all border border-gray-100"
                    >
                        <ChevronLeft size={18} /> EXIT PREVIEW
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-[#F8FAFC] flex flex-col items-center justify-center p-6 font-sans">
            <div className="max-w-4xl w-full grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

                {/* Info Side */}
                <div className="space-y-8 text-center md:text-left">
                    <Link href="/" className="inline-flex items-center gap-2 text-orange-600 font-bold text-sm mb-4 hover:gap-3 transition-all">
                        <ChevronLeft size={18} /> BACK TO HOME
                    </Link>

                    <div className="space-y-4">
                        <span className="px-4 py-1.5 bg-blue-100 text-blue-700 text-[10px] font-black uppercase tracking-[0.2em] rounded-full">
                            PERSONALIZED SERVICE
                        </span>
                        <h1 className="text-5xl font-black text-gray-900 leading-tight">
                            Optional <span className="text-orange-600">Customer</span> Name
                        </h1>
                        <p className="text-gray-500 font-medium text-lg leading-relaxed">
                            Allow waiters to optionally enter a customer's name before taking the order. This helps in identifying tables easily in a busy hotel.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 flex flex-col items-center md:items-start text-center md:text-left gap-3">
                            <User className="text-blue-500" size={24} />
                            <h3 className="font-bold text-gray-900">Name Entry Modal</h3>
                            <p className="text-xs text-gray-400 font-bold uppercase tracking-wider">A clean, optional step after table selection.</p>
                        </div>
                        <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 flex flex-col items-center md:items-start text-center md:text-left gap-3">
                            <History className="text-orange-500" size={24} />
                            <h3 className="font-bold text-gray-900">Easy Identification</h3>
                            <p className="text-xs text-gray-400 font-bold uppercase tracking-wider">Names appear on table cards and kitchen tickets.</p>
                        </div>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-4 pt-4">
                        <button
                            onClick={() => setView("preview")}
                            className="flex-1 py-5 bg-orange-600 text-white font-black text-lg rounded-2xl hover:bg-orange-700 shadow-xl shadow-orange-100 active:scale-95 transition-all uppercase tracking-widest flex items-center justify-center gap-3"
                        >
                            Try Custom Name Flow <ChevronRight size={24} />
                        </button>
                        <button className="flex-1 py-5 bg-zinc-900 text-white font-black text-lg rounded-2xl hover:bg-black transition-all shadow-xl shadow-zinc-100 active:scale-95 flex items-center justify-center gap-3 uppercase tracking-widest">
                            Download APK <Download size={22} />
                        </button>
                    </div>
                </div>

                {/* Visual Mockup Side */}
                <div className="relative group perspective-1000 hidden md:block animate-in fade-in slide-in-from-right duration-700">
                    <div className="bg-white p-8 rounded-[3rem] shadow-2xl border border-gray-100 transform rotate-2 group-hover:rotate-0 transition-transform duration-500">
                        <div className="w-64 h-[500px] bg-[#F8FAFC] rounded-[2rem] overflow-hidden flex flex-col border border-gray-50 shadow-inner relative justify-center items-center p-8 text-center">
                            <div className="h-12 w-12 bg-blue-50 rounded-2xl flex items-center justify-center text-blue-600 mb-4">
                                <User size={24} />
                            </div>
                            <div className="h-2 w-1/2 bg-gray-100 rounded-full mb-2"></div>
                            <div className="h-10 w-full bg-white border border-gray-100 rounded-xl mb-4"></div>
                            <div className="h-10 w-full bg-zinc-900 rounded-xl"></div>
                        </div>
                    </div>
                </div>

            </div>

            <p className="mt-20 text-[10px] font-black uppercase text-gray-300 tracking-[0.4em]">Designed & Built for Suvarn Hotel</p>
        </div>
    );
}
