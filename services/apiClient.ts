import { CartItem, MandiRate, FarmerListing, CropLifecycle, FarmTask, Scheme, ForumPost, FarmerProfile } from '../types';

const API_BASE_URL = typeof window !== 'undefined' && window.location.hostname === 'localhost'
  ? 'http://localhost:5000/api/v1'
  : '/api/v1';

function getToken(): string | null {
  if (typeof window === 'undefined') return null;
  return localStorage.getItem('agrisathi_token');
}

export function setToken(token: string): void {
  if (typeof window !== 'undefined') {
    localStorage.setItem('agrisathi_token', token);
  }
}

export function clearToken(): void {
  if (typeof window !== 'undefined') {
    localStorage.removeItem('agrisathi_token');
  }
}

async function request<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
  const token = getToken();
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...(options.headers as Record<string, string> || {}),
  };

  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  try {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      ...options,
      headers,
    });

    const data = await response.json();
    if (!response.ok || data.success === false) {
      throw new Error(data.error?.message || `Request failed with status ${response.status}`);
    }

    return data.data !== undefined ? data.data : data;
  } catch (err: any) {
    console.warn(`[ApiClient] Network request failed for ${endpoint}:`, err.message);
    throw err;
  }
}

export const ApiClient = {
  // Auth
  auth: {
    register: (userData: any) => request<{ token: string; user: FarmerProfile }>('/auth/register', { method: 'POST', body: JSON.stringify(userData) }),
    login: (credentials: { email: string; password: string }) => request<{ token: string; user: FarmerProfile }>('/auth/login', { method: 'POST', body: JSON.stringify(credentials) }),
    getMe: () => request<FarmerProfile>('/auth/me'),
    updateProfile: (profile: Partial<FarmerProfile>) => request('/auth/profile', { method: 'PUT', body: JSON.stringify(profile) }),
  },

  // Farm & Plots
  farm: {
    getPlots: () => request<any[]>('/farm/plots'),
    createPlot: (plot: any) => request<any>('/farm/plots', { method: 'POST', body: JSON.stringify(plot) }),
    updatePlot: (id: string, updates: any) => request<any>(`/farm/plots/${id}`, { method: 'PUT', body: JSON.stringify(updates) }),
    deletePlot: (id: string) => request(`/farm/plots/${id}`, { method: 'DELETE' }),
    getNutrients: () => request<any>('/farm/nutrients'),
    calculateFertilizer: (payload: { cropName: string; landAreaAcres: number; currentNitrogen?: number; currentPhosphorus?: number; currentPotassium?: number }) =>
      request<any>('/farm/calculate-fertilizer', { method: 'POST', body: JSON.stringify(payload) }),
  },

  // Tasks
  tasks: {
    getTasks: () => request<FarmTask[]>('/tasks'),
    createTask: (task: Partial<FarmTask>) => request<FarmTask>('/tasks', { method: 'POST', body: JSON.stringify(task) }),
    toggleTask: (id: string) => request<{ id: string; completed: number }>(`/tasks/${id}/toggle`, { method: 'PUT' }),
    deleteTask: (id: string) => request(`/tasks/${id}`, { method: 'DELETE' }),
  },

  // Marketplace & Orders
  market: {
    getProducts: () => request<any[]>('/market/products'),
    getListings: () => request<FarmerListing[]>('/market/listings'),
    createListing: (listing: Partial<FarmerListing>) => request<FarmerListing>('/market/listings', { method: 'POST', body: JSON.stringify(listing) }),
    createOrder: (orderPayload: any) => request<any>('/market/orders', { method: 'POST', body: JSON.stringify(orderPayload) }),
    getOrders: () => request<any[]>('/market/orders'),
  },

  // APMC Mandi
  mandi: {
    getRates: () => request<MandiRate[]>('/mandi/rates'),
    getRateHistory: (id: string) => request<any>(`/mandi/rates/${id}/history`),
  },

  // Disease Scan History
  disease: {
    getHistory: () => request<any[]>('/disease/history'),
    saveHistory: (scanData: any) => request<any>('/disease/history', { method: 'POST', body: JSON.stringify(scanData) }),
  },

  // Community Forum
  forum: {
    getPosts: () => request<ForumPost[]>('/forum/posts'),
    createPost: (post: Partial<ForumPost>) => request('/forum/posts', { method: 'POST', body: JSON.stringify(post) }),
    likePost: (id: string) => request<{ likes: number }>(`/forum/posts/${id}/like`, { method: 'POST' }),
    addComment: (postId: string, comment: { authorName: string; role: string; content: string; isExpert?: boolean }) =>
      request(`/forum/posts/${postId}/comments`, { method: 'POST', body: JSON.stringify(comment) }),
  },

  // Schemes
  schemes: {
    getSchemes: () => request<Scheme[]>('/schemes'),
    calculateQuiz: (payload: { landAreaAcres: number; category: string }) =>
      request<any>('/schemes/eligibility-quiz', { method: 'POST', body: JSON.stringify(payload) }),
  },

  // Health
  checkHealth: () => request<{ status: string; uptimeSeconds: number }>('/health'),
};
