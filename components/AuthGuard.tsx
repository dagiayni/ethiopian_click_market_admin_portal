"use client";

import { useState, useEffect } from "react";
import { Lock, ArrowRight, ShieldCheck, Phone, Key } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { adminApi } from "@/lib/api";
import Image from "next/image";

export function AuthGuard({ children }: { children: React.ReactNode }) {
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [phoneNumber, setPhoneNumber] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState(false);
    const [isLoading, setIsLoading] = useState(false);

    useEffect(() => {
        const token = localStorage.getItem("admin_token");
        if (token) {
            setIsAuthenticated(true);
        }
    }, []);

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        setError(false);

        try {
            // Prepend +251 and strip leading zero if user entered it
            const cleanPhone = phoneNumber.replace(/^0+/, '').replace(/\s+/g, '');
            const fullPhone = `+251${cleanPhone}`;

            const response = await adminApi.login(fullPhone, password);
            if (response.token) {
                localStorage.setItem("admin_token", response.token);
                localStorage.setItem("admin_name", response.user?.name || "Admin User");
                localStorage.setItem("admin_phone", response.user?.phone_number || fullPhone);
                setIsAuthenticated(true);
            } else {
                throw new Error("Login failed");
            }
        } catch (err) {
            setError(true);
            setPassword("");
            setTimeout(() => setError(false), 2000);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <AnimatePresence mode="wait">
            {!isAuthenticated ? (
                <motion.div
                    key="login"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="fixed inset-0 z-[10000] flex items-center justify-center bg-primary-dark p-6"
                >
                    {/* Subtle Background Pattern */}
                    <div className="absolute inset-0 opacity-5 pointer-events-none">
                        <div className="absolute inset-0" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, #FFCB74 1px, transparent 0)', backgroundSize: '40px 40px' }} />
                    </div>

                    <motion.div
                        initial={{ y: 20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ delay: 0.2, duration: 0.8 }}
                        className="w-full max-w-md"
                    >
                        <div className="flex flex-col items-center text-center mb-10">
                            <div className="mb-6 luxury-shadow scale-110">
                                <Image src="/logo.png" alt="Logo" width={80} height={80} className="w-20 h-20 object-contain rounded-2xl" />
                            </div>
                            <h1 className="text-3xl font-light tracking-[0.2em] text-white uppercase mb-2">
                                Ethiopian <span className="text-accent font-medium">Click Market</span>
                            </h1>
                            <p className="text-xs text-white/40 tracking-[0.3em] uppercase">Private Admin Access</p>
                        </div>

                        <div className="bg-secondary-dark/40 backdrop-blur-xl border border-white/10 p-8 rounded-[32px] luxury-shadow">
                            <form onSubmit={handleLogin} className="space-y-6">
                                <div className="space-y-3">
                                    <label className="text-[10px] font-bold uppercase tracking-widest text-white/50 ml-1">Phone Number</label>
                                    <div className="relative flex items-center group">
                                        <div className="absolute left-2 top-2 bottom-2 flex items-center gap-2.5 px-4 bg-white/5 rounded-xl border border-white/10 group-focus-within:border-accent/30 transition-all pointer-events-none">
                                            <span className="text-xl">🇪🇹</span>
                                            <span className="text-[13px] font-black text-accent tracking-tighter">+251</span>
                                        </div>
                                        <input
                                            type="tel"
                                            inputMode="numeric"
                                            value={phoneNumber}
                                            onChange={(e) => {
                                                const val = e.target.value.replace(/\D/g, '');
                                                if (val.length <= 10) setPhoneNumber(val);
                                            }}
                                            placeholder="911 234 567"
                                            className={`w-full bg-white/5 border ${error ? 'border-rose-500 animate-shake' : 'border-white/10'} rounded-2xl py-4 pl-32 pr-5 text-white placeholder:text-white/10 focus:outline-none focus:ring-1 focus:ring-accent/50 focus:border-accent/30 transition-all tracking-[0.25em] font-medium`}
                                            autoFocus
                                        />
                                    </div>
                                </div>

                                <div className="space-y-3">
                                    <label className="text-[10px] font-bold uppercase tracking-widest text-white/50 ml-1">Password</label>
                                    <div className="relative">
                                        <Key className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30" size={16} />
                                        <input
                                            type="password"
                                            value={password}
                                            onChange={(e) => setPassword(e.target.value)}
                                            placeholder="Enter password"
                                            className={`w-full bg-white/5 border ${error ? 'border-rose-500 animate-shake' : 'border-white/10'} rounded-2xl py-4 pl-12 pr-5 text-white placeholder:text-white/20 focus:outline-none focus:ring-1 focus:ring-accent/50 focus:border-accent/30 transition-all tracking-widest`}
                                        />
                                    </div>
                                </div>

                                <button
                                    type="submit"
                                    disabled={isLoading}
                                    className="w-full group bg-accent text-primary-dark py-4 rounded-2xl font-bold uppercase tracking-widest text-sm flex items-center justify-center gap-3 hover:opacity-90 active:scale-[0.98] transition-all shadow-lg shadow-accent/20 disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                    {isLoading ? "Unlocking..." : "Unlock Dashboard"} <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                                </button>
                            </form>
                        </div>

                        <div className="mt-8 flex items-center justify-center gap-2 text-white/20">
                            <ShieldCheck size={14} />
                            <span className="text-[10px] uppercase tracking-widest font-medium">End-to-End Encrypted Portal</span>
                        </div>
                    </motion.div>
                </motion.div>
            ) : (
                <motion.div
                    key="content"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="h-full w-full"
                >
                    {children}
                </motion.div>
            )}
        </AnimatePresence>
    );
}
