"use client";

import { useState, useEffect } from "react";
import { adminApi } from "@/lib/api";
import {
    Search,
    MoreHorizontal,
    Trash2,
    CheckCircle2,
    Mail,
    Clock,
    Phone,
    Paperclip,
    Send,
    ChevronRight,
    MessageSquare
} from "lucide-react";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";

const initialMessages = [
    {
        id: 1,
        sender: "Abebe Kebede",
        phone: "+251 911 123 456",
        preview: "I'm interested in the traditional Habesha dress. Is it available in size M?",
        content: "Greetings! I saw the traditional Habesha dress on your platform and I'm really interested. Could you please let me know if it's available in size M? Also, what is the estimated delivery time to Addis Ababa?",
        time: "10:30 AM",
        date: "Dec 29",
        unread: true,
        category: "Product Inquiry"
    },
    {
        id: 2,
        sender: "Sara Tekle",
        phone: "+251 944 567 890",
        preview: "Can you provide more details about the shipping costs to Bahir Dar?",
        content: "Hello, I'm looking to buy a couple of items. Can you provide more details about the shipping costs to Bahir Dar? Are there any discounts for bulk orders?",
        time: "Yesterday",
        date: "Dec 28",
        unread: false,
        category: "Shipping"
    },
    {
        id: 3,
        sender: "Mulugeta Assefa",
        phone: "+251 922 987 654",
        preview: "Issues with my recent payment. The transaction failed but money was deducted.",
        content: "I tried to make a payment for order #EC-9982 but it failed on the website. However, the money was deducted from my bank account. Please help!",
        time: "2 days ago",
        date: "Dec 27",
        unread: false,
        category: "Support"
    }
];

