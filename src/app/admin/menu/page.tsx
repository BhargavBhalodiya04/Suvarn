import React from "react";
import {
    Plus,
    Search,
    MoreVertical,
    Edit2,
    Trash2,
    ToggleRight,
    Filter
} from "lucide-react";
import { cn } from "@/lib/utils";

const categories = ["All Items", "Starters", "Main Course", "Desserts", "Beverages"];

const menuItems = [
    { id: 1, name: "Paneer Tikka Masala", category: "Main Course", price: 350, status: "In Stock", image: "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=100&h=100&fit=crop" },
    { id: 2, name: "Butter Naan Special", category: "Starters", price: 60, status: "In Stock", image: "https://images.unsplash.com/photo-1601050633647-81a348b6b19a?w=100&h=100&fit=crop" },
    { id: 3, name: "Dal Makhani Special", category: "Main Course", price: 280, status: "Out of Stock", image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=100&h=100&fit=crop" },
    { id: 4, name: "Tandoori Chicken Full", category: "Starters", price: 450, status: "In Stock", image: "https://images.unsplash.com/photo-1599481238640-4c1288750d7a?w=100&h=100&fit=crop" },
];

export default function MenuPage() {
    return (
        <div className="space-y-6 animate-in fade-in duration-500">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">Menu Management</h1>
                    <p className="text-gray-500 text-sm">Update prices, availability, and menu items.</p>
                </div>
                <button className="flex items-center gap-2 px-6 py-3 bg-orange-600 text-white font-bold rounded-xl hover:bg-orange-700 shadow-md shadow-orange-100 transition-all">
                    <Plus size={20} />
                    Add New Item
                </button>
            </div>

            {/* Categories & Search */}
            <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm flex flex-col md:flex-row gap-4 justify-between items-center">
                <div className="flex gap-2 overflow-x-auto w-full md:w-auto">
                    {categories.map((cat, i) => (
                        <button
                            key={cat}
                            className={`px-4 py-2 text-sm font-bold rounded-lg whitespace-nowrap transition-all ${i === 0 ? "bg-orange-600 text-white shadow-md shadow-orange-50" : "bg-gray-50 text-gray-500 hover:bg-gray-100"
                                }`}
                        >
                            {cat}
                        </button>
                    ))}
                </div>
                <div className="relative w-full md:w-64">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                    <input
                        type="text"
                        placeholder="Search items..."
                        className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-xl bg-white focus:ring-2 focus:ring-orange-500 focus:outline-none transition-all"
                    />
                </div>
            </div>

            {/* Menu Table */}
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
                <table className="w-full text-left">
                    <thead>
                        <tr className="bg-gray-50/50 text-gray-400 text-[10px] uppercase font-bold tracking-wider">
                            <th className="px-6 py-4">Item Details</th>
                            <th className="px-6 py-4">Category</th>
                            <th className="px-6 py-4">Price</th>
                            <th className="px-6 py-4">Stock Status</th>
                            <th className="px-6 py-4 text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-50">
                        {menuItems.map((item) => (
                            <tr key={item.id} className="hover:bg-gray-50/50 transition-colors group">
                                <td className="px-6 py-4">
                                    <div className="flex items-center gap-4">
                                        <img
                                            src={item.image}
                                            alt={item.name}
                                            className="w-12 h-12 rounded-xl object-cover bg-gray-100 border border-gray-50"
                                        />
                                        <div>
                                            <h4 className="font-bold text-gray-800 leading-none">{item.name}</h4>
                                            <p className="text-xs text-gray-400 mt-1">ID: #M-{item.id}00</p>
                                        </div>
                                    </div>
                                </td>
                                <td className="px-6 py-4">
                                    <span className="text-sm font-medium text-gray-600 bg-gray-100 px-3 py-1 rounded-full border border-gray-200">
                                        {item.category}
                                    </span>
                                </td>
                                <td className="px-6 py-4 font-bold text-gray-900">₹{item.price}</td>
                                <td className="px-6 py-4">
                                    <div className="flex items-center gap-2">
                                        <div className={`w-2 h-2 rounded-full ${item.status === 'In Stock' ? 'bg-green-500' : 'bg-red-500'}`}></div>
                                        <span className={`text-xs font-bold ${item.status === 'In Stock' ? 'text-green-600' : 'text-red-600'}`}>
                                            {item.status}
                                        </span>
                                    </div>
                                </td>
                                <td className="px-6 py-4 text-right">
                                    <div className="flex justify-end gap-2">
                                        <button className="p-2 text-gray-400 hover:text-orange-600 hover:bg-orange-50 rounded-lg transition-all" title="Edit">
                                            <Edit2 size={16} />
                                        </button>
                                        <button className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all" title="Delete">
                                            <Trash2 size={16} />
                                        </button>
                                        <button className="p-2 text-gray-400 hover:text-gray-600 transition-all">
                                            <MoreVertical size={16} />
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {/* Footer Info */}
            <div className="flex justify-between items-center text-xs text-gray-400 font-medium pb-8">
                <p>Showing 4 of 128 menu items</p>
                <div className="flex gap-2">
                    <button className="px-3 py-1 border border-gray-200 rounded-md hover:bg-gray-50">Prev</button>
                    <button className="px-3 py-1 bg-orange-600 text-white rounded-md">1</button>
                    <button className="px-3 py-1 border border-gray-200 rounded-md hover:bg-gray-50">2</button>
                    <button className="px-3 py-1 border border-gray-200 rounded-md hover:bg-gray-50">Next</button>
                </div>
            </div>
        </div>
    );
}
