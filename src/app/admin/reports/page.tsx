import React from "react";
import {
    Download,
    Calendar,
    ArrowUpRight,
    TrendingUp,
    PieChart,
    FileText
} from "lucide-react";
import { cn } from "@/lib/utils";

const recentTransactions = [
    { id: "TXN-8821", date: "Mar 15, 2024", table: "T-05", amount: "₹892.50", method: "UPI", status: "Completed" },
    { id: "TXN-8820", date: "Mar 15, 2024", table: "T-12", amount: "₹1,260.00", method: "Card", status: "Completed" },
    { id: "TXN-8819", date: "Mar 15, 2024", table: "T-02", amount: "₹472.50", method: "Cash", status: "Refunded" },
    { id: "TXN-8818", date: "Mar 14, 2024", table: "T-08", amount: "₹1,029.00", method: "UPI", status: "Completed" },
];

export default function ReportsPage() {
    return (
        <div className="space-y-8 animate-in fade-in duration-500 pb-10">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">Sales & Analysis Reports</h1>
                    <p className="text-gray-500 text-sm">Track your revenue, popular items and business growth.</p>
                </div>
                <div className="flex gap-3">
                    <button className="flex items-center gap-2 px-4 py-2 border border-blue-200 bg-blue-50 text-blue-600 font-bold rounded-xl hover:bg-blue-100 transition-all">
                        <Calendar size={18} />
                        Mar 01 - Mar 15
                    </button>
                    <button className="flex items-center gap-2 px-6 py-2 bg-gray-900 text-white font-bold rounded-xl hover:bg-gray-800 shadow-md transition-all">
                        <Download size={18} />
                        Export Excel
                    </button>
                </div>
            </div>

            {/* Analytics Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm relative overflow-hidden group">
                    <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
                        <TrendingUp size={80} />
                    </div>
                    <p className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-2">Monthly Revenue</p>
                    <h2 className="text-4xl font-black text-gray-900 mb-4">₹12.4L</h2>
                    <div className="flex items-center gap-2 text-green-600 font-bold text-sm">
                        <span className="bg-green-100 px-2 py-0.5 rounded-md leading-none">+18%</span>
                        <span>vs last month</span>
                    </div>
                </div>

                <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm relative overflow-hidden group">
                    <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
                        <PieChart size={80} />
                    </div>
                    <p className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-2">Avg. Bill Value</p>
                    <h2 className="text-4xl font-black text-gray-900 mb-4">₹842</h2>
                    <div className="flex items-center gap-2 text-orange-600 font-bold text-sm">
                        <span className="bg-orange-100 px-2 py-0.5 rounded-md leading-none">+₹45</span>
                        <span>per guest</span>
                    </div>
                </div>

                <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm relative overflow-hidden group">
                    <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
                        <FileText size={80} />
                    </div>
                    <p className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-2">Tax Collected</p>
                    <h2 className="text-4xl font-black text-gray-900 mb-4">₹62,100</h2>
                    <div className="flex items-center gap-2 text-blue-600 font-bold text-sm">
                        <span>GST Filing Ready</span>
                        <ArrowUpRight size={14} />
                    </div>
                </div>
            </div>

            {/* Transaction History */}
            <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden flex flex-col">
                <div className="p-6 border-b border-gray-50 flex items-center justify-between">
                    <h3 className="font-bold text-gray-900">Transaction History</h3>
                </div>

                <table className="w-full text-left">
                    <thead>
                        <tr className="bg-gray-50/50 text-gray-400 text-[10px] uppercase font-bold tracking-wider">
                            <th className="px-8 py-5">Transaction ID</th>
                            <th className="px-8 py-5">Date</th>
                            <th className="px-8 py-5">Table</th>
                            <th className="px-8 py-5">Method</th>
                            <th className="px-8 py-5 text-right">Amount</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-50 text-sm">
                        {recentTransactions.map((txn) => (
                            <tr key={txn.id} className="hover:bg-gray-50/50 transition-colors">
                                <td className="px-8 py-5 font-bold text-gray-800">{txn.id}</td>
                                <td className="px-8 py-5 text-gray-500 font-medium">{txn.date}</td>
                                <td className="px-8 py-5">
                                    <span className="bg-gray-100 px-3 py-1 rounded-lg text-xs font-bold text-gray-600">{txn.table}</span>
                                </td>
                                <td className="px-8 py-5">
                                    <div className="flex items-center gap-2 font-bold text-gray-700">
                                        <div className="h-2 w-2 rounded-full bg-blue-500"></div>
                                        {txn.method}
                                    </div>
                                </td>
                                <td className="px-8 py-5 text-right font-black text-gray-900">{txn.amount}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
