export const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL || "https://api.eclickmarket.com";
export const API_URL = `${BASE_URL}/api`;


interface ApiOptions extends Omit<RequestInit, 'body'> {
    body?: any;
}

export async function apiRequest(endpoint: string, options: ApiOptions = {}) {
    const token = typeof window !== "undefined" ? localStorage.getItem("admin_token") : null;

    const isFormData = options.body instanceof FormData;

    const headers: Record<string, string> = {
        ...(token ? { "Authorization": `Bearer ${token}` } : {}),
        ...((options.headers as Record<string, string>) || {}),
    };

    if (!isFormData && !headers["Content-Type"]) {
        headers["Content-Type"] = "application/json";
    }

    const body = isFormData ? options.body : (options.body ? JSON.stringify(options.body) : undefined);

    const response = await fetch(`${API_URL}${endpoint}`, {
        ...options,
        headers,
        body,
    });

    if (!response.ok) {
        const error = await response.json().catch(() => ({ error: "Unknown error" }));
        throw new Error(error.error || `HTTP error! status: ${response.status}`);
    }

    return response.json();
}

export const adminApi = {
    login: (phone_number: string, password: string) => apiRequest("/auth/login", {
        method: "POST",
        body: { phone_number, password },
    }),
    getAnalytics: () => apiRequest("/admin/analytics"),
    getProducts: () => apiRequest("/admin/products"),
    createProduct: (data: any) => apiRequest("/admin/products", { method: "POST", body: data }),
    updateProduct: (id: number, data: any) => apiRequest(`/admin/products/${id}`, {
        method: "POST", // Use POST for multipart even if updating if backend expects it, or keep PUT if backend supports multipart PUT. 
        // Slim handles POST multipart well. Many servers have trouble with PUT multipart.
        // Let's check my backend routes.
        body: data
    }),
    deleteProduct: (id: number) => apiRequest(`/admin/products/${id}`, { method: "DELETE" }),

    // Video Management
    getVideos: () => apiRequest("/admin/videos"),
    uploadVideo: (formData: FormData) => apiRequest("/admin/videos", {
        method: "POST",
        body: formData,
    }),
    updateVideo: (id: number, data: any) => apiRequest(`/admin/videos/${id}`, {
        method: "POST",
        body: data,
    }),
    deleteVideo: (id: number) => apiRequest(`/admin/videos/${id}`, { method: "DELETE" }),

    // Messaging
    getMessages: () => apiRequest("/admin/messages"),
    markMessageRead: (id: number) => apiRequest(`/admin/messages/${id}/read`, { method: "PUT" }),
};
