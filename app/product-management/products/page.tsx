"use client";

import { useState, useRef } from "react";
import {
    Plus,
    Search,
    Filter,
    MoreVertical,
    Edit,
    Trash2,
    Archive,
    Image as ImageIcon,
    ChevronRight,
    ChevronLeft,
    X,
    Upload,
    Check
} from "lucide-react";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";

const initialProducts = [
    {
        id: 1,
        title: "Luxury Habesha Dress",
        category: "Traditional Wear",
        price: 150.00,
        status: "Active",
        stock: 24,
        image: "https://images.unsplash.com/photo-1589412225873-138383838383?auto=format&fit=crop&q=80&w=200&h=200"
    },
    {
        id: 2,
        title: "Handwoven Scarf",
        category: "Accessories",
        price: 45.00,
        status: "Draft",
        stock: 0,
        image: "https://images.unsplash.com/photo-1520903920243-00d872a2d1c9?auto=format&fit=crop&q=80&w=200&h=200"
    },
    {
        id: 3,
        title: "Ethiopian Coffee Set",
        category: "Home & Coffee",
        price: 85.00,
        status: "Active",
        stock: 12,
        image: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&q=80&w=200&h=200"
    },
    {
        id: 4,
        title: "Leather Handbag",
        category: "Fashion",
        price: 210.00,
        status: "Archived",
        stock: 5,
        image: "https://images.unsplash.com/photo-1584917033904-491a3c39a8bc?auto=format&fit=crop&q=80&w=200&h=200"
    }
];

