"use client";

import { useState, useRef } from "react";
import {
    Plus,
    Search,
    Play,
    Trash2,
    Heart,
    Eye,
    MoreVertical,
    X,
    Upload,
    Check,
    ChevronRight,
    Film
} from "lucide-react";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";

const initialVideos = [
    {
        id: 1,
        title: "Habesha Silk Showcase",
        product: "Luxury Habesha Dress",
        likes: 1240,
        views: 5200,
        thumbnail: "https://images.unsplash.com/photo-1518117768404-f4437de61317?auto=format&fit=crop&q=80&w=400&h=250",
        date: "Dec 25, 2025"
    },
    {
        id: 2,
        title: "Handmade Scarf Process",
        product: "Handwoven Scarf",
        likes: 850,
        views: 3100,
        thumbnail: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&q=80&w=400&h=250",
        date: "Dec 20, 2025"
    },
    {
        id: 3,
        title: "Coffee Ceremony Ritual",
        product: "Ethiopian Coffee Set",
        likes: 2100,
        views: 8400,
        thumbnail: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&q=80&w=400&h=250",
        date: "Dec 18, 2025"
    }
];

const availableProducts = [
    "Luxury Habesha Dress",
    "Handwoven Scarf",
    "Ethiopian Coffee Set",
    "Leather Handbag",
    "Silver Cross Necklace"
];

