"use client";

import { useState, useRef } from "react";
import {
    Plus,
    Search,
    Play,
    Trash2,
    Heart,
    Eye,
    X,
    Upload,
    Check,
    ChevronRight,
    Film
} from "lucide-react";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";
import { useEffect } from "react";
import { adminApi, BASE_URL } from "@/lib/api";

const getVideoUrl = (url: string | null) => {
    if (!url) return "";

    let finalUrl = url;

    if (url.startsWith('http')) {
        if (finalUrl.includes('/uploads/') && !finalUrl.includes('/public/uploads/')) {
            finalUrl = finalUrl.replace('/uploads/', '/public/uploads/');
        }

        // Enforce HTTPS if BASE_URL is https
        if (BASE_URL.startsWith('https') && finalUrl.startsWith('http:')) {
            finalUrl = finalUrl.replace('http:', 'https:');
        }
        return finalUrl;
    }

    let cleanPath = url.replace(/^\//, ''); // Remove leading slash
    if (cleanPath.startsWith('uploads/')) {
        cleanPath = 'public/' + cleanPath;
    }

    finalUrl = `${BASE_URL}/${cleanPath}`;
    return finalUrl;
};

export default function VideoManagementPage() {
    const [videos, setVideos] = useState<any[]>([]);
    const [products, setProducts] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState("");
    const [isDragging, setIsDragging] = useState(false);
    const [isUploading, setIsUploading] = useState(false);
    const [selectedProductId, setSelectedProductId] = useState("");
    const [videoTitle, setVideoTitle] = useState("");
    const [videoFile, setVideoFile] = useState<File | null>(null);
    const [videoPreview, setVideoPreview] = useState<string | null>(null);
    const [playingVideo, setPlayingVideo] = useState<any>(null);
    const [editingVideo, setEditingVideo] = useState<any>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        try {
            setLoading(true);
            const [videoData, productData] = await Promise.all([
                adminApi.getVideos(),
                adminApi.getProducts()
            ]);
            setVideos(videoData);
            setProducts(productData);
            setError(null);
        } catch (err: any) {
            setError(err.message || "Failed to load video content");
            console.error("Failed to fetch data:", err);
        } finally {
            setLoading(false);
        }
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            setVideoFile(file);
            setVideoPreview(URL.createObjectURL(file));
        }
    };

    const resetModal = () => {
        setSelectedProductId("");
        setVideoTitle("");
        setVideoFile(null);
        setVideoPreview(null);
        setEditingVideo(null);
        setIsModalOpen(false);
    };

    const openEditModal = (video: any) => {
        setEditingVideo(video);
        setVideoTitle(video.title || "");
        setSelectedProductId(video.product_id?.toString() || "");
        setIsModalOpen(true);
    };

    const handleDelete = async (id: number) => {
        if (!confirm("Are you sure you want to delete this video?")) return;
        try {
            await adminApi.deleteVideo(id);
            setVideos(videos.filter(v => v.id !== id));
        } catch (err: any) {
            alert("Failed to delete video: " + err.message);
        }
    };

    const handleUpload = async () => {
        if (!selectedProductId || (!videoFile && !editingVideo)) {
            alert("Please select a product and a video file");
            return;
        }

        try {
            setIsUploading(true);
            if (editingVideo) {
                await adminApi.updateVideo(editingVideo.id, {
                    title: videoTitle || "Video Showcase",
                    product_id: selectedProductId
                });
            } else {
                const formData = new FormData();
                formData.append("video", videoFile!);
                formData.append("product_id", selectedProductId);
                formData.append("title", videoTitle || "Video Showcase");
                await adminApi.uploadVideo(formData);
            }
            resetModal();
            fetchData();
        } catch (err: any) {
            alert("Action failed: " + err.message);
        } finally {
            setIsUploading(false);
        }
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
            const file = files[0];
            if (file.type.startsWith('video/')) {
                setVideoFile(file);
                setVideoPreview(URL.createObjectURL(file));
            }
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
                    onClick={() => {
                        resetModal();
                        setIsModalOpen(true);
                    }}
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
            </div>

            {loading ? (
                <div className="text-center py-20 text-muted-foreground uppercase tracking-widest text-xs">Loading media assets...</div>
            ) : error ? (
                <div className="text-center py-20 flex flex-col items-center gap-4">
                    <p className="text-rose-500 uppercase tracking-widest text-xs font-semibold">Error: {error}</p>
                    <button onClick={fetchData} className="text-accent underline text-xs uppercase tracking-widest font-bold">Retry</button>
                </div>
            ) : (
                <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-6">
                    {videos.map((video) => (
                        <motion.div
                            layout
                            key={video.id}
                            className="group bg-card border border-border rounded-[2rem] overflow-hidden luxury-shadow transition-all hover:border-accent/40 flex flex-col h-full"
                        >
                            <div className="relative aspect-[9/16] bg-black overflow-hidden">
                                <video
                                    src={getVideoUrl(video.video_url) + "#t=0.1"}
                                    poster={video.product?.image_url ? getVideoUrl(video.product.image_url) : undefined}
                                    className="w-full h-full object-cover"
                                    preload="metadata"
                                    playsInline
                                    muted
                                />
                                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                    <button
                                        onClick={() => setPlayingVideo(video)}
                                        className="p-4 rounded-full bg-white/20 backdrop-blur-md border border-white/30 text-white hover:scale-110 transition-transform shadow-xl"
                                    >
                                        <Play size={24} fill="white" />
                                    </button>
                                </div>
                                <div className="absolute top-4 right-4 z-10 opacity-0 group-hover:opacity-100 transition-opacity">
                                    <button
                                        onClick={() => handleDelete(video.id)}
                                        className="p-2.5 rounded-xl bg-black/60 backdrop-blur-md text-white hover:bg-rose-500 transition-all border border-white/10"
                                    >
                                        <Trash2 size={16} />
                                    </button>
                                </div>
                                <div className="absolute bottom-4 left-4 z-10 flex flex-wrap gap-2">
                                    <div className="px-3 py-1 rounded-full bg-black/60 backdrop-blur-md text-[9px] text-white font-bold uppercase tracking-widest border border-white/10">
                                        REEL
                                    </div>
                                </div>
                            </div>

                            <div className="p-5 flex flex-col flex-1">
                                <div className="mb-3">
                                    <span className="text-[8px] sm:text-[10px] font-bold uppercase tracking-[0.15em] text-accent block mb-1">
                                        {video.product?.title || "No Linked Product"}
                                    </span>
                                    <h3 className="text-sm sm:text-base font-bold tracking-tight line-clamp-1 sm:line-clamp-2 leading-tight">
                                        {video.title || video.product?.title || "Video Showcase"}
                                    </h3>
                                </div>

                                <div className="mt-auto pt-4 border-t border-border/50 flex items-center justify-between">
                                    <div className="flex items-center gap-3 text-muted-foreground text-[11px] font-bold">
                                        <span className="flex items-center gap-1"><Heart size={14} className="text-rose-500" /> {video.likes_count || 0}</span>
                                        <span className="flex items-center gap-1"><Eye size={14} /> {video.views_count || 0}</span>
                                    </div>
                                    <button
                                        onClick={() => openEditModal(video)}
                                        className="flex items-center gap-1 text-[11px] font-bold uppercase tracking-widest text-muted-foreground hover:text-accent transition-colors"
                                    >
                                        Edit <ChevronRight size={14} />
                                    </button>
                                </div>
                            </div>
                        </motion.div>
                    ))}

                    {/* Upload Card */}
                    <button
                        onClick={() => setIsModalOpen(true)}
                        className="border-2 border-dashed border-border rounded-[1.5rem] sm:rounded-[2rem] flex flex-col items-center justify-center gap-2 sm:gap-4 p-4 sm:p-8 bg-secondary-dark/5 dark:bg-white/5 hover:bg-accent/5 hover:border-accent/40 transition-all group aspect-[9/16]"
                    >
                        <div className="w-10 h-10 sm:w-14 sm:h-14 rounded-xl sm:rounded-2xl bg-secondary-dark/10 dark:bg-white/10 flex items-center justify-center text-muted-foreground group-hover:text-accent group-hover:bg-accent/10 transition-all shadow-sm">
                            <Plus size={24} className="sm:hidden" />
                            <Plus size={32} className="hidden sm:block" />
                        </div>
                        <div className="text-center">
                            <h4 className="font-bold text-sm sm:text-base mb-1">Add Reel</h4>
                            <p className="text-[8px] sm:text-[10px] text-muted-foreground uppercase tracking-widest">Vertical Video</p>
                        </div>
                    </button>
                </div>
            )}

            {/* Upload/Edit Modal */}
            <AnimatePresence>
                {isModalOpen && (
                    <>
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={resetModal}
                            className="fixed inset-0 z-[60] bg-black/60 backdrop-blur-sm"
                        />
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.9, y: 20 }}
                            className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-[70] w-full max-w-xl max-h-[90vh] bg-card border border-border rounded-[32px] overflow-hidden luxury-shadow flex flex-col"
                        >
                            <div className="p-8 border-b border-border flex items-center justify-between bg-secondary-dark/5 dark:bg-white/5 flex-shrink-0">
                                <div className="flex items-center gap-3">
                                    <div className="p-3 bg-accent/20 rounded-2xl text-accent">
                                        <Film size={24} />
                                    </div>
                                    <div>
                                        <h2 className="text-xl font-bold tracking-tight">{editingVideo ? "Edit Details" : "Upload Showcase"}</h2>
                                        <p className="text-xs text-muted-foreground mt-0.5 uppercase tracking-widest">{editingVideo ? "Update Video Metadata" : "Video Content Manager"}</p>
                                    </div>
                                </div>
                                <button
                                    onClick={resetModal}
                                    className="p-2 rounded-xl hover:bg-secondary-dark/10 dark:hover:bg-white/10 text-muted-foreground transition-all"
                                >
                                    <X size={24} />
                                </button>
                            </div>

                            <div className="p-8 space-y-6 overflow-y-auto flex-1 custom-scrollbar">
                                <div className="space-y-4">
                                    <label className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Select Product</label>
                                    <div className="relative">
                                        <select
                                            id="productSelect"
                                            value={selectedProductId}
                                            onChange={(e) => setSelectedProductId(e.target.value)}
                                            className="w-full bg-secondary-dark/5 dark:bg-white/5 border border-border rounded-xl py-4 px-4 text-sm focus:outline-none focus:ring-1 focus:ring-accent transition-all appearance-none cursor-pointer text-foreground"
                                        >
                                            <option value="" disabled className="bg-card text-foreground text-muted-foreground">Select Related Product</option>
                                            {products.map((p) => (
                                                <option key={p.id} value={p.id} className="bg-card text-foreground py-2 outline-none">{p.title}</option>
                                            ))}
                                        </select>
                                        <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-muted-foreground">
                                            <ChevronRight className="rotate-90" size={16} />
                                        </div>
                                    </div>
                                </div>

                                {!editingVideo && (
                                    <div className="space-y-4">
                                        <label className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Video Asset</label>
                                        <div
                                            onClick={() => fileInputRef.current?.click()}
                                            onDragOver={handleDragOver}
                                            onDragLeave={handleDragLeave}
                                            onDrop={handleDrop}
                                            className={cn(
                                                "aspect-[9/16] max-h-[400px] mx-auto w-full max-w-[250px] rounded-3xl border-2 border-dashed flex flex-col items-center justify-center gap-4 transition-all cursor-pointer group relative overflow-hidden",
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
                                            {videoPreview ? (
                                                <div className="absolute inset-0 w-full h-full">
                                                    <video src={videoPreview} className="w-full h-full object-cover" />
                                                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
                                                        <Upload className="text-white" size={32} />
                                                    </div>
                                                </div>
                                            ) : (
                                                <>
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
                                                </>
                                            )}
                                        </div>
                                    </div>
                                )}

                                <div className="space-y-4">
                                    <label className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Display Title (Notes)</label>
                                    <input
                                        id="videoTitle"
                                        type="text"
                                        value={videoTitle}
                                        onChange={(e) => setVideoTitle(e.target.value)}
                                        placeholder="e.g. Traditional Dress Showcase"
                                        className="w-full bg-secondary-dark/5 dark:bg-white/5 border border-border rounded-xl py-4 px-4 text-sm focus:outline-none focus:ring-1 focus:ring-accent transition-all"
                                    />
                                </div>
                            </div>

                            <div className="p-8 bg-secondary-dark/5 dark:bg-white/5 border-t border-border flex gap-4 flex-shrink-0">
                                <button
                                    onClick={resetModal}
                                    className="flex-1 py-4 rounded-2xl border border-border text-sm font-bold uppercase tracking-widest hover:bg-secondary-dark/10 dark:hover:bg-white/10 transition-all"
                                >
                                    Cancel
                                </button>
                                <button
                                    onClick={handleUpload}
                                    disabled={isUploading}
                                    className="flex-[2] py-4 rounded-2xl bg-accent text-primary-dark text-sm font-bold uppercase tracking-widest hover:opacity-90 disabled:opacity-50 transition-all flex items-center justify-center gap-2 shadow-lg shadow-accent/20"
                                >
                                    {isUploading ? (editingVideo ? "Saving..." : "Uploading...") : <><Check size={18} /> {editingVideo ? "Save Changes" : "Publish Reel"}</>}
                                </button>
                            </div>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>

            {/* Video Player Modal */}
            <AnimatePresence>
                {playingVideo && (
                    <>
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setPlayingVideo(null)}
                            className="fixed inset-0 z-[100] bg-black/90 backdrop-blur-xl"
                        />
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.9 }}
                            className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-[110] w-full max-w-[400px] h-[85vh] aspect-[9/16] bg-black rounded-[40px] overflow-hidden shadow-2xl border border-white/10"
                        >
                            <button
                                onClick={() => setPlayingVideo(null)}
                                className="absolute top-8 right-6 z-[120] p-3 rounded-full bg-black/40 hover:bg-black/60 text-white backdrop-blur-md transition-all border border-white/10"
                            >
                                <X size={24} />
                            </button>
                            <video
                                src={getVideoUrl(playingVideo.video_url)}
                                className="w-full h-full"
                                controls
                                autoPlay
                            />
                        </motion.div>
                    </>
                )}
            </AnimatePresence>
        </div>
    );
}
