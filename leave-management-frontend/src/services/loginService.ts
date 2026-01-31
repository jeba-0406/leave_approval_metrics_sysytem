import api from "./api";

export const login = async (email: string, password: string) => {
    try {
        const res = await api.post("/api/auth/login", {
            email,
            password,
        });

        console.log("LOGIN RESPONSE:", res.data);

        localStorage.setItem("token", res.data.token);
        localStorage.setItem("role",res.data.Role);
        localStorage.setItem("email",email);
        localStorage.setItem("name",res.data.name);
        return res.data;

    } catch (err:any) {
        console.error("LOGIN ERROR:", err.response?.data || err.message);
        throw err;
    }
};