export default function ProductsPage() {
    const [products, setProducts] = useState(initialProducts);
    const [isPanelOpen, setIsPanelOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState("");
    const [editingProduct, setEditingProduct] = useState<any>(null);
    const [isDragging, setIsDragging] = useState(false);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            console.log("File selected:", file.name);
            // In a real app, you would handle the file upload here.
        }
    };

    const handleDelete = (id: number) => {
        setProducts(products.filter(p => p.id !== id));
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

    const openAddPanel = () => {
        setEditingProduct(null);
        setIsPanelOpen(true);
    };

    const openEditPanel = (product: any) => {
        setEditingProduct(product);
        setIsPanelOpen(true);
    };

    return (
        <div className="space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-foreground">Product Management</h1>
                    <p className="text-xs sm:text-sm text-muted-foreground mt-1">Manage your catalog, stock and product details</p>
                </div>
                <button
                    onClick={openAddPanel}
                    className="w-full sm:w-auto bg-accent text-primary-dark px-6 py-2.5 rounded-xl font-bold text-sm flex items-center justify-center gap-2 hover:opacity-90 transition-all shadow-lg shadow-accent/20"
                >
                    <Plus size={18} /> Add New Product
                </button>
            </div>

            {/* Filters and Search */}
            <div className="flex flex-col md:flex-row gap-4">
                <div className="relative flex-1">
                    <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" />
                    <input
                        type="text"
                        placeholder="Search products by name or category..."
                        className="w-full bg-card border border-border rounded-2xl py-3 pl-12 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-accent/20 transition-all luxury-shadow"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                    />
                </div>
                <button className="flex items-center gap-2 px-6 py-3 bg-card border border-border rounded-2xl text-sm font-medium hover:bg-secondary-dark/5 dark:hover:bg-white/5 transition-all luxury-shadow">
                    <Filter size={18} className="text-muted-foreground" /> Filters
                </button>
            </div>

            {/* Products Table */}
            <div className="bg-card border border-border rounded-3xl overflow-hidden luxury-shadow">
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead>
                            <tr className="border-b border-border bg-secondary-dark/5 dark:bg-white/5">
                                <th className="px-6 py-5 text-[11px] font-bold uppercase tracking-widest text-muted-foreground">Product</th>
                                <th className="px-6 py-5 text-[11px] font-bold uppercase tracking-widest text-muted-foreground">Category</th>
                                <th className="px-6 py-5 text-[11px] font-bold uppercase tracking-widest text-muted-foreground">Price</th>
                                <th className="px-6 py-5 text-[11px] font-bold uppercase tracking-widest text-muted-foreground">Status</th>
                                <th className="px-6 py-5 text-[11px] font-bold uppercase tracking-widest text-muted-foreground">Stock</th>
                                <th className="px-6 py-5 text-[11px] font-bold uppercase tracking-widest text-muted-foreground text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-border">
                            {products.map((product) => (
                                <tr key={product.id} className="group hover:bg-secondary-dark/5 dark:hover:bg-white/5 transition-colors">
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-4">
                                            <div className="w-12 h-12 rounded-xl border border-border overflow-hidden bg-secondary-dark/5 dark:bg-white/5 flex-shrink-0">
                                                <img src={product.image} alt="" className="w-full h-full object-cover" />
                                            </div>
                                            <span className="text-sm font-semibold text-foreground group-hover:text-accent transition-colors">{product.title}</span>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 text-sm text-muted-foreground">{product.category}</td>
                                    <td className="px-6 py-4 text-sm font-bold text-foreground">${product.price.toFixed(2)}</td>
                                    <td className="px-6 py-4">
                                        <span className={cn(
                                            "px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest",
                                            product.status === "Active" ? "bg-emerald-500/10 text-emerald-500 border border-emerald-500/20" :
                                                product.status === "Draft" ? "bg-amber-500/10 text-amber-500 border border-amber-500/20" :
                                                    "bg-rose-500/10 text-rose-500 border border-rose-500/20"
                                        )}>
                                            {product.status}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 text-sm text-muted-foreground">{product.stock} units</td>
                                    <td className="px-6 py-4 text-right">
                                        <div className="flex items-center justify-end gap-2">
                                            <button
                                                onClick={() => openEditPanel(product)}
                                                className="p-2 rounded-lg hover:bg-accent/10 hover:text-accent transition-all text-muted-foreground"
                                            >
                                                <Edit size={16} />
                                            </button>
                                            <button
                                                onClick={() => handleDelete(product.id)}
                                                className="p-2 rounded-lg hover:bg-rose-500/10 hover:text-rose-500 transition-all text-muted-foreground"
                                            >
                                                <Trash2 size={16} />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {/* Pagination Placeholder */}
                <div className="p-6 border-t border-border flex items-center justify-between">
                    <p className="text-xs text-muted-foreground uppercase tracking-widest font-medium">Showing 4 of 24 products</p>
                    <div className="flex gap-2">
                        <button className="p-2 rounded-lg border border-border hover:bg-secondary-dark/5 dark:hover:bg-white/5 disabled:opacity-30" disabled>
                            <ChevronLeft size={16} />
                        </button>
                        <button className="p-2 rounded-lg border border-border hover:bg-secondary-dark/5 dark:hover:bg-white/5">
                            <ChevronRight size={16} />
                        </button>
                    </div>
                </div>
            </div>

            {/* Side Slide-in Panel for Adding/Editing */}
            <AnimatePresence>
                {isPanelOpen && (
                    <>
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setIsPanelOpen(false)}
                            className="fixed inset-0 z-[60] bg-black/60 backdrop-blur-sm"
                        />
                        <motion.div
                            initial={{ x: "100%" }}
                            animate={{ x: 0 }}
                            exit={{ x: "100%" }}
                            transition={{ type: "spring", damping: 30, stiffness: 300 }}
                            className="fixed top-0 right-0 z-[70] h-full w-full max-w-lg bg-card border-l border-border luxury-shadow flex flex-col"
                        >
                            <div className="p-8 border-b border-border flex items-center justify-between">
                                <div>
                                    <h2 className="text-2xl font-bold tracking-tight">{editingProduct ? "Edit Product" : "Add New Product"}</h2>
                                    <p className="text-sm text-muted-foreground mt-1">Fill in the details for your luxury item</p>
                                </div>
                                <button
                                    onClick={() => setIsPanelOpen(false)}
                                    className="p-2 rounded-xl hover:bg-secondary-dark/5 dark:hover:bg-white/5 text-muted-foreground transition-all"
                                >
                                    <X size={24} />
                                </button>
                            </div>

                            <div className="flex-1 overflow-y-auto p-8 space-y-8">
                                {/* Image Upload Area */}
                                <div className="space-y-3">
                                    <label className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Product Image</label>
                                    <div
                                        onClick={() => fileInputRef.current?.click()}
                                        onDragOver={handleDragOver}
                                        onDragLeave={handleDragLeave}
                                        onDrop={handleDrop}
                                        className={cn(
                                            "aspect-video rounded-3xl border-2 border-dashed flex flex-col items-center justify-center gap-3 transition-all cursor-pointer group relative overflow-hidden",
                                            isDragging ? "bg-accent/10 border-accent scale-[1.02]" : "bg-secondary-dark/5 dark:bg-white/5 border-border hover:bg-accent/5 hover:border-accent/40"
                                        )}
                                    >
                                        <input
                                            type="file"
                                            ref={fileInputRef}
                                            className="hidden"
                                            accept="image/*"
                                            onChange={handleFileChange}
                                        />
                                        {editingProduct ? (
                                            <div className="relative w-full h-full group">
                                                <img src={editingProduct.image} alt="" className="w-full h-full object-cover rounded-[22px]" />
                                                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-all">
                                                    <Upload className="text-white" size={32} />
                                                </div>
                                            </div>
                                        ) : (
                                            <>
                                                <div className={cn(
                                                    "w-12 h-12 rounded-2xl flex items-center justify-center transition-all",
                                                    isDragging ? "bg-accent text-primary-dark" : "bg-secondary-dark/10 dark:bg-white/10 text-muted-foreground group-hover:text-accent group-hover:bg-accent/10"
                                                )}>
                                                    <Upload size={24} />
                                                </div>
                                                <div className="text-center">
                                                    <p className="text-sm font-semibold">{isDragging ? "Drop your image now" : "Drop image here or click to upload"}</p>
                                                    <p className="text-[10px] text-muted-foreground mt-1 uppercase tracking-tighter">JPG, PNG, WEBP (Max 5MB)</p>
                                                </div>
                                            </>
                                        )}
                                    </div>
                                </div>

                                {/* Form Fields */}
                                <div className="space-y-6">
                                    <div className="space-y-2">
                                        <label className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Product Title</label>
                                        <input
                                            type="text"
                                            defaultValue={editingProduct?.title}
                                            placeholder="e.g. Traditional Habesha Dress"
                                            className="w-full bg-secondary-dark/5 dark:bg-white/5 border border-border rounded-xl py-3 px-4 text-sm focus:outline-none focus:ring-1 focus:ring-accent transition-all"
                                        />
                                    </div>

                                    <div className="grid grid-cols-2 gap-4">
                                        <div className="space-y-2">
                                            <label className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Category</label>
                                            <div className="relative">
                                                <select
                                                    defaultValue={editingProduct?.category || ""}
                                                    className="w-full bg-secondary-dark/5 dark:bg-white/5 border border-border rounded-xl py-3 px-4 text-sm focus:outline-none focus:ring-1 focus:ring-accent transition-all appearance-none cursor-pointer text-foreground"
                                                >
                                                    <option value="" disabled className="bg-card text-foreground">Select Category</option>
                                                    <option value="Traditional Wear" className="bg-card text-foreground">Traditional Wear</option>
                                                    <option value="Accessories" className="bg-card text-foreground">Accessories</option>
                                                    <option value="Home & Coffee" className="bg-card text-foreground">Home & Coffee</option>
                                                    <option value="Fashion" className="bg-card text-foreground">Fashion</option>
                                                </select>
                                                <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-muted-foreground">
                                                    <ChevronRight className="rotate-90" size={16} />
                                                </div>
                                            </div>
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Base Price ($)</label>
                                            <input
                                                type="number"
                                                defaultValue={editingProduct?.price}
                                                placeholder="0.00"
                                                className="w-full bg-secondary-dark/5 dark:bg-white/5 border border-border rounded-xl py-3 px-4 text-sm focus:outline-none focus:ring-1 focus:ring-accent transition-all"
                                            />
                                        </div>
                                    </div>

                                    <div className="space-y-2">
                                        <label className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Description</label>
                                        <textarea
                                            placeholder="Describe the product heritage and details..."
                                            className="w-full bg-secondary-dark/5 dark:bg-white/5 border border-border rounded-xl py-3 px-4 text-sm focus:outline-none focus:ring-1 focus:ring-accent transition-all min-h-[120px] resize-none"
                                        />
                                    </div>

                                    <div className="grid grid-cols-2 gap-4">
                                        <div className="space-y-2">
                                            <label className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Initial Stock</label>
                                            <input
                                                type="number"
                                                defaultValue={editingProduct?.stock}
                                                placeholder="0"
                                                className="w-full bg-secondary-dark/5 dark:bg-white/5 border border-border rounded-xl py-3 px-4 text-sm focus:outline-none focus:ring-1 focus:ring-accent transition-all"
                                            />
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Status</label>
                                            <div className="flex gap-2">
                                                {['Draft', 'Active'].map((status) => (
                                                    <button
                                                        key={status}
                                                        className={cn(
                                                            "flex-1 py-3 rounded-xl border transition-all text-xs font-bold uppercase tracking-widest",
                                                            (editingProduct?.status || 'Draft') === status
                                                                ? "bg-accent border-accent text-primary-dark shadow-md"
                                                                : "bg-transparent border-border text-muted-foreground hover:border-accent/40"
                                                        )}
                                                    >
                                                        {status}
                                                    </button>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="p-8 border-t border-border bg-secondary-dark/5 dark:bg-white/5 flex gap-4">
                                <button
                                    onClick={() => setIsPanelOpen(false)}
                                    className="flex-1 py-4 rounded-2xl border border-border text-sm font-bold uppercase tracking-widest hover:bg-secondary-dark/10 dark:hover:bg-white/10 transition-all"
                                >
                                    Cancel
                                </button>
                                <button
                                    onClick={() => setIsPanelOpen(false)}
                                    className="flex-[2] py-4 rounded-2xl bg-accent text-primary-dark text-sm font-bold uppercase tracking-widest hover:opacity-90 transition-all flex items-center justify-center gap-2 shadow-lg shadow-accent/20"
                                >
                                    <Check size={18} /> {editingProduct ? "Save Changes" : "Create Product"}
                                </button>
                            </div>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>
        </div>
    );
}
