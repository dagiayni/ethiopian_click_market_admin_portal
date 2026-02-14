"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
    Inbox,
    Package,
    Video,
    BarChart3,
    Bell,
    Settings,
    Menu,
    X,
    ChevronRight,
    UserCircle,
    LogOut
} from "lucide-react";
import { cn } from "../lib/utils";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

const menuItems = [
    {
        title: "Client Management",
        items: [
            { title: "Inbox", icon: Inbox, href: "/client-management/inbox", active: true },
            { title: "Client Requests", icon: UserCircle, href: "#", active: false, badge: "Soon" },
        ],
    },
    {
        title: "Product Management",
        items: [
            { title: "Product CRUD", icon: Package, href: "/product-management/products", active: true },
            { title: "Video Management", icon: Video, href: "/product-management/videos", active: true },
        ],
    },
    {
        title: "Other Sections",
        items: [
            { title: "Analytics", icon: BarChart3, href: "#", active: false, badge: "Soon" },
            { title: "Notifications", icon: Bell, href: "#", active: false, badge: "Soon" },
            { title: "Settings", icon: Settings, href: "#", active: false, badge: "Soon" },
        ],
    },
];

export function Sidebar() {
    const [isOpen, setIsOpen] = useState(false);
    const [showLogout, setShowLogout] = useState(false);
    const [adminInfo, setAdminInfo] = useState({ name: "Admin User", phone: "+251911000000" });
    const pathname = usePathname();

    useEffect(() => {
        if (typeof window !== "undefined") {
            const name = localStorage.getItem("admin_name");
            const phone = localStorage.getItem("admin_phone");
            if (name && phone) {
                setAdminInfo({ name, phone });
            }
        }
    }, []);

    // Close sidebar on navigation on mobile
    useEffect(() => {
        setIsOpen(false);
    }, [pathname]);

    const handleLogout = () => {
        localStorage.removeItem("admin_token");
        localStorage.removeItem("admin_name");
        localStorage.removeItem("admin_phone");
        window.location.reload();
    };

    return (
        <>
            {/* Mobile Hamburger */}
            <div className="fixed top-3 left-4 z-50 lg:hidden">
                <button
                    onClick={() => setIsOpen(!isOpen)}
                    className="p-2 bg-sidebar rounded-md luxury-shadow border border-border text-foreground"
                >
                    {isOpen ? <X size={20} /> : <Menu size={20} />}
                </button>
            </div>

            {/* Backdrop for mobile */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setIsOpen(false)}
                        className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm lg:hidden"
                    />
                )}
            </AnimatePresence>

            {/* Sidebar Content */}
            <motion.aside
                initial={false}
                animate={{
                    x: (isOpen || typeof window !== 'undefined' && window.innerWidth >= 1024) ? 0 : "-100%"
                }}
                transition={{ type: "spring", damping: 30, stiffness: 300 }}
                className="fixed top-0 left-0 z-40 h-full w-72 bg-sidebar border-r border-border overflow-y-auto lg:translate-x-0"
            >
                <div className="flex flex-col h-full py-8 px-6">
                    {/* Logo - Adjusted for mobile hamburger space */}
                    <div className="mb-10 px-2 pt-10 lg:pt-0 flex items-center gap-3">
                        <Image src="/logo.png" alt="Logo" width={40} height={40} className="w-10 h-10 object-contain rounded-lg shadow-accent/10 shadow-lg" />
                        <div className="flex flex-col">
                            <h2 className="text-sm font-light tracking-[0.2em] text-foreground uppercase">
                                Ethiopian <span className="text-accent font-medium leading-none">Market</span>
                            </h2>
                            <p className="text-[9px] text-muted-foreground tracking-widest mt-1 uppercase">Admin Access</p>
                        </div>
                    </div>

                    {/* Navigation Items */}
                    <nav className="flex-1 space-y-8">
                        {menuItems.map((group, idx) => (
                            <div key={idx} className="space-y-4">
                                <h3 className="text-[11px] font-semibold text-muted-foreground/50 uppercase tracking-[0.15em] px-2">
                                    {group.title}
                                </h3>
                                <div className="space-y-1">
                                    {group.items.map((item, itemIdx) => (
                                        <div key={itemIdx}>
                                            {item.active ? (
                                                <Link
                                                    href={item.href}
                                                    className={cn(
                                                        "group flex items-center justify-between px-3 py-2.5 rounded-lg transition-all duration-200",
                                                        pathname === item.href
                                                            ? "bg-accent text-primary-dark shadow-sm"
                                                            : "text-muted-foreground hover:bg-secondary-dark/5 hover:text-foreground dark:hover:bg-white/5"
                                                    )}
                                                >
                                                    <div className="flex items-center gap-3">
                                                        <item.icon size={18} className={cn(
                                                            pathname === item.href ? "text-primary-dark" : "text-muted-foreground group-hover:text-foreground"
                                                        )} />
                                                        <span className="text-sm font-medium tracking-wide">
                                                            {item.title}
                                                        </span>
                                                    </div>
                                                    {pathname === item.href && (
                                                        <motion.div layoutId="active-nav-indicator">
                                                            <ChevronRight size={14} />
                                                        </motion.div>
                                                    )}
                                                </Link>
                                            ) : (
                                                <div
                                                    className="flex items-center justify-between px-3 py-2.5 rounded-lg opacity-40 cursor-not-allowed group"
                                                >
                                                    <div className="flex items-center gap-3">
                                                        <item.icon size={18} className="text-muted-foreground" />
                                                        <span className="text-sm font-medium tracking-wide">
                                                            {item.title}
                                                        </span>
                                                    </div>
                                                    <span className="text-[9px] font-bold uppercase tracking-tighter bg-secondary-dark/10 dark:bg-white/10 px-1.5 py-0.5 rounded-sm">
                                                        {item.badge}
                                                    </span>
                                                </div>
                                            )}
                                        </div>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </nav>

                    {/* Footer / User Profile */}
                    <div className="mt-auto pt-8 border-t border-border relative">
                        <AnimatePresence>
                            {showLogout && (
                                <motion.div
                                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                                    animate={{ opacity: 1, y: 0, scale: 1 }}
                                    exit={{ opacity: 0, y: 10, scale: 0.95 }}
                                    className="absolute bottom-full left-0 w-full mb-4 p-2 bg-card border border-border rounded-2xl shadow-2xl z-50"
                                >
                                    <button
                                        onClick={handleLogout}
                                        className="w-full flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-rose-500/10 text-rose-500 transition-all font-bold text-xs uppercase tracking-widest"
                                    >
                                        <LogOut size={16} /> Logout Account
                                    </button>
                                </motion.div>
                            )}
                        </AnimatePresence>

                        <button
                            onClick={() => setShowLogout(!showLogout)}
                            className={cn(
                                "w-full flex items-center gap-3 px-2 py-3 rounded-2xl transition-all duration-200 text-left",
                                showLogout ? "bg-secondary-dark/10 dark:bg-white/10" : "hover:bg-secondary-dark/5 dark:hover:bg-white/5"
                            )}
                        >
                            <div className="w-10 h-10 rounded-full bg-accent/20 flex items-center justify-center border border-accent/30 flex-shrink-0">
                                <UserCircle className="text-accent" size={24} />
                            </div>
                            <div className="flex flex-col min-w-0 pr-2">
                                <span className="text-sm font-semibold truncate">{adminInfo.name}</span>
                                <span className="text-[10px] text-muted-foreground truncate">{adminInfo.phone}</span>
                            </div>
                        </button>
                    </div>
                </div>
            </motion.aside>
        </>
    );
}
