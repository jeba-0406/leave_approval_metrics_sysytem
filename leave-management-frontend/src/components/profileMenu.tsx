"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { getAuth, logout } from "@/utils/auth";

type Auth = {
    email: string;
    role: string;
};

const ProfileMenu = () => {
    const router = useRouter();
    const [auth, setAuth] = useState<Auth | null>(null);
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
        const data = getAuth(); // ✅ runs only on client
        setAuth(data);
    }, []);

    // 🚫 Prevent hydration mismatch
    if (!mounted || !auth) return null;

    const handleLogout = () => {
        logout();
        router.push("/login");
    };

    return (
        <div className="flex items-center gap-4 bg-gray-100 px-4 py-2 rounded-lg">
            <div className="text-sm">
                <p className="font-semibold">{auth.email}</p>
                <p className="text-gray-700 ">{auth.role}</p>
            </div>

            <button
                onClick={handleLogout}
                className="text-red-600 hover:underline"
            >
                Logout
            </button>
        </div>
    );
};

export default ProfileMenu;
