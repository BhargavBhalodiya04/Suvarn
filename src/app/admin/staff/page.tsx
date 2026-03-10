import React from "react";
import {
    Plus,
    Search,
    Mail,
    Phone,
    ShieldCheck,
    MoreVertical,
    Star,
    Clock
} from "lucide-react";

const staff = [
    { id: 1, name: "Rahul Sharma", role: "Head Chef", status: "Active", email: "rahul@suvarn.com", phone: "+91 98765-43210", performance: 4.8 },
    { id: 2, name: "Anita Desai", role: "Receptionist", status: "Active", email: "anita@suvarn.com", phone: "+91 98765-43211", performance: 4.9 },
    { id: 3, name: "Vikram Singh", role: "Lead Waiter", status: "Active", email: "vikram@suvarn.com", phone: "+91 98765-43212", performance: 4.7 },
    { id: 4, name: "Suresh Kumar", role: "Kitchen Staff", status: "On Leave", email: "suresh@suvarn.com", phone: "+91 98765-43213", performance: 4.5 },
];

export default function StaffPage() {
    return (
        <div className="space-y-6 animate-in fade-in duration-500">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">Staff Management</h1>
                    <p className="text-gray-500 text-sm">Manage roles, permissions, and performance of your team.</p>
                </div>
                <button className="flex items-center gap-2 px-6 py-3 bg-orange-600 text-white font-bold rounded-xl hover:bg-orange-700 shadow-md shadow-orange-100 transition-all">
                    <Plus size={20} />
                    Add Employee
                </button>
            </div>

            {/* Stats Overview */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex items-center justify-between">
                    <div>
                        <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">Total Staff</p>
                        <h3 className="text-2xl font-black text-gray-900 mt-1">12</h3>
                    </div>
                    <div className="h-12 w-12 rounded-full bg-blue-100 flex items-center justify-center text-blue-600">
                        <ShieldCheck size={24} />
                    </div>
                </div>
                <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex items-center justify-between">
                    <div>
                        <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">Active Now</p>
                        <h3 className="text-2xl font-black text-green-600 mt-1">8</h3>
                    </div>
                    <div className="h-12 w-12 rounded-full bg-green-100 flex items-center justify-center text-green-600">
                        <Star size={24} />
                    </div>
                </div>
                <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex items-center justify-between">
                    <div>
                        <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">On Leave</p>
                        <h3 className="text-2xl font-black text-gray-400 mt-1">4</h3>
                    </div>
                    <div className="h-12 w-12 rounded-full bg-gray-100 flex items-center justify-center text-gray-400">
                        <Clock size={24} />
                    </div>
                </div>
            </div>

            {/* Search & List */}
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden flex flex-col">
                <div className="p-4 border-b border-gray-50 flex items-center justify-between">
                    <div className="relative w-64">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                        <input
                            type="text"
                            placeholder="Search staff..."
                            className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-xl bg-gray-50/50 focus:ring-2 focus:ring-orange-500 focus:outline-none transition-all text-sm"
                        />
                    </div>
                    <button className="p-2 text-gray-400 hover:text-gray-600 transition-colors">
                        <MoreVertical size={20} />
                    </button>
                </div>

                <table className="w-full text-left">
                    <thead>
                        <tr className="bg-gray-50/50 text-gray-400 text-[10px] uppercase font-bold tracking-wider">
                            <th className="px-6 py-4">Employee Name</th>
                            <th className="px-6 py-4">Role</th>
                            <th className="px-6 py-4">Contact Info</th>
                            <th className="px-6 py-4">Rating</th>
                            <th className="px-6 py-4 text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-50 text-sm">
                        {staff.map((person) => (
                            <tr key={person.id} className="hover:bg-gray-50/50 transition-colors group">
                                <td className="px-6 py-4">
                                    <div className="flex items-center gap-3">
                                        <div className="h-10 w-10 rounded-full bg-gray-100 border border-gray-200 flex items-center justify-center font-bold text-gray-500">
                                            {person.name.charAt(0)}
                                        </div>
                                        <div>
                                            <h4 className="font-bold text-gray-800">{person.name}</h4>
                                            <p className={`text-[10px] font-bold uppercase tracking-wider ${person.status === "Active" ? "text-green-500" : "text-gray-400"
                                                }`}>{person.status}</p>
                                        </div>
                                    </div>
                                </td>
                                <td className="px-6 py-4">
                                    <span className="font-semibold text-gray-600">{person.role}</span>
                                </td>
                                <td className="px-6 py-4">
                                    <div className="flex flex-col gap-1 text-gray-400">
                                        <div className="flex items-center gap-2"><Mail size={12} /> {person.email}</div>
                                        <div className="flex items-center gap-2"><Phone size={12} /> {person.phone}</div>
                                    </div>
                                </td>
                                <td className="px-6 py-4">
                                    <div className="flex items-center gap-1 font-bold text-orange-500">
                                        <Star size={14} fill="currentColor" />
                                        {person.performance}
                                    </div>
                                </td>
                                <td className="px-6 py-4 text-right">
                                    <button className="p-2 text-gray-300 hover:text-orange-600 transition-all opacity-0 group-hover:opacity-100">
                                        Edit Details
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
