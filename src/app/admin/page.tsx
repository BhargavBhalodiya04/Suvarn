import React from "react";
import {
    TrendingUp,
    Users,
    ShoppingBag,
    Clock,
    ArrowUpRight,
    ChevronRight
} from "lucide-react";
import { cn } from "@/lib/utils";

const stats = [
    { label: "Today's Revenue", value: "₹45,280", icon: TrendingUp, color: "text-green-600", bg: "bg-green-100" },
    { label: "Active Tables", value: "12 / 20", icon: Users, color: "text-blue-600", bg: "bg-blue-100" },
    { label: "Total Orders", value: "84", icon: ShoppingBag, color: "text-orange-600", bg: "bg-orange-100" },
    { label: "Avg. Prep Time", value: "18 min", icon: Clock, color: "text-purple-600", bg: "bg-purple-100" },
];

const recentOrders = [
    { id: "#ORD-1024", table: "T-05", items: "Paneer Tikka, Butter Naan", total: "₹850", status: "Preparing", time: "5m ago" },
    { id: "#ORD-1023", table: "T-12", items: "Chicken Biryani, Coke", total: "₹1,200", status: "Ready", time: "12m ago" },
    { id: "#ORD-1022", table: "T-02", items: "Dal Makhani, Roti", total: "₹450", status: "Served", time: "25m ago" },
    { id: "#ORD-1021", table: "T-08", items: "Veg Platter, Lemonade", total: "₹980", status: "Served", time: "40m ago" },
];

export default function AdminDashboard() {
    return (
        <div className="space-y-8 animate-in fade-in duration-500">
            {/* Welcome Section */}
            <div>
                <h1 className="text-2xl font-bold font-sans text-gray-900">Good Morning, Bhargav!</h1>
                <p className="text-gray-500 text-sm">Here's what's happening at Suvarn Hotel today.</p>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {stats.map((stat) => (
                    <div key={stat.label} className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow duration-200">
                        <div className="flex justify-between items-start mb-4">
                            <div className={`${stat.bg} ${stat.color} p-3 rounded-xl`}>
                                <stat.icon size={22} />
                            </div>
                            <span className="flex items-center text-xs font-semibold text-green-600 bg-green-50 px-2 py-1 rounded-full">
                                +12% <ArrowUpRight size={12} className="ml-1" />
                            </span>
                        </div>
                        <p className="text-sm font-medium text-gray-500">{stat.label}</p>
                        <h3 className="text-2xl font-bold text-gray-900 mt-1">{stat.value}</h3>
                    </div>
                ))}
            </div>

            {/* Main Content Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

                {/* Recent Orders Table */}
                <div className="lg:col-span-2 bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
                    <div className="p-6 border-b border-gray-50 flex items-center justify-between">
                        <h3 className="font-bold text-gray-900">Live Orders</h3>
                        <button className="text-orange-600 text-sm font-semibold flex items-center hover:underline">
                            View All <ChevronRight size={16} className="ml-1" />
                        </button>
                    </div>
                    <div className="overflow-x-auto">
                        <table className="w-full text-left">
                            <thead>
                                <tr className="bg-gray-50/50 text-gray-500 text-xs uppercase tracking-wider font-semibold">
                                    <th className="px-6 py-4">Order ID</th>
                                    <th className="px-6 py-4">Table</th>
                                    <th className="px-6 py-4">Items</th>
                                    <th className="px-6 py-4">Status</th>
                                    <th className="px-6 py-4 text-right">Total</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-50">
                                {recentOrders.map((order) => (
                                    <tr key={order.id} className="hover:bg-gray-50/50 transition-colors">
                                        <td className="px-6 py-4 text-sm font-medium text-gray-900">{order.id}</td>
                                        <td className="px-6 py-4 text-sm text-gray-600">
                                            <span className="px-2 py-1 bg-gray-100 rounded-md font-mono text-xs">{order.table}</span>
                                        </td>
                                        <td className="px-6 py-4 text-sm text-gray-500 truncate max-w-[150px]">{order.items}</td>
                                        <td className="px-6 py-4">
                                            <span className={cn(
                                                "px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider",
                                                order.status === "Preparing" ? "bg-orange-100 text-orange-600" :
                                                    order.status === "Ready" ? "bg-green-100 text-green-600" : "bg-gray-100 text-gray-500"
                                            )}>
                                                {order.status}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 text-sm font-bold text-gray-900 text-right">{order.total}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* Popular Items / Top Selling */}
                <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 flex flex-col">
                    <h3 className="font-bold text-gray-900 mb-6">Top Selling Dishes</h3>
                    <div className="space-y-6 flex-1">
                        {[
                            { name: "Paneer Tikka Masala", sales: 42, growth: "↑ 5%", color: "bg-orange-500" },
                            { name: "Butter Chicken", sales: 38, growth: "↑ 8%", color: "bg-red-500" },
                            { name: "Dal Makhani Special", sales: 35, growth: "↓ 2%", color: "bg-yellow-600" },
                            { name: "Veg Hyderabadi Biryani", sales: 31, growth: "↑ 12%", color: "bg-green-600" },
                        ].map((item) => (
                            <div key={item.name} className="flex flex-col gap-2">
                                <div className="flex justify-between text-sm font-medium">
                                    <span className="text-gray-700">{item.name}</span>
                                    <span className="text-gray-400">{item.sales} served</span>
                                </div>
                                <div className="h-2 w-full bg-gray-100 rounded-full overflow-hidden">
                                    <div className={`h-full ${item.color} rounded-full`} style={{ width: `${(item.sales / 50) * 100}%` }}></div>
                                </div>
                            </div>
                        ))}
                    </div>
                    <button className="mt-8 py-3 w-full bg-gray-50 text-gray-600 text-sm font-bold rounded-xl hover:bg-gray-100 transition-colors">
                        Analyze Complete Sales
                    </button>
                </div>

            </div>
        </div>
    );
}
