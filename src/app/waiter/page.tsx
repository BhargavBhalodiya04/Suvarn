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
    ArrowRight,
    ClipboardCheck,
    Edit2,
    Settings2,
    Check
} from "lucide-react";
import { cn } from "@/lib/utils";
import Link from "next/link";

interface OrderItem {
    id: number;
    name: string;
    price: number;
    instruction?: string;
}

interface TableOrder {
    tableId: string;
    customerName?: string;
    items: OrderItem[];
    status: "Active" | "Empty";
}

export default function WaiterPortal() {
    const [view, setView] = useState<"portal" | "preview">("portal");
    const [activeTab, setActiveTab] = useState<"Login" | "Tables" | "Menu" | "Cart" | "NameEntry" | "Verify">("Login");
    const [selectedTable, setSelectedTable] = useState<string | null>(null);
    const [tempCustomerName, setTempCustomerName] = useState("");

    // Customization Dialog State
    const [itemToCustomize, setItemToCustomize] = useState<OrderItem | null>(null);
    const [selectedPref, setSelectedPref] = useState<string>("Normal");
    const [customNote, setCustomNote] = useState("");

    // Local state to simulate database orders
    const [tableOrders, setTableOrders] = useState<Record<string, TableOrder>>({
        "1": { tableId: "1", items: [], status: "Empty" },
        "2": { tableId: "2", customerName: "Mr. Sharma", items: [{ id: 101, name: "Paneer Tikka", price: 240, instruction: "Medium Spicy" }, { id: 102, name: "Butter Naan", price: 40 }], status: "Active" },
        "3": { tableId: "3", items: [], status: "Empty" },
        "4": { tableId: "4", items: [], status: "Empty" },
        "5": { tableId: "5", customerName: "Family 4", items: [{ id: 103, name: "Dal Makhani", price: 220, instruction: "Jain" }], status: "Active" },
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

    const handleAddToCartClick = (item: OrderItem) => {
        setItemToCustomize(item);
        setSelectedPref("Normal");
        setCustomNote("");
    };

    const finalizeAddToCart = () => {
        if (!itemToCustomize) return;

        let instruction = selectedPref !== "Normal" ? selectedPref : "";
        if (customNote.trim()) {
            instruction = instruction ? `${instruction} (${customNote.trim()})` : customNote.trim();
        }

        setCurrentCart([...currentCart, { ...itemToCustomize, instruction: instruction || undefined }]);
        setItemToCustomize(null);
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
                                    else if (activeTab === "Verify") setActiveTab("Cart");
                                    else if (activeTab === "Menu") { setActiveTab("Tables"); setSelectedTable(null); }
                                    else setView("portal");
                                }}
                                className="p-1 hover:bg-gray-100 rounded-full transition-colors text-gray-400 hover:text-orange-600"
                            >
                                <ChevronLeft size={20} />
                            </button>
                            <h1 className="text-xs font-black tracking-tight text-gray-900 uppercase">
                                {activeTab === "Login" ? "Secure Access" :
                                    activeTab === "Tables" ? "Select Table" :
                                        activeTab === "NameEntry" ? "Customer Details" :
                                            activeTab === "Menu" ? `Table ${selectedTable} - Serving` :
                                                activeTab === "Verify" ? "Verify Order" : "Review Cart"}
                            </h1>
                        </div>
                        <div className="h-8 w-8 rounded-full bg-orange-50 text-orange-600 flex items-center justify-center">
                            <Smartphone size={16} />
                        </div>
                    </header>

                    {/* App Content */}
                    <div className="flex-1 overflow-y-auto bg-[#F8FAFC]">
                        {activeTab === "Login" && (
                            <div className="flex flex-col h-full animate-in fade-in duration-500">
                                <div className="h-2/5 bg-zinc-900 w-full flex flex-col items-center justify-center p-8 rounded-b-[3rem] shadow-xl">
                                    <div className="h-16 w-16 bg-orange-500/10 rounded-full flex items-center justify-center mb-4">
                                        <Armchair size={32} className="text-orange-500" />
                                    </div>
                                    <h2 className="text-2xl font-black text-white tracking-[0.2em]">SUVARN</h2>
                                    <p className="text-[8px] font-black text-orange-500 uppercase tracking-[0.3em] mt-1">Waiter Terminal</p>
                                </div>

                                <div className="p-8 flex-1 space-y-6 flex flex-col justify-center">
                                    <div className="space-y-1">
                                        <h3 className="text-xl font-black text-gray-900 italic">Welcome Back</h3>
                                        <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">Please login to start service</p>
                                    </div>

                                    <div className="space-y-4 pt-4">
                                        <div className="space-y-2">
                                            <label className="text-[9px] font-black text-gray-900 uppercase tracking-widest ml-1">Waiter ID</label>
                                            <div className="relative">
                                                <User className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
                                                <input
                                                    type="text"
                                                    placeholder="e.g. W-101"
                                                    className="w-full bg-white border border-gray-100 rounded-2xl pl-12 pr-6 py-4 text-xs font-bold shadow-sm outline-none focus:ring-2 focus:ring-orange-500 transition-all"
                                                />
                                            </div>
                                        </div>

                                        <div className="space-y-2">
                                            <label className="text-[9px] font-black text-gray-900 uppercase tracking-widest ml-1">Password</label>
                                            <div className="relative">
                                                <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
                                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="18" height="11" x="3" y="11" rx="2" ry="2" /><path d="M7 11V7a5 5 0 0 1 10 0v4" /></svg>
                                                </div>
                                                <input
                                                    type="password"
                                                    placeholder="admin123"
                                                    className="w-full bg-white border border-gray-100 rounded-2xl pl-12 pr-6 py-4 text-xs font-bold shadow-sm outline-none focus:ring-2 focus:ring-orange-500 transition-all"
                                                />
                                            </div>
                                        </div>

                                        <button
                                            onClick={() => setActiveTab("Tables")}
                                            className="w-full py-5 bg-orange-600 text-white font-black text-xs rounded-2xl shadow-xl shadow-orange-100 active:scale-95 transition-all uppercase tracking-widest"
                                        >
                                            Secure Login
                                        </button>
                                    </div>
                                </div>
                            </div>
                        )}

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
                            <div className="p-4 space-y-6 animate-in fade-in slide-in-from-right duration-300 pb-24 relative min-h-full">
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
                                                    onClick={() => handleAddToCartClick(item)}
                                                    className="h-10 w-10 rounded-xl bg-orange-500 text-white flex items-center justify-center shadow-lg shadow-orange-100"
                                                >
                                                    <Plus size={20} />
                                                </button>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                {/* Customization Dialog Local Mockup */}
                                {itemToCustomize && (
                                    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-end animate-in fade-in duration-300">
                                        <div className="bg-white w-full rounded-t-[3rem] p-8 space-y-6 animate-in slide-in-from-bottom duration-500 max-w-[380px] mx-auto">
                                            <div className="space-y-1">
                                                <span className="text-[10px] font-black text-orange-600 uppercase tracking-widest">Preferences</span>
                                                <h3 className="text-xl font-black text-gray-900 italic uppercase">{itemToCustomize.name}</h3>
                                            </div>

                                            <div className="space-y-3">
                                                <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Quick Tags</p>
                                                <div className="flex flex-wrap gap-2">
                                                    {["Normal", "Extra Spicy", "Medium", "Non-Spicy", "Jain", "No Onion"].map((tag) => (
                                                        <button
                                                            key={tag}
                                                            onClick={() => setSelectedPref(tag)}
                                                            className={cn(
                                                                "px-4 py-2 border rounded-xl text-[10px] font-black uppercase tracking-wider transition-all",
                                                                selectedPref === tag ? "bg-orange-600 border-orange-600 text-white shadow-lg shadow-orange-100" : "bg-gray-50 border-gray-100 text-gray-500 hover:border-orange-200"
                                                            )}
                                                        >
                                                            {tag}
                                                        </button>
                                                    ))}
                                                </div>
                                            </div>

                                            <div className="space-y-3">
                                                <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Custom Note</p>
                                                <input
                                                    type="text"
                                                    placeholder="e.g. Less oil, more butter"
                                                    value={customNote}
                                                    onChange={(e) => setCustomNote(e.target.value)}
                                                    className="w-full bg-gray-50 border border-gray-100 rounded-2xl px-6 py-4 text-xs font-bold shadow-inner outline-none focus:ring-2 focus:ring-orange-500 transition-all"
                                                />
                                            </div>

                                            <div className="flex gap-4 pt-4">
                                                <button
                                                    onClick={() => setItemToCustomize(null)}
                                                    className="flex-1 py-4 bg-gray-100 text-gray-500 font-black text-xs rounded-2xl uppercase tracking-widest hover:bg-gray-200 transition-all"
                                                >
                                                    Cancel
                                                </button>
                                                <button
                                                    onClick={finalizeAddToCart}
                                                    className="flex-[2] py-4 bg-orange-600 text-white font-black text-xs rounded-2xl shadow-xl shadow-orange-100 uppercase tracking-widest flex items-center justify-center gap-2 active:scale-95 transition-all"
                                                >
                                                    Add Item <Check size={18} />
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                )}
                            </div>
                        )}

                        {activeTab === "Cart" && (
                            <div className="p-6 space-y-6 animate-in slide-in-from-bottom duration-300 pb-24 h-full flex flex-col">
                                <div className="flex items-center gap-3">
                                    <ShoppingCart className="text-orange-600" size={24} />
                                    <h2 className="text-xl font-bold text-gray-900 italic">Review Items</h2>
                                </div>

                                <div className="space-y-3 bg-white p-5 rounded-3xl border border-gray-100 shadow-sm flex-1 overflow-y-auto">
                                    {currentCart.length === 0 ? (
                                        <p className="text-center py-10 text-gray-400 font-bold text-sm">Cart is empty.<br />Add items to verify.</p>
                                    ) : (
                                        currentCart.map((item, idx) => (
                                            <div key={idx} className="flex justify-between items-start py-3 border-b border-gray-50 last:border-0 gap-4">
                                                <div className="flex flex-col flex-1">
                                                    <span className="text-sm font-black text-gray-800">{item.name}</span>
                                                    {item.instruction && (
                                                        <span className="text-[9px] font-black text-orange-500 uppercase tracking-tighter bg-orange-50 px-2 py-0.5 rounded mt-1 inline-block w-fit">
                                                            {item.instruction}
                                                        </span>
                                                    )}
                                                    <span className="text-[10px] font-bold text-orange-600 mt-1">₹{item.price}</span>
                                                </div>
                                                <button
                                                    onClick={() => setCurrentCart(currentCart.filter((_, i) => i !== idx))}
                                                    className="p-2 text-gray-400 hover:text-red-500 transition-colors"
                                                >
                                                    <Trash2 size={16} />
                                                </button>
                                            </div>
                                        ))
                                    )}
                                </div>
                            </div>
                        )}

                        {activeTab === "Verify" && (
                            <div className="p-8 space-y-8 animate-in zoom-in duration-500 h-full flex flex-col justify-center">
                                <div className="bg-orange-600 p-8 rounded-[3rem] shadow-2xl shadow-orange-200 text-center space-y-6">
                                    <div className="h-20 w-20 bg-white/20 rounded-[2rem] mx-auto flex items-center justify-center text-white">
                                        <ClipboardCheck size={40} />
                                    </div>
                                    <div className="space-y-2">
                                        <h2 className="text-2xl font-black text-white italic tracking-tight">Verify Order</h2>
                                        <p className="text-[10px] text-white/70 font-black uppercase tracking-[0.2em]">Double check before KOT</p>
                                    </div>

                                    <div className="bg-white/10 rounded-3xl p-6 text-left space-y-4 max-h-[300px] overflow-y-auto scrollbar-hide">
                                        <div className="space-y-2">
                                            {currentCart.map((item, idx) => (
                                                <div key={idx} className="flex justify-between items-start text-white/90">
                                                    <div className="flex flex-col">
                                                        <span className="text-[11px] font-black">{item.name}</span>
                                                        {item.instruction && <span className="text-[8px] font-bold text-white/50 italic uppercase">{item.instruction}</span>}
                                                    </div>
                                                    <span className="text-[11px] font-black italic">₹{item.price}</span>
                                                </div>
                                            ))}
                                        </div>
                                        <div className="border-t border-white/10 pt-4 flex justify-between items-center">
                                            <span className="text-[10px] font-black text-white/60 uppercase">Total Items: {currentCart.length}</span>
                                            <span className="text-xl font-black text-white italic">₹{currentCart.reduce((acc, i) => acc + i.price, 0)}</span>
                                        </div>
                                    </div>

                                    <div className="pt-4 space-y-3">
                                        <button
                                            onClick={sendToKitchen}
                                            className="w-full py-5 bg-white text-orange-600 font-black text-sm rounded-2xl shadow-xl active:scale-95 transition-all uppercase tracking-widest flex items-center justify-center gap-3"
                                        >
                                            CONFIRM & SEND <CheckCircle2 size={20} />
                                        </button>
                                        <button
                                            onClick={() => setActiveTab("Cart")}
                                            className="w-full py-4 bg-transparent border-2 border-white/20 text-white font-black text-[10px] rounded-2xl active:scale-95 transition-all uppercase tracking-widest flex items-center justify-center gap-3"
                                        >
                                            <Edit2 size={14} /> EDIT ITEMS
                                        </button>
                                    </div>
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
                                onClick={() => setActiveTab("Verify")}
                                disabled={currentCart.length === 0}
                                className={cn(
                                    "w-full py-4 bg-orange-600 text-white font-black text-sm rounded-2xl flex items-center justify-center gap-3 transition-all",
                                    currentCart.length === 0 ? "opacity-30" : "active:scale-95 shadow-xl shadow-orange-100"
                                )}
                            >
                                NEXT: VERIFY <ChevronRight size={20} />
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
                        <span className="px-4 py-1.5 bg-orange-100 text-orange-700 text-[10px] font-black uppercase tracking-[0.2em] rounded-full">
                            ITEM CUSTOMIZATION
                        </span>
                        <h1 className="text-5xl font-black text-gray-900 leading-tight">
                            Dal Tadka, <span className="text-orange-600 text-italic">Jain Style?</span>
                        </h1>
                        <p className="text-gray-500 font-medium text-lg leading-relaxed">
                            Waiters can now add specific instructions like "Extra Spicy", "Jain", or "No Onion" to any dish with a single tap.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 flex flex-col items-center md:items-start text-center md:text-left gap-3">
                            <Settings2 className="text-orange-600" size={24} />
                            <h3 className="font-bold text-gray-900">Quick Tags</h3>
                            <p className="text-xs text-gray-400 font-bold uppercase tracking-wider">Fast-access buttons for spicy, mild, and dietary preferences.</p>
                        </div>
                        <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 flex flex-col items-center md:items-start text-center md:text-left gap-3">
                            <Edit2 className="text-orange-600" size={24} />
                            <h3 className="font-bold text-gray-900">Custom Notes</h3>
                            <p className="text-xs text-gray-400 font-bold uppercase tracking-wider">Type specific kitchen instructions for any item.</p>
                        </div>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-4 pt-4">
                        <button
                            onClick={() => setView("preview")}
                            className="flex-1 py-5 bg-orange-600 text-white font-black text-lg rounded-2xl hover:bg-orange-700 shadow-xl shadow-orange-100 active:scale-95 transition-all uppercase tracking-widest flex items-center justify-center gap-3"
                        >
                            Try Customizations <ChevronRight size={24} />
                        </button>
                        <button className="flex-1 py-5 bg-zinc-900 text-white font-black text-lg rounded-2xl hover:bg-black transition-all shadow-xl shadow-zinc-100 active:scale-95 flex items-center justify-center gap-3 uppercase tracking-widest">
                            Download APK <Download size={22} />
                        </button>
                    </div>
                </div>

                {/* Visual Mockup Side */}
                <div className="relative group perspective-1000 hidden md:block animate-in fade-in slide-in-from-right duration-700">
                    <div className="bg-white p-8 rounded-[3rem] shadow-2xl border border-gray-100 transform rotate-2 group-hover:rotate-0 transition-transform duration-500">
                        <div className="w-64 h-[500px] bg-white rounded-[2rem] overflow-hidden flex flex-col border border-gray-50 shadow-inner relative p-4 space-y-4">
                            <div className="bg-orange-600 rounded-2xl p-4 text-white text-center space-y-2">
                                <Settings2 size={24} className="mx-auto" />
                                <div className="h-1.5 w-1/2 bg-white/30 rounded-full mx-auto"></div>
                            </div>
                            <div className="flex flex-wrap gap-2">
                                {[1, 2, 3, 4].map(i => <div key={i} className="h-6 w-12 bg-gray-100 rounded-lg"></div>)}
                            </div>
                            <div className="h-10 w-full bg-gray-50 rounded-xl border border-gray-100"></div>
                            <div className="h-8 w-full bg-orange-500 rounded-xl mt-auto"></div>
                        </div>
                    </div>
                </div>

            </div>

            <p className="mt-20 text-[10px] font-black uppercase text-gray-300 tracking-[0.4em]">Designed & Built for Suvarn Hotel</p>
        </div>
    );
}
