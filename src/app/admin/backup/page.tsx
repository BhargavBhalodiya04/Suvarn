"use client";

import React, { useState } from "react";
import {
    Database,
    Download,
    Trash2,
    History,
    ShieldCheck,
    AlertCircle,
    FileSpreadsheet,
    FileText,
    Calendar,
    Settings2,
    CheckCircle2
} from "lucide-react";
import { cn } from "@/lib/utils";
import * as XLSX from 'xlsx';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';

// Adding more demo data for a better export experience
const demoOrders = [
    { id: "ORD-1024", date: "2024-03-15", time: "10:15 AM", table: "T-05", items: "Paneer Tikka, Butter Naan x2", total: 850, tax: 42.5, status: "Paid" },
    { id: "ORD-1025", date: "2024-03-15", time: "10:20 AM", table: "T-08", items: "Veg Biryani x2, Coke x2", total: 1260, tax: 63, status: "Paid" },
    { id: "ORD-1023", date: "2024-03-14", time: "08:45 PM", table: "T-12", items: "Chicken Biryani, Lemon Ice Tea", total: 1450, tax: 72.5, status: "Paid" },
    { id: "ORD-1022", date: "2024-03-14", time: "07:30 PM", table: "T-02", items: "Dal Makhani, Roti x4, Salad", total: 680, tax: 34, status: "Paid" },
    { id: "ORD-1021", date: "2024-03-13", time: "01:15 PM", table: "T-09", items: "Veg Manchow Soup, Spring Rolls", total: 420, tax: 21, status: "Paid" },
    { id: "ORD-1020", date: "2024-03-13", time: "12:00 PM", table: "T-15", items: "Hakka Noodles, Chilli Paneer", total: 980, tax: 49, status: "Paid" },
];

const backupHistory = [
    { id: "BK-992", date: "Jan 01, 2024", range: "Oct - Dec 2023", size: "2.4 MB", type: "Excel", status: "Success" },
    { id: "BK-845", date: "Oct 01, 2023", range: "Jul - Sep 2023", size: "1.8 MB", type: "CSV", status: "Success" },
    { id: "BK-712", date: "Jul 01, 2023", range: "Apr - Jun 2023", size: "2.1 MB", type: "Excel", status: "Success" },
];

