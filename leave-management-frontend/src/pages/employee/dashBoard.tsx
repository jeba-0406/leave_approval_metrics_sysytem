"use client";

import { useEffect, useState } from "react";
import { applyLeave, getMyLeaves } from "@/services/LeaveService";
import ProfileMenu from "@/components/profileMenu";

type Leave = {
    id: number;
    startDate: string;
    endDate: string;
    reason: string;
    status: "PENDING" | "APPROVED" | "REJECTED";
};

const PAGE_SIZE = 5;

export default function EmployeeDashboard() {
    const [startDate, setStartDate] = useState("");
    const [endDate, setEndDate] = useState("");
    const [reason, setReason] = useState("");
    const [allLeaves, setAllLeaves] = useState<Leave[]>([]);
    const [currentPage, setCurrentPage] = useState(1);

    const [loading, setLoading] = useState(false);
    const [pageLoading, setPageLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const loadMyLeaves = async () => {
        try {
            setPageLoading(true);
            const res = await getMyLeaves();

            // ✅ Latest first
            const sorted = [...res.data].sort(
                (a: Leave, b: Leave) => b.id - a.id
            );
            setAllLeaves(sorted);
            setError(null);
        } catch {
            setError("Failed to load your leaves. Please login again.");
        } finally {
            setPageLoading(false);
        }
    };

    useEffect(() => {
        loadMyLeaves();
    }, []);

    const handleApply = async () => {
        if (!startDate || !endDate || !reason) {
            alert("Please fill all fields");
            return;
        }

        if (new Date(endDate) < new Date(startDate)) {
            alert("End date cannot be before start date");
            return;
        }

        try {
            setLoading(true);
            await applyLeave({ startDate, endDate, reason });

            setStartDate("");
            setEndDate("");
            setReason("");

            await loadMyLeaves();
            setCurrentPage(1); // go back to first page (latest)
            alert("Leave applied successfully ✅");
        } catch {
            alert("Failed to apply leave. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    // Pagination logic
    const totalPages = Math.ceil(allLeaves.length / PAGE_SIZE);
    const startIndex = (currentPage - 1) * PAGE_SIZE;
    const endIndex = startIndex + PAGE_SIZE;
    const leaves = allLeaves.slice(startIndex, endIndex);

    // Status badge colors (UNCHANGED)
    const getStatusBadge = (status: Leave["status"]) => {
        switch (status) {
            case "APPROVED":
                return "bg-green-100 text-green-800 border border-green-400";
            case "REJECTED":
                return "bg-red-100 text-red-800 border border-red-400";
            case "PENDING":
                return "bg-yellow-100 text-yellow-800 border border-yellow-400";
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 text-black">
            {/* Header */}
            <header className="flex justify-between items-center p-4 border-b bg-white shadow-sm">
                <h1 className="text-2xl font-bold">Employee Dashboard</h1>
                <ProfileMenu />
            </header>

            <main className="p-6 max-w-5xl mx-auto">
                {/* Error */}
                {error && (
                    <div className="mb-4 p-3 bg-red-100 text-red-700 border border-red-300 rounded">
                        {error}
                    </div>
                )}

                {/* Apply Leave (UI SAME) */}
                <div className="mb-8 p-6 border border-black rounded-xl bg-white shadow-sm hover:shadow-md transition">
                    <h2 className="text-xl font-semibold mb-4">Apply for Leave</h2>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                        <div>
                            <label className="block mb-1 font-medium">Start Date</label>
                            <input
                                type="date"
                                value={startDate}
                                onChange={(e) => setStartDate(e.target.value)}
                                className="w-full p-2 border border-gray-400 rounded focus:ring-2 focus:ring-black"
                            />
                        </div>

                        <div>
                            <label className="block mb-1 font-medium">End Date</label>
                            <input
                                type="date"
                                value={endDate}
                                onChange={(e) => setEndDate(e.target.value)}
                                className="w-full p-2 border border-gray-400 rounded focus:ring-2 focus:ring-black"
                            />
                        </div>
                    </div>

                    <div className="mb-4">
                        <label className="block mb-1 font-medium">Reason</label>
                        <textarea
                            value={reason}
                            onChange={(e) => setReason(e.target.value)}
                            rows={4}
                            className="w-full p-2 border border-gray-400 rounded focus:ring-2 focus:ring-black"
                            placeholder="Enter reason..."
                        />
                    </div>

                    <button
                        onClick={handleApply}
                        disabled={loading}
                        className={`px-6 py-2 rounded-lg font-semibold text-white transition
              ${
                            loading
                                ? "bg-gray-400 cursor-not-allowed"
                                : "bg-black hover:bg-gray-800"
                        }`}
                    >
                        {loading ? "Submitting..." : "Apply Leave"}
                    </button>
                </div>

                {/* My Leaves (UI SAME) */}
                <div>
                    <h2 className="text-xl font-semibold mb-4">My Leave Requests</h2>

                    {pageLoading && (
                        <div className="text-center py-6 text-gray-500">
                            Loading your leave history...
                        </div>
                    )}

                    {!pageLoading && allLeaves.length === 0 && (
                        <div className="text-center py-6 text-gray-500 italic">
                            You have not applied for any leave yet.
                        </div>
                    )}

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {leaves.map((leave) => (
                            <div
                                key={leave.id}
                                className="p-5 border border-black rounded-xl bg-white shadow-sm hover:shadow-md transition"
                            >
                                <div className="flex justify-between items-center mb-3">
                                    <h3 className="font-semibold">Leave #{leave.id}</h3>

                                    <span
                                        className={`px-3 py-1 text-sm font-semibold rounded-full ${getStatusBadge(
                                            leave.status
                                        )}`}
                                    >
                    {leave.status}
                  </span>
                                </div>

                                <p className="text-sm mb-1">
                                    <strong>Period:</strong> {leave.startDate} → {leave.endDate}
                                </p>

                                <p className="text-sm">
                                    <strong>Reason:</strong> {leave.reason}
                                </p>
                            </div>
                        ))}
                    </div>

                    {/* Pagination Controls (NEW, simple, UI-safe) */}
                    {totalPages > 1 && (
                        <div className="flex justify-center items-center gap-4 mt-6">
                            <button
                                disabled={currentPage === 1}
                                onClick={() => setCurrentPage((p) => p - 1)}
                                className="px-4 py-2 border border-black rounded disabled:opacity-50"
                            >
                                Previous
                            </button>

                            <span className="font-semibold">
                Page {currentPage} of {totalPages}
              </span>

                            <button
                                disabled={currentPage === totalPages}
                                onClick={() => setCurrentPage((p) => p + 1)}
                                className="px-4 py-2 border border-black rounded disabled:opacity-50"
                            >
                                Next
                            </button>
                        </div>
                    )}
                </div>
            </main>
        </div>
    );
}
