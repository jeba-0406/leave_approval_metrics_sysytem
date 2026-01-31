import { useState } from "react";
import { useRouter } from "next/router";
import { register } from "@/services/RegisterService";
import Link from "next/link";

export default function Register() {
    const router = useRouter();

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [role, setRole] = useState("EMPLOYEE");
    const [loading, setLoading] = useState(false);

    const handleRegister = async () => {
        if (!name || !email || !password) {
            alert("All fields are required");
            return;
        }

        try {
            setLoading(true);
            await register(name, email, password, role);
            alert("Registration successful");
            router.push("/login");
        } catch (err: any) {
            alert(err.response?.data?.message || "Registration failed");
        } finally {
            setLoading(false);
        }
    };
    return (
        <div className="min-h-screen flex items-center justify-center bg-black font-sans antialiased relative overflow-hidden">

            {/* Subtle background grid */}
            <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:50px_50px]"></div>

            {/* Ambient glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-zinc-800/30 rounded-full blur-3xl"></div>

            <div className="w-full max-w-md mx-4 relative z-10">

                {/* Card */}
                <div className="bg-zinc-950 border border-zinc-800 rounded-2xl p-10 shadow-2xl">

                    {/* Logo */}
                    <div className="flex justify-center mb-8">
                        <div className="w-14 h-14 bg-white rounded-xl flex items-center justify-center">
                            <span className="text-black text-2xl font-bold">G</span>
                        </div>
                    </div>

                    {/* Header */}
                    <div className="text-center mb-10">
                        <h1 className="text-3xl font-bold text-white mb-2">
                            Create Account
                        </h1>
                        <p className="text-zinc-400 text-sm">
                            Join us and get started
                        </p>
                    </div>

                    {/* Form */}
                    <div className="space-y-5">

                        {/* Name Input */}
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-zinc-300 block">
                                Name
                            </label>
                            <input
                                type="text"
                                placeholder="John Doe"
                                className="w-full px-4 py-3 bg-zinc-900 border border-zinc-800 rounded-lg text-white
                                placeholder:text-zinc-600 focus:outline-none focus:ring-2 focus:ring-white/20
                                focus:border-white/30 transition-all duration-200"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                            />
                        </div>

                        {/* Email Input */}
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-zinc-300 block">
                                Email
                            </label>
                            <input
                                type="email"
                                placeholder="john@example.com"
                                className="w-full px-4 py-3 bg-zinc-900 border border-zinc-800 rounded-lg text-white
                                placeholder:text-zinc-600 focus:outline-none focus:ring-2 focus:ring-white/20
                                focus:border-white/30 transition-all duration-200"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                            />
                        </div>

                        {/* Password Input */}
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-zinc-300">
                                Password
                            </label>
                            <input
                                type="password"
                                placeholder="••••••••"
                                className="w-full px-4 py-3 bg-zinc-900 border border-zinc-800 rounded-lg text-white
                                placeholder:text-zinc-600 focus:outline-none focus:ring-2 focus:ring-white/20
                                focus:border-white/30 transition-all duration-200"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                            />
                        </div>

                        {/* Role Select */}
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-zinc-300 block">
                                Role
                            </label>
                            <select
                                className="w-full px-4 py-3 bg-zinc-900 border border-zinc-800 rounded-lg text-white
                                focus:outline-none focus:ring-2 focus:ring-white/20 focus:border-white/30 transition-all duration-200"
                                value={role}
                                onChange={(e) => setRole(e.target.value)}
                            >
                                <option value="EMPLOYEE">EMPLOYEE</option>
                                <option value="ADMIN">Admin</option>
                            </select>
                        </div>

                        {/* Register Button */}
                        <button
                            onClick={handleRegister}
                            disabled={loading}
                            className="w-full py-3 px-4 rounded-lg bg-white text-black font-semibold
                            hover:bg-zinc-200 active:scale-[0.98] transition-all duration-200 mt-2 disabled:bg-zinc-700 disabled:text-zinc-400"
                        >
                            {loading ? "Creating account..." : "Register"}
                        </button>
                    </div>

                    {/* Login Link */}
                    <p className="text-center text-sm text-zinc-500 mt-8">
                        Already have an account?{" "}
                        <a href="/login" className="text-white font-medium hover:text-zinc-300 transition-colors">
                            Login
                        </a>
                    </p>

                </div>
            </div>
        </div>
    );

}
