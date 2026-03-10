import React from "react";
import {
    Building,
    Settings2,
    Receipt,
    Printer,
    Lock,
    Database,
    Globe
} from "lucide-react";
import { cn } from "@/lib/utils";

export default function SettingsPage() {
    return (
        <div className="space-y-8 animate-in fade-in duration-500 max-w-4xl pb-16">
            <div>
                <h1 className="text-2xl font-bold text-gray-900">System Settings</h1>
                <p className="text-gray-500 text-sm">Configure your hotel's general information and system rules.</p>
            </div>

            <div className="grid grid-cols-1 gap-8">

                {/* Hotel Information */}
                <section className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm space-y-6">
                    <div className="flex items-center gap-3 border-b border-gray-50 pb-4">
                        <Building className="text-orange-600" size={24} />
                        <h3 className="font-bold text-gray-900">Hotel Branding</h3>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <label className="text-xs font-bold text-gray-400 uppercase tracking-widest">Hotel Name</label>
                            <input defaultValue="Suvarn Hotel & Restaurant" className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-orange-500 focus:outline-none font-medium text-gray-800" />
                        </div>
                        <div className="space-y-2">
                            <label className="text-xs font-bold text-gray-400 uppercase tracking-widest">Contact Phone</label>
                            <input defaultValue="+91 91234 56789" className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-orange-500 focus:outline-none font-medium text-gray-800" />
                        </div>
                        <div className="md:col-span-2 space-y-2">
                            <label className="text-xs font-bold text-gray-400 uppercase tracking-widest">Address Line</label>
                            <input defaultValue="Plot 45, Main Road, Beside City Center, Ahmedabad" className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-orange-500 focus:outline-none font-medium text-gray-800" />
                        </div>
                    </div>
                </section>

                {/* GST & Billing Rules */}
                <section className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm space-y-6">
                    <div className="flex items-center gap-3 border-b border-gray-50 pb-4">
                        <Receipt className="text-blue-600" size={24} />
                        <h3 className="font-bold text-gray-900">GST & Billing Rules</h3>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div className="space-y-4">
                            <div className="flex items-center justify-between">
                                <span className="font-bold text-gray-700">Calculate GST</span>
                                <div className="w-12 h-6 bg-green-500 rounded-full flex items-center px-1 justify-end"><div className="w-4 h-4 bg-white rounded-full"></div></div>
                            </div>
                            <div className="flex items-center justify-between">
                                <span className="font-bold text-gray-700">Service Charge (5%)</span>
                                <div className="w-12 h-6 bg-gray-200 rounded-full flex items-center px-1"><div className="w-4 h-4 bg-white rounded-full"></div></div>
                            </div>
                        </div>
                        <div className="space-y-2">
                            <label className="text-xs font-bold text-gray-400 uppercase tracking-widest">Default Tax Rate (%)</label>
                            <input type="number" defaultValue="5" className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-none font-bold text-gray-800" />
                        </div>
                    </div>
                    <div className="space-y-2">
                        <label className="text-xs font-bold text-gray-400 uppercase tracking-widest">Bill Footer Note</label>
                        <textarea className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-none text-sm text-gray-600 h-24" defaultValue="Thank you for dining with Suvarn Hotel. Visit again!"></textarea>
                    </div>
                </section>

                {/* Action Buttons */}
                <div className="flex justify-end gap-4">
                    <button className="px-8 py-4 bg-gray-100 text-gray-600 font-bold rounded-2xl hover:bg-gray-200 transition-all">
                        Cancel Changes
                    </button>
                    <button className="px-8 py-4 bg-gray-900 text-white font-bold rounded-2xl hover:bg-black shadow-lg transition-all flex items-center gap-2">
                        <Lock size={18} />
                        Save System Settings
                    </button>
                </div>

            </div>
        </div>
    );
}