export default function BackupPage() {
    const [autoCleanup, setAutoCleanup] = useState(true);
    const [isExporting, setIsExporting] = useState(false);
    const [exportSuccess, setExportSuccess] = useState(false);

    const exportToExcel = () => {
        setIsExporting(true);
        setTimeout(() => {
            const ws = XLSX.utils.json_to_sheet(demoOrders);
            const wb = XLSX.utils.book_new();
            XLSX.utils.book_append_sheet(wb, ws, "Orders");
            XLSX.writeFile(wb, `Suvarn_Hotel_Orders_${new Date().toISOString().split('T')[0]}.xlsx`);
            setIsExporting(false);
            showSuccess();
        }, 1000);
    };

    const exportToPDF = () => {
        setIsExporting(true);
        setTimeout(() => {
            const doc = new jsPDF();
            doc.text("Suvarn Hotel - Order History Report", 14, 15);
            doc.setFontSize(10);
            doc.text(`Generated on: ${new Date().toLocaleString()}`, 14, 22);

            const tableColumn = ["Order ID", "Date", "Table", "Items", "Total (Rs)", "Tax (Rs)", "Status"];
            const tableRows: any[] = [];

            demoOrders.forEach(order => {
                const orderData = [
                    order.id,
                    order.date,
                    order.table,
                    order.items,
                    order.total.toString(),
                    order.tax.toString(),
                    order.status
                ];
                tableRows.push(orderData);
            });

            // Use the autoTable function directly and pass the doc instance
            autoTable(doc, {
                head: [tableColumn],
                body: tableRows,
                startY: 30,
                theme: 'grid',
                headStyles: { fillColor: [249, 115, 22] } // Orange theme
            });

            doc.save(`Suvarn_Hotel_Report_${new Date().toISOString().split('T')[0]}.pdf`);
            setIsExporting(false);
            showSuccess();
        }, 1200);
    };

    const showSuccess = () => {
        setExportSuccess(true);
        setTimeout(() => setExportSuccess(false), 3000);
    };

    return (
        <div className="space-y-8 animate-in fade-in duration-500 pb-20">
            <div className="flex justify-between items-start">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">Backup & Archive</h1>
                    <p className="text-gray-500 text-sm">Manage your data history and export records for local storage.</p>
                </div>
                {exportSuccess && (
                    <div className="bg-green-50 text-green-700 px-4 py-2 rounded-xl flex items-center gap-2 border border-green-100 animate-in slide-in-from-top duration-300">
                        <CheckCircle2 size={18} />
                        <span className="text-sm font-bold">Export Successful!</span>
                    </div>
                )}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

                {/* Retention Policy Card */}
                <div className="lg:col-span-1 space-y-6">
                    <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm space-y-6">
                        <div className="flex items-center gap-3 border-b border-gray-50 pb-4">
                            <ShieldCheck className="text-blue-600" size={24} />
                            <h3 className="font-bold text-gray-900">Free Tier Policy</h3>
                        </div>

                        <div className="bg-blue-50 border border-blue-100 rounded-2xl p-4 flex gap-3">
                            <AlertCircle className="text-blue-600 shrink-0" size={20} />
                            <p className="text-xs text-blue-700 leading-relaxed font-medium">
                                To keep your Supabase database **100% free**, we automatically archive and delete data older than 90 days.
                            </p>
                        </div>

                        <div className="space-y-4">
                            <div className="flex items-center justify-between p-4 bg-gray-50 rounded-2xl border border-gray-100">
                                <span className="text-sm font-bold text-gray-700">Auto-Delete (90 Days)</span>
                                <button
                                    onClick={() => setAutoCleanup(!autoCleanup)}
                                    className={cn(
                                        "w-12 h-6 rounded-full transition-all flex items-center px-1",
                                        autoCleanup ? "bg-green-500 justify-end" : "bg-gray-300 justify-start"
                                    )}
                                >
                                    <div className="w-4 h-4 bg-white rounded-full shadow-sm"></div>
                                </button>
                            </div>

                            <div className="flex items-center justify-between p-4 bg-gray-50 rounded-2xl border border-gray-100 italic">
                                <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">Next Cleanup</span>
                                <span className="text-xs font-bold text-orange-600">Mar 31, 2024</span>
                            </div>
                        </div>

                        <button className="w-full py-4 bg-gray-900 text-white font-bold rounded-2xl hover:bg-black transition-all flex items-center justify-center gap-2">
                            <Settings2 size={18} />
                            Configure Rules
                        </button>
                    </div>
                </div>

                {/* Export Section */}
                <div className="lg:col-span-2 space-y-6">
                    <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm relative overflow-hidden group">
                        <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity">
                            <Database size={120} />
                        </div>

                        <h3 className="text-xl font-bold text-gray-900 mb-2">Export Order History</h3>
                        <p className="text-gray-500 text-sm mb-8">Choose a date range to download your orders in Excel/CSV format.</p>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8 relative z-10">
                            <div className="space-y-2">
                                <label className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.2em] ml-1">Select Range</label>
                                <div className="flex items-center gap-2 px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl">
                                    <Calendar size={18} className="text-gray-400" />
                                    <span className="text-sm font-bold text-gray-700">Jan 01 - Mar 15, 2024</span>
                                </div>
                            </div>
                            <div className="space-y-2">
                                <label className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.2em] ml-1">Format Type Preference</label>
                                <div className="px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl text-sm font-bold text-gray-700">
                                    Multiple Formats Available
                                </div>
                            </div>
                        </div>

                        <div className="flex flex-col sm:row sm:flex-row gap-4 relative z-10">
                            <button
                                onClick={exportToExcel}
                                disabled={isExporting}
                                className={cn(
                                    "flex-1 py-4 bg-orange-600 text-white font-bold rounded-2xl hover:bg-orange-700 shadow-lg shadow-orange-100 transition-all flex items-center justify-center gap-3",
                                    isExporting && "opacity-50 cursor-not-allowed"
                                )}
                            >
                                {isExporting ? <div className="h-5 w-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div> : <FileSpreadsheet size={20} />}
                                {isExporting ? "Processing..." : "Download Excel Backup"}
                            </button>
                            <button
                                onClick={exportToPDF}
                                disabled={isExporting}
                                className={cn(
                                    "flex-1 py-4 border border-gray-200 text-gray-600 font-bold rounded-2xl hover:bg-gray-50 transition-all flex items-center justify-center gap-2",
                                    isExporting && "opacity-50 cursor-not-allowed"
                                )}
                            >
                                {isExporting ? <div className="h-5 w-5 border-2 border-gray-200 border-t-orange-600 rounded-full animate-spin"></div> : <FileText size={20} />}
                                {isExporting ? "Please wait..." : "Download PDF Report"}
                            </button>
                        </div>
                    </div>

                    {/* Backup History Table */}
                    <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
                        <div className="p-6 border-b border-gray-50 flex items-center justify-between">
                            <h3 className="font-bold text-gray-900 flex items-center gap-2">
                                <History className="text-gray-400" size={20} />
                                Previous Backups
                            </h3>
                            <span className="text-[10px] font-bold text-gray-400 uppercase bg-gray-50 px-3 py-1 rounded-full">Manual Backups Only</span>
                        </div>
                        <table className="w-full text-left">
                            <thead>
                                <tr className="bg-gray-50/50 text-gray-400 text-[10px] uppercase font-bold tracking-wider">
                                    <th className="px-6 py-4">Backup ID</th>
                                    <th className="px-6 py-4">Date Created</th>
                                    <th className="px-6 py-4">Data Range</th>
                                    <th className="px-6 py-4">Size</th>
                                    <th className="px-6 py-4 text-right">Action</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-50 text-sm">
                                {backupHistory.map((bk) => (
                                    <tr key={bk.id} className="hover:bg-gray-50/50 transition-colors">
                                        <td className="px-6 py-4 font-bold text-gray-800">{bk.id}</td>
                                        <td className="px-6 py-4 text-gray-500">{bk.date}</td>
                                        <td className="px-6 py-4 font-medium text-gray-900">{bk.range}</td>
                                        <td className="px-6 py-4">
                                            <span className="bg-green-50 text-green-600 text-[10px] font-bold px-2 py-0.5 rounded-md border border-green-100">
                                                {bk.size}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 text-right">
                                            <button className="p-2 text-gray-400 hover:text-orange-600 transition-all">
                                                <Download size={18} />
                                            </button>
                                            <button className="p-2 text-gray-400 hover:text-red-500 transition-all">
                                                <Trash2 size={18} />
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>

            </div>
        </div>
    );
}
