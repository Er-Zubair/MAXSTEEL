import { apiRequest, downloadAuthenticated } from "./http";

// ── Auth ─────────────────────────────────────────────────────────────────────
export const authAPI = {
  login: (email: string, password: string) =>
    apiRequest<{ success: boolean; accessToken: string; user: AuthUser }>(
      "/auth/login",
      { method: "POST", body: JSON.stringify({ email, password }) }
    ),
  logout: () =>
    apiRequest<{ success: boolean }>("/auth/logout", { method: "POST" }),
  me: () =>
    apiRequest<{ success: boolean; data: AuthUser }>("/auth/me"),
  refresh: () =>
    apiRequest<{ success: boolean; accessToken: string }>("/auth/refresh", {
      method: "POST",
    }),
};

// ── Dashboard ────────────────────────────────────────────────────────────────
export const dashboardAPI = {
  get: () =>
    apiRequest<{ success: boolean; data: DashboardResponse }>("/admin/dashboard"),
};

// ── Products ─────────────────────────────────────────────────────────────────
export const productsAPI = {
  list: (params?: Record<string, string>) => {
    const q = params ? "?" + new URLSearchParams(params).toString() : "";
    return apiRequest<{ success: boolean; count: number; data: Product[] }>(
      `/products${q}`
    );
  },
  get: (id: string) =>
    apiRequest<{ success: boolean; data: Product }>(`/products/${id}`),
  create: (data: Partial<Product>) =>
    apiRequest<{ success: boolean; data: Product }>("/products", {
      method: "POST",
      body: JSON.stringify(data),
    }),
  update: (id: string, data: Partial<Product>) =>
    apiRequest<{ success: boolean; data: Product }>(`/products/${id}`, {
      method: "PUT",
      body: JSON.stringify(data),
    }),
  delete: (id: string) =>
    apiRequest<{ success: boolean }>(`/products/${id}`, { method: "DELETE" }),
  categories: () =>
    apiRequest<{ success: boolean; data: string[] }>("/products/categories"),
};

// ── Inquiries ────────────────────────────────────────────────────────────────
export const inquiriesAPI = {
  list: (status?: string) => {
    const q = status ? `?status=${status}` : "";
    return apiRequest<{ success: boolean; count: number; data: Inquiry[] }>(
      `/inquiries${q}`
    );
  },
  updateStatus: (id: string, status: string) =>
    apiRequest<{ success: boolean; data: Inquiry }>(`/inquiries/${id}/status`, {
      method: "PATCH",
      body: JSON.stringify({ status }),
    }),
  delete: (id: string) =>
    apiRequest<{ success: boolean }>(`/inquiries/${id}`, { method: "DELETE" }),
};

// ── Quotes ───────────────────────────────────────────────────────────────────
export const quotesAPI = {
  list: (status?: string) => {
    const q = status ? `?status=${status}` : "";
    return apiRequest<{ success: boolean; count: number; data: Quote[] }>(
      `/quotes${q}`
    );
  },
  updateStatus: (id: string, status: string) =>
    apiRequest<{ success: boolean; data: Quote }>(`/quotes/${id}/status`, {
      method: "PATCH",
      body: JSON.stringify({ status }),
    }),
  delete: (id: string) =>
    apiRequest<{ success: boolean }>(`/quotes/${id}`, { method: "DELETE" }),
};

// ── AI ───────────────────────────────────────────────────────────────────────
export const aiAPI = {
  generateDescription: (data: {
    name: string;
    category: string;
    specs: string[];
  }) =>
    apiRequest<{ success: boolean; description: string }>(
      "/ai/generate-description",
      { method: "POST", body: JSON.stringify(data) }
    ),
  recommend: (data: { industry: string; requirements: string }) =>
    apiRequest<{ success: boolean; recommendations: unknown[] }>(
      "/ai/recommend",
      { method: "POST", body: JSON.stringify(data) }
    ),
  chat: (data: {
    message: string;
    history: Array<{ role: "user" | "assistant"; content: string }>;
  }) =>
    apiRequest<{ success: boolean; reply: string }>("/ai/chat", {
      method: "POST",
      body: JSON.stringify(data),
    }),
};

export const exportCSV = (type: "products" | "inquiries") => {
  const files = {
    products: { path: "/admin/export/products", name: "maxsteel-products.csv" },
    inquiries: { path: "/admin/export/inquiries", name: "maxsteel-inquiries.csv" },
  };
  return downloadAuthenticated(files[type].path, files[type].name);
};

// ── Types ────────────────────────────────────────────────────────────────────
export interface AuthUser {
  id: string;
  email: string;
  role: string;
}

export interface Product {
  id: string;
  name: string;
  category: string;
  image: string;
  description: string;
  specs: string[];
  moq: number;
  leadTimeWeeks: number;
  inStock: boolean;
  featured: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface Inquiry {
  id: string;
  name: string;
  email: string;
  phone?: string;
  company?: string;
  industry?: string;
  message: string;
  productId?: string;
  status: "new" | "in-progress" | "resolved";
  createdAt: string;
}

export interface Quote {
  id: string;
  name: string;
  email: string;
  phone: string;
  company: string;
  industry: string;
  items: Array<{ productId: string; quantity: number; product?: Product | null }>;
  totalEstimate?: string;
  status: "pending" | "sent" | "accepted" | "rejected";
  notes?: string;
  createdAt: string;
}

export interface DashboardResponse {
  stats: {
    totalProducts: number;
    activeProducts: number;
    totalInquiries: number;
    newInquiries: number;
    totalQuotes: number;
    pendingQuotes: number;
  };
  recentActivity: Array<{ id: string; type: string; message: string; time: string }>;
  chartData: Array<{ month: string; inquiries: number; quotes: number }>;
}