export default function VideoManagementPage() {
    const [videos, setVideos] = useState(initialVideos);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState("");
    const [isDragging, setIsDragging] = useState(false);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            console.log("File selected:", file.name);
            // In a real app, you would handle the file upload here. 
            // For now, we'll just log it.
        }
    };

    const handleDelete = (id: number) => {
        setVideos(videos.filter(v => v.id !== id));
    };

    const handleDragOver = (e: React.DragEvent) => {
        e.preventDefault();
        setIsDragging(true);
    };

    const handleDragLeave = () => {
        setIsDragging(false);
    };

    const handleDrop = (e: React.DragEvent) => {
        e.preventDefault();
        setIsDragging(false);
        const files = e.dataTransfer.files;
        if (files && files.length > 0) {
            console.log("File dropped:", files[0].name);
        }
    };

    return (
        <div className="space-y-10">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <h1 className="text-xl sm:text-2xl font-bold tracking-tight">Video Content</h1>
                    <p className="text-xs sm:text-sm text-muted-foreground mt-1">Manage product showcases and promotional videos</p>
                </div>
                <button
                    onClick={() => setIsModalOpen(true)}
                    className="w-full sm:w-auto bg-accent text-primary-dark px-6 py-2.5 rounded-xl font-bold text-sm flex items-center justify-center gap-2 hover:opacity-90 transition-all shadow-lg shadow-accent/20"
                >
                    <Plus size={18} /> Upload Video
                </button>
            </div>

            <div className="flex items-center gap-4">
                <div className="relative flex-1 max-w-md">
                    <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" />
                    <input
                        type="text"
                        placeholder="Search videos or products..."
                        className="w-full bg-card border border-border rounded-2xl py-3 pl-12 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-accent/20 transition-all luxury-shadow"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                    />
                </div>
                <div className="hidden md:flex gap-2">
                    <button className="px-4 py-2 text-xs font-bold uppercase tracking-widest text-accent bg-accent/10 rounded-lg">All</button>
                    <button className="px-4 py-2 text-xs font-bold uppercase tracking-widest text-muted-foreground hover:text-foreground">Trending</button>
                    <button className="px-4 py-2 text-xs font-bold uppercase tracking-widest text-muted-foreground hover:text-foreground">Recent</button>
                </div>
            </div>

            {/* Videos Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {videos.map((video) => (
                    <motion.div
                        layout
                        key={video.id}
                        className="group bg-card border border-border rounded-3xl overflow-hidden luxury-shadow transition-all hover:border-accent/40"
                    >
                        <div className="relative aspect-video">
                            <img src={video.thumbnail} alt="" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                <div className="w-14 h-14 rounded-full bg-white/20 backdrop-blur-md border border-white/30 flex items-center justify-center text-white">
                                    <Play size={24} fill="white" />
                                </div>
                            </div>
                            <div className="absolute top-4 right-4 z-10">
                                <button className="p-2.5 rounded-xl bg-black/60 backdrop-blur-md text-white hover:bg-rose-500 transition-colors">
                                    <Trash2 size={16} onClick={() => handleDelete(video.id)} />
                                </button>
                            </div>
                            <div className="absolute bottom-4 left-4 z-10 px-3 py-1 rounded-full bg-black/60 backdrop-blur-md text-[10px] text-white font-bold uppercase tracking-tighter">
                                {video.date}
                            </div>
                        </div>

                        <div className="p-6">
                            <div className="flex items-center justify-between mb-2">
                                <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-accent">{video.product}</span>
                            </div>
                            <h3 className="text-lg font-bold tracking-tight mb-4 group-hover:text-accent transition-colors">{video.title}</h3>

                            <div className="flex items-center justify-between pt-4 border-t border-border">
                                <div className="flex items-center gap-4 text-muted-foreground text-xs font-medium">
                                    <span className="flex items-center gap-1.5"><Heart size={14} className="text-rose-500" /> {video.likes.toLocaleString()}</span>
                                    <span className="flex items-center gap-1.5"><Eye size={14} /> {video.views.toLocaleString()}</span>
                                </div>
                                <button className="flex items-center gap-1 text-xs font-bold uppercase tracking-widest text-muted-foreground hover:text-accent transition-colors">
                                    Edit <ChevronRight size={14} />
                                </button>
                            </div>
                        </div>
                    </motion.div>
                ))}

                {/* Upload Card */}
                <button
                    onClick={() => setIsModalOpen(true)}
                    className="border-2 border-dashed border-border rounded-3xl flex flex-col items-center justify-center gap-4 p-8 bg-secondary-dark/5 dark:bg-white/5 hover:bg-accent/5 hover:border-accent/40 transition-all group min-h-[350px]"
                >
                    <div className="w-16 h-16 rounded-2xl bg-secondary-dark/10 dark:bg-white/10 flex items-center justify-center text-muted-foreground group-hover:text-accent group-hover:bg-accent/10 transition-all">
                        <Plus size={32} />
                    </div>
                    <div className="text-center">
                        <h4 className="font-bold text-lg mb-1">Add New Reel</h4>
                        <p className="text-xs text-muted-foreground uppercase tracking-widest">Showcase your products</p>
                    </div>
                </button>
            </div>

            {/* Upload Modal */}
            <AnimatePresence>
                {isModalOpen && (
                    <>
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setIsModalOpen(false)}
                            className="fixed inset-0 z-[60] bg-black/60 backdrop-blur-sm"
                        />
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.9, y: 20 }}
                            className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-[70] w-full max-w-xl bg-card border border-border rounded-[32px] overflow-hidden luxury-shadow"
                        >
                            <div className="p-8 border-b border-border flex items-center justify-between bg-secondary-dark/5 dark:bg-white/5">
                                <div className="flex items-center gap-3">
                                    <div className="p-3 bg-accent/20 rounded-2xl text-accent">
                                        <Film size={24} />
                                    </div>
                                    <div>
                                        <h2 className="text-xl font-bold tracking-tight">Upload Showcase</h2>
                                        <p className="text-xs text-muted-foreground mt-0.5 uppercase tracking-widest">Video Content Manager</p>
                                    </div>
                                </div>
                                <button
                                    onClick={() => setIsModalOpen(false)}
                                    className="p-2 rounded-xl hover:bg-secondary-dark/10 dark:hover:bg-white/10 text-muted-foreground transition-all"
                                >
                                    <X size={24} />
                                </button>
                            </div>

                            <div className="p-8 space-y-6">
                                <div className="space-y-4">
                                    <label className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Select Product</label>
                                    <div className="relative">
                                        <select
                                            defaultValue=""
                                            className="w-full bg-secondary-dark/5 dark:bg-white/5 border border-border rounded-xl py-4 px-4 text-sm focus:outline-none focus:ring-1 focus:ring-accent transition-all appearance-none cursor-pointer text-foreground"
                                        >
                                            <option value="" disabled className="bg-card text-foreground">Related Product</option>
                                            {availableProducts.map((p, i) => (
                                                <option key={i} value={p} className="bg-card text-foreground py-2 outline-none">{p}</option>
                                            ))}
                                        </select>
                                        <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-muted-foreground">
                                            <ChevronRight className="rotate-90" size={16} />
                                        </div>
                                    </div>
                                </div>

                                <div className="space-y-4">
                                    <label className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Video Asset</label>
                                    <div
                                        onClick={() => fileInputRef.current?.click()}
                                        onDragOver={handleDragOver}
                                        onDragLeave={handleDragLeave}
                                        onDrop={handleDrop}
                                        className={cn(
                                            "aspect-video rounded-3xl border-2 border-dashed flex flex-col items-center justify-center gap-4 transition-all cursor-pointer group py-10",
                                            isDragging ? "bg-accent/10 border-accent scale-[1.02]" : "bg-secondary-dark/5 dark:bg-white/5 border-border hover:bg-accent/5 hover:border-accent/40"
                                        )}
                                    >
                                        <input
                                            type="file"
                                            ref={fileInputRef}
                                            className="hidden"
                                            accept="video/*"
                                            onChange={handleFileChange}
                                        />
                                        <div className={cn(
                                            "w-14 h-14 rounded-full flex items-center justify-center transition-all",
                                            isDragging ? "bg-accent text-primary-dark" : "bg-secondary-dark/10 dark:bg-white/10 text-muted-foreground group-hover:text-accent group-hover:bg-accent/10"
                                        )}>
                                            <Upload size={28} />
                                        </div>
                                        <div className="text-center">
                                            <p className="text-sm font-semibold">{isDragging ? "Drop your video now" : "Click to upload or drag and drop"}</p>
                                            <p className="text-[10px] text-muted-foreground mt-1 uppercase tracking-tighter">MP4, MOV (Max 50MB, Recommended 9:16)</p>
                                        </div>
                                    </div>
                                </div>

                                <div className="space-y-4">
                                    <label className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Display Title</label>
                                    <input
                                        type="text"
                                        placeholder="e.g. Traditional Dress Showcase"
                                        className="w-full bg-secondary-dark/5 dark:bg-white/5 border border-border rounded-xl py-4 px-4 text-sm focus:outline-none focus:ring-1 focus:ring-accent transition-all"
                                    />
                                </div>
                            </div>

                            <div className="p-8 bg-secondary-dark/5 dark:bg-white/5 border-t border-border flex gap-4">
                                <button
                                    onClick={() => setIsModalOpen(false)}
                                    className="flex-1 py-4 rounded-2xl border border-border text-sm font-bold uppercase tracking-widest hover:bg-secondary-dark/10 dark:hover:bg-white/10 transition-all"
                                >
                                    Cancel
                                </button>
                                <button
                                    onClick={() => setIsModalOpen(false)}
                                    className="flex-[2] py-4 rounded-2xl bg-accent text-primary-dark text-sm font-bold uppercase tracking-widest hover:opacity-90 transition-all flex items-center justify-center gap-2 shadow-lg shadow-accent/20"
                                >
                                    <Check size={18} /> Publish Reel
                                </button>
                            </div>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>
        </div>
    );
}
