import React from "react";
import {
    Plus,
    Trash2,
    Map,
    Users,
    CheckCircle2,
    Ban,
    MoreHorizontal
} from "lucide-react";
import { cn } from "@/lib/utils";

const tables = [
    { id: "T-01", capacity: 2, status: "Available", zone: "Inside" },
    { id: "T-02", capacity: 4, status: "Occupied", zone: "Inside" },
    { id: "T-03", capacity: 2, status: "Available", zone: "Inside" },
    { id: "T-04", capacity: 6, status: "Reserved", zone: "Private Room" },
    { id: "T-05", capacity: 4, status: "Occupied", zone: "Outside" },
    { id: "T-06", capacity: 8, status: "Available", zone: "Outside" },
    { id: "T-07", capacity: 2, status: "Cleaning", zone: "Inside" },
    { id: "T-08", capacity: 4, status: "Available", zone: "Inside" },
];

export default function TablesPage() {
    return (
        <div className="space-y-6 animate-in slide-in-from-right-4 duration-500">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">Table & Room Management</h1>
                    <p className="text-gray-500 text-sm">Organize seating and room service locations.</p>
                </div>
                <div className="flex gap-3">
                    <button className="flex items-center gap-2 px-4 py-2 border border-gray-200 rounded-xl bg-white text-gray-600 font-semibold hover:bg-gray-50 transition-all">
                        <Map size={18} />
                        Zone Layout
                    </button>
                    <button className="flex items-center gap-2 px-6 py-2 bg-orange-600 text-white font-bold rounded-xl hover:bg-orange-700 shadow-md shadow-orange-100 transition-all">
                        <Plus size={20} />
                        Add Table
                    </button>
                </div>
            </div>

            {/* Zone Filters */}
            <div className="flex gap-3 overflow-x-auto pb-2">
                {["All Zones", "Inside Dining", "Outside Garden", "Private Rooms", "Bar Area"].map((zone, i) => (
                    <button
                        key={zone}
                        className={`px-4 py-2 text-xs font-bold rounded-lg border transition-all ${i === 0 ? "bg-gray-900 text-white border-gray-900" : "bg-white text-gray-500 border-gray-100 hover:border-gray-300"
                            }`}
                    >
                        {zone}
                    </button>
                ))}
            </div>

            {/* Tables Grid */}
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-6">
                {tables.map((table) => (
                    <div key={table.id} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 hover:border-orange-200 transition-all cursor-pointer group">
                        <div className="flex justify-between items-start mb-4">
                            <span className="text-lg font-bold text-gray-900">{table.id}</span>
                            <button className="text-gray-300 hover:text-gray-600 transition-colors">
                                <MoreHorizontal size={18} />
                            </button>
                        </div>

                        <div className="flex items-center gap-2 text-gray-400 mb-6">
                            <Users size={14} />
                            <span className="text-xs font-medium">Seats {table.capacity}</span>
                        </div>

                        <div className="flex flex-col gap-3">
                            <span className={`text-[10px] font-bold uppercase tracking-widest text-center py-1 rounded-md ${table.status === "Available" ? "bg-green-100 text-green-600" :
                                table.status === "Occupied" ? "bg-orange-100 text-orange-600" :
                                    table.status === "Reserved" ? "bg-blue-100 text-blue-600" : "bg-gray-100 text-gray-400"
                                }`}>
                                {table.status}
                            </span>
                            <div className="flex justify-between mt-2 pt-3 border-t border-gray-50 opacity-0 group-hover:opacity-100 transition-opacity">
                                <button className="text-gray-400 hover:text-orange-500 transition-colors">
                                    <CheckCircle2 size={16} />
                                </button>
                                <button className="text-gray-400 hover:text-red-500 transition-colors">
                                    <Ban size={16} />
                                </button>
                                <button className="text-gray-400 hover:text-gray-600 transition-colors">
                                    <Trash2 size={16} />
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Capacity Info */}
            <div className="bg-orange-50 border border-orange-100 rounded-2xl p-6 flex flex-col md:flex-row gap-6 md:items-center justify-between">
                <div className="flex items-center gap-4">
                    <div className="h-12 w-12 rounded-full bg-orange-100 flex items-center justify-center text-orange-600">
                        <Users size={24} />
                    </div>
                    <div>
                        <h4 className="font-bold text-gray-900">Seating Capacity Summary</h4>
                        <p className="text-sm text-gray-500">Currently serving 18 guests across 12 active tables.</p>
                    </div>
                </div>
                <div className="flex gap-8">
                    <div className="text-center">
                        <p className="text-xs text-gray-400 font-bold uppercase tracking-wider">Total Seats</p>
                        <p className="text-xl font-black text-gray-900">120</p>
                    </div>
                    <div className="text-center text-green-600">
                        <p className="text-xs text-gray-400 font-bold uppercase tracking-wider">Available</p>
                        <p className="text-xl font-black">64</p>
                    </div>
                    <div className="text-center text-orange-600">
                        <p className="text-xs text-gray-400 font-bold uppercase tracking-wider">Occupied</p>
                        <p className="text-xl font-black">32</p>
                    </div>
                </div>
            </div>
        </div>
    );
}
