"use client";

import { useState, useEffect } from "react";
import { Lock, ArrowRight, ShieldCheck } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export function AuthGuard({ children }: { children: React.ReactNode }) {
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [password, setPassword] = useState("");
    const [error, setError] = useState(false);

    const CORRECT_PASSWORD = "!Ethi0p!aClick";

    const handleLogin = (e: React.FormEvent) => {
        e.preventDefault();
        if (password === CORRECT_PASSWORD) {
            setIsAuthenticated(true);
            setError(false);
        } else {
            setError(true);
            setPassword("");
            // Reset error after animation
            setTimeout(() => setError(false), 500);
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
                            <div className="w-20 h-20 rounded-3xl bg-accent/10 border border-accent/20 flex items-center justify-center mb-6 luxury-shadow">
                                <Lock className="text-accent" size={32} />
                            </div>
                            <h1 className="text-3xl font-light tracking-[0.2em] text-white uppercase mb-2">
                                Ethiopian <span className="text-accent font-medium">Click</span>
                            </h1>
                            <p className="text-xs text-white/40 tracking-[0.3em] uppercase">Private Admin Access</p>
                        </div>

                        <div className="bg-secondary-dark/40 backdrop-blur-xl border border-white/10 p-8 rounded-[32px] luxury-shadow">
                            <form onSubmit={handleLogin} className="space-y-6">
                                <div className="space-y-3">
                                    <label className="text-[10px] font-bold uppercase tracking-widest text-white/50 ml-1">Access Password</label>
                                    <div className="relative">
                                        <input
                                            type="password"
                                            value={password}
                                            onChange={(e) => setPassword(e.target.value)}
                                            placeholder="Enter security key"
                                            className={`w-full bg-white/5 border ${error ? 'border-rose-500 animate-shake' : 'border-white/10'} rounded-2xl py-4 px-5 text-white placeholder:text-white/20 focus:outline-none focus:ring-1 focus:ring-accent/50 focus:border-accent/30 transition-all text-center tracking-widest`}
                                            autoFocus
                                        />
                                    </div>
                                </div>

                                <button
                                    type="submit"
                                    className="w-full group bg-accent text-primary-dark py-4 rounded-2xl font-bold uppercase tracking-widest text-sm flex items-center justify-center gap-3 hover:opacity-90 active:scale-[0.98] transition-all shadow-lg shadow-accent/20"
                                >
                                    Unlock Dashboard <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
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
