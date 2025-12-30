"use client";

import { useTheme } from "next-themes";
import { Sun, Moon, Search, Bell } from "lucide-react";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";

export function Navbar() {
    const { theme, setTheme } = useTheme();
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    if (!mounted) return null;

    return (
        <header className="sticky top-0 z-30 flex h-16 sm:h-20 w-full items-center justify-between px-4 sm:px-6 lg:px-10 bg-background/80 backdrop-blur-md border-b border-border">
            {/* Search Bar - Hidden on Mobile */}
            <div className="hidden md:flex flex-1 max-w-md">
                <div className="relative w-full group">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground group-focus-within:text-accent transition-colors" size={18} />
                    <input
                        type="text"
                        placeholder="Search dashboard..."
                        className="w-full bg-secondary-dark/5 dark:bg-white/5 border border-border rounded-full py-2.5 pl-10 pr-4 text-sm focus:outline-none focus:ring-1 focus:ring-accent/50 focus:border-accent/50 transition-all"
                    />
                </div>
            </div>

            <div className="flex-1 lg:hidden" />

            {/* Right Side Actions */}
            <div className="flex items-center gap-2 sm:gap-4 ml-auto">
                {/* Mobile Search Toggle - Placeholder */}
                <button className="md:hidden p-2.5 rounded-full hover:bg-secondary-dark/5 dark:hover:bg-white/5 text-muted-foreground">
                    <Search size={20} />
                </button>

                <button className="relative p-2.5 rounded-full hover:bg-secondary-dark/5 dark:hover:bg-white/5 text-muted-foreground transition-all">
                    <Bell size={20} />
                    <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-accent rounded-full border-2 border-background" />
                </button>

                {/* Theme Toggle */}
                <div className="h-8 w-[1px] bg-border mx-1" />

                <button
                    onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                    className="relative inline-flex h-10 w-20 items-center justify-center rounded-full bg-secondary-dark/5 dark:bg-white/5 border border-border p-1 transition-colors hover:border-accent/30"
                >
                    <motion.div
                        animate={{ x: theme === "dark" ? 20 : -20 }}
                        transition={{ type: "spring", stiffness: 500, damping: 30 }}
                        className="absolute z-10 h-8 w-8 rounded-full bg-accent flex items-center justify-center shadow-lg"
                    >
                        {theme === "dark" ? (
                            <Moon size={14} className="text-primary-dark outline-none" />
                        ) : (
                            <Sun size={14} className="text-primary-dark outline-none" />
                        )}
                    </motion.div>
                    <div className="flex w-full justify-between px-3 text-muted-foreground/40">
                        <Sun size={14} />
                        <Moon size={14} />
                    </div>
                </button>
            </div>
        </header>
    );
}
