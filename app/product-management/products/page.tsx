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
import { useEffect } from "react";
import { adminApi, BASE_URL } from "@/lib/api";


const getImageUrl = (url: string | null) => {
    if (!url) return null;

    let finalUrl = url;

    // Handle full URLs
    if (url.startsWith('http')) {
        // Fix: If we find a FULL URL that has /uploads/ but misses /public/, insert it.
        // e.g. https://api.../uploads/products... -> https://api.../public/uploads/products...
        if (finalUrl.includes('/uploads/') && !finalUrl.includes('/public/uploads/')) {
            finalUrl = finalUrl.replace('/uploads/', '/public/uploads/');
        }

        // Enforce HTTPS
        if (BASE_URL.startsWith('https') && finalUrl.startsWith('http:')) {
            finalUrl = finalUrl.replace('http:', 'https:');
        }
        return finalUrl;
    }

    // Handle relative paths
    // If it starts with 'uploads/', it's missing 'public/'. Add it.
    let cleanPath = url.replace(/^\//, ''); // Remove leading slash
    if (cleanPath.startsWith('uploads/')) {
        cleanPath = 'public/' + cleanPath;
    } else if (!cleanPath.startsWith('public/')) {
        // If it's just a filename or some other path, assume it needs public/uploads
        // Only if it doesn't look like a completely different path
        if (!cleanPath.includes('/')) {
            // It's likely just a filename
            // We don't know the subfolder (products/videos) so we can't guess perfectly here
            // But usually paths in DB are relative.
        }
    }

    finalUrl = `${BASE_URL}/${cleanPath}`;
    return finalUrl;
};

const initialProducts = [
    {
        id: 1,
        title: "Luxury Habesha Dress",
        category: "Product",
        price: 150.00,
        status: "Active",
        stock: 24,
        image: "https://images.unsplash.com/photo-1589412225873-138383838383?auto=format&fit=crop&q=80&w=200&h=200"
    },
    {
        id: 2,
        title: "Home Cleaning Service",
        category: "Service",
        price: 45.00,
        status: "Draft",
        stock: 0,
        image: "https://images.unsplash.com/photo-1581578731117-104f2a41272c?auto=format&fit=crop&q=80&w=200&h=200"
    },
    {
        id: 3,
        title: "Luxury Apartment in Bole",
        category: "Real Estate",
        price: 85000.00,
        status: "Active",
        stock: 1,
        image: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&q=80&w=200&h=200"
    },
    {
        id: 4,
        title: "Leather Handbag",
        category: "Product",
        price: 210.00,
        status: "Archived",
        stock: 5,
        image: "https://images.unsplash.com/photo-1584917033904-491a3c39a8bc?auto=format&fit=crop&q=80&w=200&h=200"
    }
];

export default function ProductsPage() {
    const [products, setProducts] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [isPanelOpen, setIsPanelOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState("");
    const [editingProduct, setEditingProduct] = useState<any>(null);
    const [isDragging, setIsDragging] = useState(false);
    const [imagePreview, setImagePreview] = useState<string | null>(null);
    const [imageFile, setImageFile] = useState<File | null>(null);
    const [isSaving, setIsSaving] = useState(false);
    const fileInputRef = useRef<HTMLInputElement>(null);

    useEffect(() => {
        fetchProducts();
    }, []);

    const fetchProducts = async () => {
        try {
            setLoading(true);
            const data = await adminApi.getProducts();
            setProducts(data);
            setError(null);
        } catch (err: any) {
            setError(err.message);
            console.error("Failed to fetch products:", err);
        } finally {
            setLoading(false);
        }
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            setImageFile(file);
            const previewUrl = URL.createObjectURL(file);
            setImagePreview(previewUrl);
        }
    };

    const handleDelete = async (id: number) => {
        if (!confirm("Are you sure you want to delete this product?")) return;
        try {
            await adminApi.deleteProduct(id);
            setProducts(products.filter(p => p.id !== id));
        } catch (err: any) {
            alert("Failed to delete product: " + err.message);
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
            if (file.type.startsWith('image/')) {
                setImageFile(file);
                const previewUrl = URL.createObjectURL(file);
                setImagePreview(previewUrl);
            }
        }
    };

    const openAddPanel = () => {
        setEditingProduct(null);
        setImagePreview(null);
        setImageFile(null);
        setIsPanelOpen(true);
    };

    const openEditPanel = (product: any) => {
        setEditingProduct(product);
        setImagePreview(getImageUrl(product.image_url || product.image));
        setImageFile(null);
        setIsPanelOpen(true);
    };

    const handleSave = async (e: React.FormEvent) => {
        e.preventDefault();
        const form = e.target as HTMLFormElement;

        const titleInput = form.querySelector('input[name="title"]') as HTMLInputElement;
        const priceInput = form.querySelector('input[name="price"]') as HTMLInputElement;
        const descInput = form.querySelector('textarea[name="description"]') as HTMLTextAreaElement;
        const categoryInput = form.querySelector('select[name="category"]') as HTMLSelectElement;

        const formData = new FormData();
        formData.append('title', titleInput.value);
        formData.append('price', priceInput.value);
        formData.append('description', descInput.value);
        formData.append('category', categoryInput.value);
        formData.append('status', (editingProduct?.status || 'Active').toUpperCase());

        if (imageFile) {
            formData.append('image', imageFile);
        }

        try {
            setIsSaving(true);
            if (editingProduct && editingProduct.id) {
                const updated = await adminApi.updateProduct(editingProduct.id, formData);
                setProducts(products.map(p => p.id === editingProduct.id ? updated : p));
            } else {
                const newProduct = await adminApi.createProduct(formData);
                setProducts([newProduct, ...products]);
            }
            setIsPanelOpen(false);
            fetchProducts(); // Refresh to get all data correctly formatted
        } catch (err: any) {
            alert("Failed to save product: " + err.message);
        } finally {
            setIsSaving(false);
        }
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

            {/* Loading/Error State */}
            {loading && <div className="text-center py-10 text-muted-foreground uppercase tracking-widest text-xs">Loading items...</div>}
            {error && <div className="text-center py-10 text-rose-500 uppercase tracking-widest text-xs">Error: {error}</div>}

            {/* Products List - Responsive View */}
            {!loading && !error && (
                <>
                    {/* Mobile Card Grid (Visible on small screens) */}
                    <div className="grid grid-cols-1 gap-4 md:hidden">
                        {products.map((product) => (
                            <div key={product.id} className="bg-card border border-border rounded-2xl p-4 luxury-shadow space-y-4">
                                <div className="flex items-center gap-4">
                                    <div className="w-16 h-16 rounded-xl border border-border overflow-hidden bg-secondary-dark/5 dark:bg-white/5 flex-shrink-0 flex items-center justify-center text-muted-foreground font-bold text-xl">
                                        {getImageUrl(product.image_url || product.image) ? (
                                            <img src={getImageUrl(product.image_url || product.image)!} alt="" className="w-full h-full object-cover" />
                                        ) : (
                                            product.title.charAt(0)
                                        )}
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <h3 className="text-sm font-bold text-foreground truncate">{product.title}</h3>
                                        <p className="text-xs text-muted-foreground">{product.category}</p>
                                        <p className="text-sm font-bold text-accent mt-1">ETB {parseFloat(product.price).toFixed(2)}</p>
                                    </div>
                                    <div className="flex flex-col gap-2">
                                        <button
                                            onClick={() => openEditPanel(product)}
                                            className="p-2 rounded-lg bg-accent/10 text-accent hover:bg-accent hover:text-primary-dark transition-all"
                                        >
                                            <Edit size={16} />
                                        </button>
                                        <button
                                            onClick={() => handleDelete(product.id)}
                                            className="p-2 rounded-lg bg-rose-500/10 text-rose-500 hover:bg-rose-500 hover:text-white transition-all"
                                        >
                                            <Trash2 size={16} />
                                        </button>
                                    </div>
                                </div>
                                <div className="flex items-center justify-between pt-2 border-t border-border/50">
                                    <span className={cn(
                                        "px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest",
                                        product.status === "ACTIVE" || product.status === "Active" ? "bg-emerald-500/10 text-emerald-500 border border-emerald-500/20" :
                                            product.status === "DRAFT" || product.status === "Draft" ? "bg-amber-500/10 text-amber-500 border border-amber-500/20" :
                                                "bg-rose-500/10 text-rose-500 border border-rose-500/20"
                                    )}>
                                        {product.status}
                                    </span>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Desktop Table (Visible on medium screens and up) */}
                    <div className="hidden md:block bg-card border border-border rounded-3xl overflow-hidden luxury-shadow">
                        <div className="overflow-x-auto">
                            <table className="w-full text-left">
                                <thead>
                                    <tr className="border-b border-border bg-secondary-dark/5 dark:bg-white/5">
                                        <th className="px-6 py-5 text-[11px] font-bold uppercase tracking-widest text-muted-foreground">Product</th>
                                        <th className="px-6 py-5 text-[11px] font-bold uppercase tracking-widest text-muted-foreground">Category</th>
                                        <th className="px-6 py-5 text-[11px] font-bold uppercase tracking-widest text-muted-foreground">Price</th>
                                        <th className="px-6 py-5 text-[11px] font-bold uppercase tracking-widest text-muted-foreground">Status</th>
                                        <th className="px-6 py-5 text-[11px] font-bold uppercase tracking-widest text-muted-foreground text-right">Actions</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-border">
                                    {products.map((product) => (
                                        <tr key={product.id} className="group hover:bg-secondary-dark/5 dark:hover:bg-white/5 transition-colors">
                                            <td className="px-6 py-4">
                                                <div className="flex items-center gap-4">
                                                    <div className="w-12 h-12 rounded-xl border border-border overflow-hidden bg-secondary-dark/5 dark:bg-white/5 flex-shrink-0 flex items-center justify-center text-muted-foreground font-bold">
                                                        {getImageUrl(product.image_url || product.image) ? (
                                                            <img src={getImageUrl(product.image_url || product.image)!} alt="" className="w-full h-full object-cover" />
                                                        ) : (
                                                            product.title.charAt(0)
                                                        )}
                                                    </div>
                                                    <span className="text-sm font-semibold text-foreground group-hover:text-accent transition-colors">{product.title}</span>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 text-sm text-muted-foreground">{product.category}</td>
                                            <td className="px-6 py-4 text-sm font-bold text-foreground">ETB {parseFloat(product.price).toFixed(2)}</td>
                                            <td className="px-6 py-4">
                                                <span className={cn(
                                                    "px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest",
                                                    product.status === "ACTIVE" || product.status === "Active" ? "bg-emerald-500/10 text-emerald-500 border border-emerald-500/20" :
                                                        product.status === "DRAFT" || product.status === "Draft" ? "bg-amber-500/10 text-amber-500 border border-amber-500/20" :
                                                            "bg-rose-500/10 text-rose-500 border border-rose-500/20"
                                                )}>
                                                    {product.status}
                                                </span>
                                            </td>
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
                            <p className="text-xs text-muted-foreground uppercase tracking-widest font-medium">Showing {products.length} products</p>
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
                </>
            )}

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
                            <form onSubmit={handleSave} className="flex flex-col h-full">
                                <div className="p-8 border-b border-border flex items-center justify-between">
                                    <div>
                                        <h2 className="text-2xl font-bold tracking-tight">{editingProduct ? "Edit Product" : "Add New Product"}</h2>
                                        <p className="text-sm text-muted-foreground mt-1">Fill in the details for your luxury item</p>
                                    </div>
                                    <button
                                        type="button"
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
                                            {imagePreview ? (
                                                <div className="relative w-full h-full group">
                                                    <img src={imagePreview} alt="" className="w-full h-full object-cover rounded-[22px]" />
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
                                                name="title"
                                                required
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
                                                        required
                                                        name="category"
                                                        defaultValue={editingProduct?.category || ""}
                                                        className="w-full bg-secondary-dark/5 dark:bg-white/5 border border-border rounded-xl py-3 px-4 text-sm focus:outline-none focus:ring-1 focus:ring-accent transition-all appearance-none cursor-pointer text-foreground"
                                                    >
                                                        <option value="" disabled className="bg-card text-foreground">Select Category</option>
                                                        <option value="Product" className="bg-card text-foreground">Product</option>
                                                        <option value="Service" className="bg-card text-foreground">Service</option>
                                                        <option value="Real Estate" className="bg-card text-foreground">Real Estate</option>
                                                    </select>
                                                    <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-muted-foreground">
                                                        <ChevronRight className="rotate-90" size={16} />
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="space-y-2">
                                                <label className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Base Price (ETB)</label>
                                                <input
                                                    type="number"
                                                    name="price"
                                                    step="0.01"
                                                    required
                                                    defaultValue={editingProduct?.price}
                                                    placeholder="0.00"
                                                    className="w-full bg-secondary-dark/5 dark:bg-white/5 border border-border rounded-xl py-3 px-4 text-sm focus:outline-none focus:ring-1 focus:ring-accent transition-all"
                                                />
                                            </div>
                                        </div>

                                        <div className="space-y-2">
                                            <label className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Description</label>
                                            <textarea
                                                name="description"
                                                defaultValue={editingProduct?.description}
                                                placeholder="Describe the product heritage and details..."
                                                className="w-full bg-secondary-dark/5 dark:bg-white/5 border border-border rounded-xl py-3 px-4 text-sm focus:outline-none focus:ring-1 focus:ring-accent transition-all min-h-[120px] resize-none"
                                            />
                                        </div>

                                        <div className="grid grid-cols-2 gap-4">
                                            <div className="space-y-2">
                                                <label className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Status</label>
                                                <div className="flex gap-2">
                                                    {['DRAFT', 'ACTIVE'].map((status) => (
                                                        <button
                                                            key={status}
                                                            type="button"
                                                            onClick={() => setEditingProduct(editingProduct ? { ...editingProduct, status } : { status })}
                                                            className={cn(
                                                                "flex-1 py-3 rounded-xl border transition-all text-xs font-bold uppercase tracking-widest",
                                                                (editingProduct?.status || 'DRAFT') === status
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

                                <div className="p-8 border-t border-border bg-secondary-dark/5 dark:bg-white/5 flex gap-4 mt-auto">
                                    <button
                                        type="button"
                                        onClick={() => setIsPanelOpen(false)}
                                        className="flex-1 py-4 rounded-2xl border border-border text-sm font-bold uppercase tracking-widest hover:bg-secondary-dark/10 dark:hover:bg-white/10 transition-all"
                                    >
                                        Cancel
                                    </button>
                                    <button
                                        type="submit"
                                        disabled={isSaving}
                                        className="flex-[2] py-4 rounded-2xl bg-accent text-primary-dark text-sm font-bold uppercase tracking-widest hover:opacity-90 transition-all flex items-center justify-center gap-2 shadow-lg shadow-accent/20 disabled:opacity-70 disabled:cursor-not-allowed"
                                    >
                                        {isSaving ? (
                                            <>
                                                <div className="w-4 h-4 border-2 border-primary-dark border-t-transparent rounded-full animate-spin" />
                                                Processing...
                                            </>
                                        ) : (
                                            <>
                                                <Check size={18} /> {editingProduct ? "Save Changes" : "Create Product"}
                                            </>
                                        )}
                                    </button>
                                </div>
                            </form>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>
        </div>
    );
}

