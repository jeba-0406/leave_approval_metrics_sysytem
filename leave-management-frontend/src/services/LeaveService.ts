import api from "./api";

export const applyLeave = (data: {
    startDate: string;
    endDate: string;
    reason: string;
}) => {
    console.log("LeaveService: Applying leave with data:", data);
    return api.post("/api/leaves/applyLeave", data);
};

export const getMyLeaves = () => {
    console.log("LeaveService: Fetching my leaves");
    return api.get("/api/leaves/my");
};

/*~~~~~~~~~~~ADMIN~~~~~~~~~~~~~~*/

export const getAllLeaves = () => {
    return api.get("/api/leaves");
};

export const approveLeave = (id: number) => {
    return api.put(`/api/leaves/${id}/approve`);
};

export const rejectLeave = (id: number) => {
    return api.put(`/api/leaves/${id}/reject`);
};