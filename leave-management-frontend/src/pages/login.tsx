import { useState } from "react";
import { useRouter } from "next/router";
import { login } from "@/services/loginService";
import Link from "next/link";

export default function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const router = useRouter();

    const handleLogin = async () => {
        try {
            const data= await login(email, password);
            console.log(email);
            console.log(password);
            console.log(data.Role);
            if(data.Role == "ADMIN"){
                router.push("/admin/dashBoard");
            }else if(data.Role == "EMPLOYEE"){
                router.push("/employee/dashBoard");
            }
        } catch {
            alert("Invalid credentials");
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
                            Welcome back
                        </h1>
                        <p className="text-zinc-400 text-sm">
                            Enter your details to access your account
                        </p>
                    </div>

                    {/* Form */}
                    <div className="space-y-5">

                        {/* Email Input */}
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-zinc-300 block">
                                Email address
                            </label>
                            <input
                                type="email"
                                placeholder="name@company.com"
                                className="w-full px-4 py-3 bg-zinc-900 border border-zinc-800 rounded-lg text-white
                                placeholder:text-zinc-600 focus:outline-none focus:ring-2 focus:ring-white/20
                                focus:border-white/30 transition-all duration-200"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                            />
                        </div>

                        {/* Password Input */}
                        <div className="space-y-2">
                            <div className="flex justify-between items-center">
                                <label className="text-sm font-medium text-zinc-300">
                                    Password
                                </label>
                                <a href="#" className="text-xs text-zinc-400 hover:text-white transition-colors">
                                    Forgot?
                                </a>
                            </div>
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

                        {/* Login Button */}
                        <button
                            onClick={handleLogin}
                            className="w-full py-3 px-4 rounded-lg bg-white text-black font-semibold
                            hover:bg-zinc-200 active:scale-[0.98] transition-all duration-200 mt-2"
                        >
                            Sign in
                        </button>
                    </div>

                    {/* Sign Up Link */}
                    <p className="text-center text-sm text-zinc-500 mt-8">
                        Don't have an account?{" "}
                        <Link href="/register" className="text-white font-medium hover:text-zinc-300 transition-colors">
                            Create one
                        </Link>
                    </p>
                </div>
            </div>
        </div>
    );

}
