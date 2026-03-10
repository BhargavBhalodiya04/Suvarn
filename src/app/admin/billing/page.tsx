import React from "react";
import {
    Search,
    Printer,
    CreditCard,
    Banknote,
    Receipt,
    Plus,
    Trash2
} from "lucide-react";

const activeOrders = [
    { table: "T-05", customer: "Walk-in Guest", items: 4, total: 850, time: "15m" },
    { table: "T-12", customer: "Room 102", items: 2, total: 1200, time: "22m" },
    { table: "T-02", customer: "Walk-in Guest", items: 3, total: 450, time: "30m" },
];

export default function BillingPage() {
    return (
        <div className="space-y-6 animate-in slide-in-from-bottom-4 duration-500">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">Billing & Settlement</h1>
                    <p className="text-gray-500 text-sm">Select a table to generate the final receipt.</p>
                </div>
                <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                    <input
                        type="text"
                        placeholder="Search Table or Order..."
                        className="pl-10 pr-4 py-2 border border-gray-200 rounded-xl bg-white focus:ring-2 focus:ring-orange-500 focus:outline-none transition-all w-64"
                    />
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

                {/* Active Tables List */}
                <div className="lg:col-span-1 space-y-4">
                    <h3 className="font-bold text-gray-700 px-1">Active Tables</h3>
                    {activeOrders.map((order) => (
                        <div key={order.table} className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm hover:border-orange-200 cursor-pointer transition-all group active:scale-95">
                            <div className="flex justify-between items-start mb-2">
                                <span className="text-lg font-bold text-gray-800 bg-gray-50 px-3 py-1 rounded-lg border border-gray-100">{order.table}</span>
                                <span className="text-xs text-gray-400">{order.time} active</span>
                            </div>
                            <p className="text-sm font-medium text-gray-900">{order.customer}</p>
                            <div className="mt-4 flex justify-between items-center text-sm font-bold">
                                <span className="text-gray-400">{order.items} items</span>
                                <span className="text-orange-600 font-bold">₹{order.total}</span>
                            </div>
                        </div>
                    ))}
                    <button className="w-full py-4 border-2 border-dashed border-gray-200 rounded-2xl text-gray-400 flex flex-col items-center justify-center hover:border-orange-300 hover:text-orange-500 transition-all gap-2 group">
                        <Plus size={24} className="group-hover:scale-110 transition-transform" />
                        <span className="text-sm font-semibold">New Manual Bill</span>
                    </button>
                </div>

                {/* Bill Preview Section */}
                <div className="lg:col-span-2 bg-white rounded-2xl border border-gray-200 shadow-lg flex flex-col overflow-hidden">
                    <div className="p-6 border-b border-gray-100 bg-gray-50/50 flex justify-between items-center">
                        <h3 className="font-bold text-gray-900 flex items-center gap-2">
                            <Receipt className="text-orange-600" size={20} />
                            Current Bill: Table T-05
                        </h3>
                        <span className="text-xs font-mono text-gray-400">ID: INV-2024-0012</span>
                    </div>

                    <div className="p-8 flex-1 overflow-y-auto max-h-[400px]">
                        <table className="w-full text-sm">
                            <thead>
                                <tr className="text-gray-400 font-bold border-b border-gray-100 pb-2">
                                    <th className="text-left pb-4">Item Name</th>
                                    <th className="text-center pb-4">Qty</th>
                                    <th className="text-right pb-4">Price</th>
                                    <th className="text-right pb-4">Total</th>
                                    <th className="w-10 pb-4"></th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-50">
                                {[
                                    { name: "Paneer Tikka Masala", qty: 1, price: 350 },
                                    { name: "Butter Naan Special", qty: 2, price: 60 },
                                    { name: "Dal Makhani Tadka", qty: 1, price: 280 },
                                    { name: "Fresh Lime Soda", qty: 2, price: 50 },
                                ].map((item) => (
                                    <tr key={item.name} className="group hover:bg-gray-50/50">
                                        <td className="py-4 font-medium text-gray-800">{item.name}</td>
                                        <td className="py-4 text-center">{item.qty}</td>
                                        <td className="py-4 text-right">₹{item.price}</td>
                                        <td className="py-4 text-right font-bold text-gray-900">₹{item.qty * item.price}</td>
                                        <td className="py-4 text-right">
                                            <button className="text-gray-300 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-all">
                                                <Trash2 size={16} />
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    <div className="p-8 bg-gray-50 border-t border-gray-100">
                        <div className="space-y-2 mb-6">
                            <div className="flex justify-between text-gray-500">
                                <span>Subtotal</span>
                                <span>₹850</span>
                            </div>
                            <div className="flex justify-between text-gray-500">
                                <span>Tax (GST 5%)</span>
                                <span>₹42.50</span>
                            </div>
                            <div className="flex justify-between text-xl font-bold text-gray-900 pt-2 border-t border-gray-200">
                                <span>Total Amount</span>
                                <span className="text-orange-600">₹892.50</span>
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <button className="flex items-center justify-center gap-2 py-4 border border-gray-200 bg-white text-gray-700 font-bold rounded-xl hover:bg-gray-100 transition-all">
                                <Printer size={20} />
                                Print Bill
                            </button>
                            <button className="flex items-center justify-center gap-2 py-4 bg-orange-600 text-white font-bold rounded-xl hover:bg-orange-700 shadow-md shadow-orange-100 transition-all">
                                <CreditCard size={20} />
                                Settle & Pay
                            </button>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
}
