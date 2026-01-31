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

const EmployeeDashboard = () => {
    const [startDate, setStartDate] = useState("");
    const [endDate, setEndDate] = useState("");
    const [reason, setReason] = useState("");
    const [leaves, setLeaves] = useState<Leave[]>([]);
    const [loading, setLoading] = useState(false);

    const loadMyLeaves = async () => {
        const res = await getMyLeaves();
        setLeaves(res.data);
    };

    const handleApply = async () => {
        if (!startDate || !endDate || !reason) {
            alert("Please fill all fields");
            return;
        }

        setLoading(true);
        await applyLeave({ startDate, endDate, reason });
        alert("Leave applied successfully");

        setStartDate("");
        setEndDate("");
        setReason("");

        await loadMyLeaves();
        setLoading(false);
    };

    useEffect(() => {
        loadMyLeaves();
    }, []);

    return (
        <div className="max-w-3xl mx-auto p-6">
            <ProfileMenu/>
            <h2 className="text-2xl font-bold mb-6">Employee Dashboard</h2>

            {/* Apply Leave */}
            <div className="mb-8 p-6 border rounded-lg bg-gray-100">
                <h3 className="text-xl font-semibold mb-4 text-black">Apply for Leave</h3>

                <div className="mb-4">
                    <label className="block mb-1 font-medium">Start Date</label>
                    <input
                        type="date"
                        value={startDate}
                        onChange={(e) => setStartDate(e.target.value)}
                        className="w-full p-2 border rounded text-black"
                    />
                </div>

                <div className="mb-4">
                    <label className="block mb-1 font-medium text-black">End Date</label>
                    <input
                        type="date"
                        value={endDate}
                        onChange={(e) => setEndDate(e.target.value)}
                        className="w-full p-2 border rounded text-black"
                    />
                </div>

                <div className="mb-4">
                    <label className="block mb-1 font-medium text-black">Reason</label>
                    <textarea
                        value={reason}
                        onChange={(e) => setReason(e.target.value)}
                        rows={4}
                        className="w-full p-2 border rounded text-black"
                        placeholder="Enter reason..."
                    />
                </div>

                <button
                    onClick={handleApply}
                    disabled={loading}
                    className={`px-5 py-2 rounded text-white font-semibold text-black
                        ${loading ? "bg-gray-400 cursor-not-allowed" : "bg-blue-600 hover:bg-blue-700"}`}
                >
                    {loading ? "Submitting..." : "Apply Leave"}
                </button>
            </div>

            {/* My Leaves */}
            <div>
                <h3 className="text-xl font-semibold mb-4 text-black">My Leave Requests</h3>

                {leaves.length === 0 ? (
                    <p className="text-gray-500 italic text-black">No leave requests found</p>
                ) : (
                    <div className="space-y-4">
                        {leaves.map((leave) => (
                            <div
                                key={leave.id}
                                className="p-4 border rounded-lg shadow-sm bg-white  text-black"
                            >
                                <p>
                                    <strong>Period:</strong> {leave.startDate} → {leave.endDate}
                                </p>
                                <p>
                                    <strong>Reason:</strong> {leave.reason}
                                </p>
                                <p>
                                    <strong>Status:</strong>{" "}
                                    <span
                                        className={`px-2 py-1 rounded text-sm font-bold text-black
                                            ${leave.status === "APPROVED" && "bg-green-100 text-green-700"}
                                            ${leave.status === "REJECTED" && "bg-red-100 text-red-700"}
                                            ${leave.status === "PENDING" && "bg-yellow-100 text-yellow-700"}`}
                                    >
                                        {leave.status}
                                    </span>
                                </p>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default EmployeeDashboard;
