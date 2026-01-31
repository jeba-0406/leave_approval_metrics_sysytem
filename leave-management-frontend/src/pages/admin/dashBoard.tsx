import ProfileMenu from "@/components/profileMenu";
import { getAllLeaves } from "@/services/LeaveService";
import { useEffect, useState } from "react";

export default function AdminDashboard() {
    type Leave = {
    id: number;
    name : string;
    startDate: string;
    endDate: string;
    reason: string;
    status: "PENDING" | "APPROVED" | "REJECTED";
};
    const [leaves, setLeaves] = useState<Leave[]>([]);

        const loadMyLeaves = async () => {
            const res = await getAllLeaves();
            console.log(res.data)
            setLeaves(res.data);
        };
        useEffect(() => {
                loadMyLeaves();
        }, []);
        



    return (
        <div>
            <header className="flex justify-between items-center p-4 border-b">
                <h1 className="text-xl font-bold">Admin Dashboard</h1>
                <ProfileMenu/>
            </header>



            <main className="p-4">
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
            </main>
        </div>
    );
}
