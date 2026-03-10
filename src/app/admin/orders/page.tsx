import React from "react";
import {
    History,
    Filter,
    CheckCircle2,
    Clock,
    AlertCircle
} from "lucide-react";
import { cn } from "@/lib/utils";

const orders = [
    { id: "#1024", table: "T-05", items: ["Paneer Tikka (1)", "Butter Naan (2)"], status: "Preparing", time: "5m ago", type: "Dining" },
    { id: "#1025", table: "T-08", items: ["Veg Biryani (2)", "Coke (2)"], status: "New", time: "1m ago", type: "Dining" },
    { id: "#1023", table: "T-12", items: ["Chicken Biryani (1)"], status: "Ready", time: "15m ago", type: "Takeaway" },
    { id: "#1022", table: "T-02", items: ["Dal Makhani (1)", "Roti (4)"], status: "Preparing", time: "10m ago", type: "Dining" },
];

export default function OrdersPage() {
    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">Live Order Monitor</h1>
                    <p className="text-gray-500 text-sm">Real-time view of kitchen and service status.</p>
                </div>
                <div className="flex gap-3">
                    <button className="flex items-center gap-2 px-4 py-2 border border-gray-200 rounded-xl bg-white text-gray-600 font-semibold hover:bg-gray-50 transition-all shadow-sm">
                        <Filter size={18} />
                        Filter
                    </button>
                    <button className="flex items-center gap-2 px-4 py-2 bg-gray-900 text-white rounded-xl font-semibold hover:bg-gray-800 transition-all shadow-md shadow-gray-200">
                        <History size={18} />
                        Past Logs
                    </button>
                </div>
            </div>

            {/* Order Status Tabs */}
            <div className="flex gap-4 border-b border-gray-100 pb-4">
                {["All Orders (12)", "New (2)", "Preparing (6)", "Ready (4)"].map((tab, i) => (
                    <button
                        key={tab}
                        className={`px-4 py-2 text-sm font-bold rounded-lg transition-all ${i === 0 ? "bg-orange-600 text-white shadow-md shadow-orange-100" : "text-gray-500 hover:bg-gray-100"
                            }`}
                    >
                        {tab}
                    </button>
                ))}
            </div>

            {/* Orders Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {orders.map((order) => (
                    <div key={order.id} className="bg-white rounded-2xl border border-gray-100 shadow-sm flex flex-col overflow-hidden hover:shadow-md transition-shadow">
                        <div className={`h-2 w-full ${order.status === "New" ? "bg-blue-500" :
                            order.status === "Preparing" ? "bg-orange-500" : "bg-green-500"
                            }`}></div>
                        <div className="p-5 flex-1">
                            <div className="flex justify-between items-start mb-4">
                                <div>
                                    <h3 className="font-bold text-gray-900">{order.id} • {order.table}</h3>
                                    <span className="text-[10px] uppercase tracking-wider font-bold text-gray-400 font-mono">
                                        {order.type} • {order.time}
                                    </span>
                                </div>
                                <div className={`${order.status === "New" ? "text-blue-600 bg-blue-50" :
                                    order.status === "Preparing" ? "text-orange-600 bg-orange-50" : "text-green-600 bg-green-50"
                                    } p-2 rounded-lg`}>
                                    {order.status === "New" ? <AlertCircle size={20} /> :
                                        order.status === "Preparing" ? <Clock size={20} /> : <CheckCircle2 size={20} />}
                                </div>
                            </div>

                            <div className="space-y-2 mb-6">
                                {order.items.map((item, idx) => (
                                    <p key={idx} className="text-sm text-gray-700 flex justify-between">
                                        <span className="font-medium">{item}</span>
                                    </p>
                                ))}
                            </div>

                            <div className="flex gap-2">
                                <button className="flex-1 py-2 text-xs font-bold bg-gray-50 text-gray-600 rounded-lg hover:bg-gray-100 transition-all border border-gray-100">
                                    Cancel
                                </button>
                                <button className={`flex-1 py-2 text-xs font-bold rounded-lg text-white shadow-sm transition-all ${order.status === "New" ? "bg-blue-600 hover:bg-blue-700" :
                                    order.status === "Preparing" ? "bg-green-600 hover:bg-green-700" : "bg-orange-600 hover:bg-orange-700"
                                    }`}>
                                    {order.status === "New" ? "Accept" :
                                        order.status === "Preparing" ? "Mark Ready" : "Settle Bill"}
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