export default function InboxPage() {
    const [messages, setMessages] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [selectedId, setSelectedId] = useState<number | null>(null);
    const [searchQuery, setSearchQuery] = useState("");
    const [mobileView, setMobileView] = useState<'list' | 'detail'>('list');

    useEffect(() => {
        fetchMessages();
    }, []);

    const fetchMessages = async () => {
        try {
            setLoading(true);
            const data = await adminApi.getMessages();
            setMessages(data);
            setError(null);
            if (data.length > 0 && !selectedId) {
                setSelectedId(data[0].id);
            }
        } catch (err: any) {
            setError(err.message || "Failed to load messages");
            console.error("Failed to fetch messages:", err);
        } finally {
            setLoading(false);
        }
    };

    const selectedMessage = messages.find(m => m.id === selectedId);

    const handleSelectMessage = async (id: number) => {
        setSelectedId(id);
        setMobileView('detail');

        const msg = messages.find(m => m.id === id);
        if (msg && !msg.is_read) {
            try {
                await adminApi.markMessageRead(id);
                setMessages(messages.map(m => m.id === id ? { ...m, is_read: 1 } : m));
            } catch (err) {
                console.error("Failed to mark message as read:", err);
            }
        }
    };

    const filteredMessages = messages.filter(m =>
        (m.sender_name || "Unknown").toLowerCase().includes(searchQuery.toLowerCase()) ||
        m.message.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return (
        <div className="h-[calc(100vh-140px)] sm:h-[calc(100vh-160px)] flex flex-col gap-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <h1 className="text-xl sm:text-2xl font-bold tracking-tight">Support Inbox</h1>
                    <p className="text-xs sm:text-sm text-muted-foreground mt-1">Manage client messages and inquiries</p>
                </div>
                <div className="flex items-center gap-3">
                    <div className="relative w-full sm:w-64">
                        <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                        <input
                            type="text"
                            placeholder="Search messages..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full bg-card border border-border rounded-xl py-2 pl-10 pr-4 text-sm focus:outline-none focus:ring-1 focus:ring-accent transition-all"
                        />
                    </div>
                </div>
            </div>

            {loading ? (
                <div className="flex-1 flex items-center justify-center text-muted-foreground uppercase tracking-widest text-xs">Loading inbox...</div>
            ) : error ? (
                <div className="flex-1 flex flex-col items-center justify-center text-rose-500 gap-4 uppercase tracking-widest text-xs">
                    <p>Error: {error}</p>
                    <button onClick={fetchMessages} className="text-accent underline">Retry</button>
                </div>
            ) : (
                <div className="flex-1 flex gap-6 overflow-hidden relative">
                    {/* Message List */}
                    <div className={cn(
                        "flex flex-col bg-card border border-border rounded-2xl overflow-hidden luxury-shadow transition-all duration-300",
                        mobileView === 'list' ? "w-full lg:w-96 flex" : "hidden lg:flex lg:w-96"
                    )}>
                        <div className="p-4 border-b border-border flex items-center justify-between bg-secondary-dark/5 dark:bg-white/5">
                            <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Recent Messages</span>
                            <span className="bg-accent text-primary-dark text-[10px] font-bold px-2 py-0.5 rounded-full">
                                {messages.filter(m => !m.is_read).length} New
                            </span>
                        </div>
                        <div className="flex-1 overflow-y-auto">
                            {messages.length === 0 ? (
                                <div className="flex flex-col items-center justify-center h-full text-muted-foreground p-6 text-center opacity-50">
                                    <Mail size={40} className="mb-4" />
                                    <p className="text-sm font-medium uppercase tracking-widest">No messages yet</p>
                                </div>
                            ) : filteredMessages.length === 0 ? (
                                <div className="p-4 text-center text-sm text-muted-foreground">
                                    No messages match your search.
                                </div>
                            ) : (
                                filteredMessages.map((msg) => (
                                    <button
                                        key={msg.id}
                                        onClick={() => handleSelectMessage(msg.id)}
                                        className={cn(
                                            "w-full text-left p-4 border-b border-border transition-all hover:bg-secondary-dark/5 dark:hover:bg-white/5 flex gap-4",
                                            selectedId === msg.id ? "bg-accent/10 border-l-4 border-l-accent" : "border-l-4 border-l-transparent"
                                        )}
                                    >
                                        <div className="flex-1 min-w-0">
                                            <div className="flex justify-between items-start mb-1">
                                                <span className={cn("text-sm font-semibold truncate", !msg.is_read && "text-accent")}>
                                                    {msg.sender_name || "Client #" + msg.sender_id}
                                                </span>
                                                <span className="text-[10px] text-muted-foreground whitespace-nowrap ml-2">
                                                    {new Date(msg.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                                </span>
                                            </div>
                                            <p className={cn("text-xs line-clamp-2", !msg.is_read ? "text-foreground font-medium" : "text-muted-foreground")}>
                                                {msg.message}
                                            </p>
                                        </div>
                                    </button>
                                ))
                            )}
                        </div>
                    </div>

                    {/* Message Detail */}
                    <div className={cn(
                        "flex-1 flex flex-col bg-card border border-border rounded-2xl overflow-hidden luxury-shadow transition-all duration-300",
                        mobileView === 'detail' ? "flex w-full" : "hidden lg:flex"
                    )}>
                        <AnimatePresence mode="wait">
                            {selectedMessage ? (
                                <motion.div
                                    key={selectedMessage.id}
                                    initial={{ opacity: 0, x: 20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: -20 }}
                                    transition={{ duration: 0.3 }}
                                    className="flex flex-col h-full"
                                >
                                    {/* Header */}
                                    <div className="p-4 sm:p-6 border-b border-border flex items-center justify-between">
                                        <div className="flex items-center gap-3 sm:gap-4">
                                            <button
                                                onClick={() => setMobileView('list')}
                                                className="lg:hidden p-2 -ml-2 rounded-lg hover:bg-secondary-dark/5 dark:hover:bg-white/5"
                                            >
                                                <ChevronRight className="rotate-180" size={20} />
                                            </button>
                                            <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-accent/20 flex items-center justify-center text-accent font-bold text-base sm:text-lg">
                                                {(selectedMessage.sender_name || "C").charAt(0)}
                                            </div>
                                            <div className="min-w-0">
                                                <h3 className="font-bold text-sm sm:text-lg truncate">{selectedMessage.sender_name || "Client #" + selectedMessage.sender_id}</h3>
                                                <div className="flex flex-wrap items-center gap-2 sm:gap-3 text-[10px] sm:text-xs text-muted-foreground mt-0.5">
                                                    <span className="flex items-center gap-1"><Clock size={10} /> {new Date(selectedMessage.created_at).toLocaleString()}</span>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-1 sm:gap-2">
                                            <button className="p-2 rounded-lg hover:bg-secondary-dark/5 dark:hover:bg-white/5 text-muted-foreground transition-all">
                                                <Trash2 size={18} />
                                            </button>
                                            <button className="p-2 rounded-lg hover:bg-secondary-dark/5 dark:hover:bg-white/5 text-muted-foreground transition-all">
                                                <MoreHorizontal size={18} />
                                            </button>
                                        </div>
                                    </div>

                                    {/* Content */}
                                    <div className="flex-1 overflow-y-auto p-4 sm:p-8">
                                        <div className="max-w-3xl">
                                            <div className="bg-secondary-dark/5 dark:bg-white/5 border border-border rounded-2xl p-4 sm:p-6">
                                                <p className="text-sm sm:text-foreground leading-relaxed">
                                                    {selectedMessage.message}
                                                </p>
                                            </div>

                                            {/* Quick Actions section */}
                                            <div className="mt-8 sm:mt-10 flex flex-col gap-4">
                                                <div className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground ml-1">Quick Contact with {selectedMessage.sender_name || "Client"}</div>
                                                <div className="flex items-center gap-4">
                                                    <a
                                                        href={`tel:${selectedMessage.sender_phone}`}
                                                        className="w-16 h-16 rounded-2xl bg-accent text-primary-dark flex items-center justify-center hover:scale-105 transition-transform shadow-lg shadow-accent/20"
                                                        title="Call Client"
                                                    >
                                                        <Phone size={24} />
                                                    </a>
                                                    <button
                                                        className="w-16 h-16 rounded-2xl bg-white/5 border border-border text-foreground flex items-center justify-center hover:bg-white/10 transition-all"
                                                        title="Message Client"
                                                    >
                                                        <MessageSquare size={24} />
                                                    </button>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </motion.div>
                            ) : (
                                <div className="flex-1 flex flex-col items-center justify-center text-muted-foreground p-10 text-center">
                                    <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-secondary-dark/5 dark:bg-white/5 flex items-center justify-center mb-6">
                                        <Mail size={32} className="opacity-20" />
                                    </div>
                                    <h3 className="text-lg sm:text-xl font-semibold mb-2">No message selected</h3>
                                    <p className="max-w-xs text-xs sm:text-sm">Select a conversation from the left to read and respond to client inquiries.</p>
                                </div>
                            )}
                        </AnimatePresence>
                    </div>
                </div>
            )}
        </div>
    );
}
