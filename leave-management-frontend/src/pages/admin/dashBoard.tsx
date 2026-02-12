import ProfileMenu from "@/components/profileMenu";
import { approveLeave, getAllLeaves, rejectLeave } from "@/services/LeaveService";
import { useEffect, useState } from "react";

type Leave = {
    id: number;
    startDate: string;
    endDate: string;
    reason: string;
    status: "PENDING" | "APPROVED" | "REJECTED";
};

export default function AdminDashboard() {
    const [leaves, setLeaves] = useState<Leave[]>([]);
    const [loading, setLoading] = useState(false);
    const [actionLoadingId, setActionLoadingId] = useState<number | null>(null);
    const [error, setError] = useState<string | null>(null);

    const loadLeaves = async () => {
        try {
            setLoading(true);
            const res = await getAllLeaves();
            setLeaves(res.data);
            setError(null);
        } catch (err) {
            setError("Failed to load leaves. Please login as Admin.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadLeaves();
    }, []);

    const handleApprove = async (id: number) => {
        if (!confirm("Approve this leave request?")) return;

        try {
            setActionLoadingId(id);
            await approveLeave(id);
            await loadLeaves();
        } catch {
            alert("Failed to approve leave.");
        } finally {
            setActionLoadingId(null);
        }
    };

    const handleReject = async (id: number) => {
        if (!confirm("Reject this leave request?")) return;

        try {
            setActionLoadingId(id);
            await rejectLeave(id);
            await loadLeaves();
        } catch {
            alert("Failed to reject leave.");
        } finally {
            setActionLoadingId(null);
        }
    };

    // Status badge colors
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
        <div className="min-h-screen bg-white text-black">
            {/* Header */}
            <header className="flex justify-between items-center p-4 border-b bg-white">
                <h1 className="text-2xl font-bold">Admin Dashboard</h1>
                <ProfileMenu />
            </header>

            <main className="p-6 max-w-6xl mx-auto">
                {/* Error */}
                {error && (
                    <div className="mb-4 p-3 border border-red-500 text-red-700 bg-red-50 rounded">
                        {error}
                    </div>
                )}

                {/* Loading */}
                {loading && (
                    <div className="text-center py-10 text-gray-600">
                        Loading leave requests...
                    </div>
                )}

                {/* Empty */}
                {!loading && leaves.length === 0 && (
                    <div className="text-center py-10 text-gray-600">
                        No leave requests found.
                    </div>
                )}

                {/* Leave Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {leaves.map((leave) => (
                        <div
                            key={leave.id}
                            className="p-5 border border-black rounded-xl bg-white hover:shadow-md transition"
                        >
                            {/* Header Row */}
                            <div className="flex justify-between items-center mb-3">
                                <h2 className="font-semibold text-lg">
                                    Leave #{leave.id}
                                </h2>

                                <span
                                    className={`px-3 py-1 text-sm font-semibold rounded-full ${getStatusBadge(
                                        leave.status
                                    )}`}
                                >
                  {leave.status}
                </span>
                            </div>

                            {/* Details */}
                            <p className="text-sm mb-1">
                                <strong>Period:</strong> {leave.startDate} → {leave.endDate}
                            </p>

                            <p className="text-sm mb-4">
                                <strong>Reason:</strong> {leave.reason}
                            </p>

                            {/* Actions */}
                            {leave.status === "PENDING" ? (
                                <div className="flex gap-3">
                                    {/* Approve */}
                                    <button
                                        disabled={actionLoadingId === leave.id}
                                        onClick={() => handleApprove(leave.id)}
                                        className="flex-1 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 disabled:opacity-50"
                                    >
                                        {actionLoadingId === leave.id
                                            ? "Approving..."
                                            : "Approve"}
                                    </button>

                                    {/* Reject */}
                                    <button
                                        disabled={actionLoadingId === leave.id}
                                        onClick={() => handleReject(leave.id)}
                                        className="flex-1 bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 disabled:opacity-50"
                                    >
                                        {actionLoadingId === leave.id
                                            ? "Rejecting..."
                                            : "Reject"}
                                    </button>
                                </div>
                            ) : (
                                <div className="text-sm text-gray-500 italic">
                                    No actions available
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            </main>
        </div>
    );
}
