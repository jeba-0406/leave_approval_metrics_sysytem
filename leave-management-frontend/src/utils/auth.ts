import { jwtDecode } from "jwt-decode";
import {type} from "node:os";

export const getUserRole = (): string | null => {
    const token = localStorage.getItem("token");

    if (!token) return null;

    const decoded: any = jwtDecode(token);
    return decoded.role;
};

export const getAuth =() =>{
    if(typeof window === "undefined") return null;

    const token = localStorage.getItem("token")
    const role = localStorage.getItem("role")
    const email = localStorage.getItem("email");

    if(!token) return null;

    return {token,role,email};
}

export const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    localStorage.removeItem("email");
};
