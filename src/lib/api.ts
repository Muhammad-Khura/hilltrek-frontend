import axios from 'axios';

function getBaseUrl() {
    const envUrl = process.env.NEXT_PUBLIC_API_URL;

    // If env URL is defined and is NOT a local address, use it (Production case)
    if (envUrl && !envUrl.includes('localhost') && !envUrl.includes('127.0.0.1')) {
        return envUrl;
    }

    // In browser context (Development/Local Network case)
    if (typeof window !== 'undefined') {
        return `http://${window.location.hostname}:8000/api`;
    }

    // Server-side default
    return envUrl || 'http://127.0.0.1:8000/api';
}

const API_BASE_URL = getBaseUrl();

const api = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
    },
});

// Interceptor for Auth Token (for future use)
api.interceptors.request.use((config) => {
    if (typeof window !== 'undefined') {
        const token = localStorage.getItem('token');
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
    }
    return config;
});

export interface Destination {
    id: number;
    name: string;
    slug: string;
    description: string;
    image_url: string;
    country: string;
    city: string;
    best_time_to_visit: string;
    tours_count?: number;
    tours?: Tour[];
}

export interface Tour {
    id: number;
    destination_id: number;
    title: string;
    slug: string;
    price: number;
    duration_days: number;
    start_date: string;
    max_travelers: number;
    description: string;
    itinerary: any;
    inclusions: any;
    exclusions: any;
    features: any;
    image_url: string;
    is_featured: boolean;
    reviews_count?: number;
    reviews_avg_rating?: string;
    destination?: Destination;
}

export interface Blog {
    id: number;
    title: string;
    slug: string;
    excerpt: string;
    content: string;
    image: string;
    image_url: string;
    meta_title: string;
    meta_description: string;
    is_published: boolean;
    created_at: string;
    author?: {
        name: string;
    };
}

export const getFeaturedTours = async (): Promise<Tour[]> => {
    const response = await api.get('/tours?featured=1');
    return response.data;
};

export const getPopularDestinations = async (): Promise<Destination[]> => {
    const response = await api.get('/destinations');
    return response.data;
};

export const getTourDetails = async (id: string | number): Promise<Tour> => {
    const response = await api.get(`/tours/${id}`);
    return response.data;
};

export const getDestinationDetails = async (id: string | number): Promise<Destination> => {
    const response = await api.get(`/destinations/${id}`);
    return response.data;
};

export interface SiteSetting {
    [key: string]: string;
}

export interface PageContent {
    id?: number;
    slug: string;
    title: string;
    hero_title?: string;
    hero_subtitle?: string;
    hero_image?: string;
    content?: any;
    created_at?: string;
    updated_at?: string;
}

export interface ContentBlock {
    type: 'heading' | 'paragraph' | 'image' | 'list';
    content: string;
    items?: string[]; // For lists
}

export const getSiteSettings = async (): Promise<SiteSetting> => {
    const response = await api.get('/settings');
    return response.data;
};

export const updateSiteSettings = async (settings: SiteSetting): Promise<void> => {
    await api.put('/admin/settings', { settings });
};

export const getPageContent = async (slug: string): Promise<PageContent> => {
    const response = await api.get(`/pages/${slug}`);
    return response.data;
};

export const getPages = async (): Promise<PageContent[]> => {
    const response = await api.get('/admin/pages');
    return response.data;
};

export const updatePageContent = async (slug: string, data: Partial<PageContent>): Promise<PageContent> => {
    const response = await api.put(`/admin/pages/${slug}`, data);
    return response.data.page;
};

export const createPage = async (data: Partial<PageContent>): Promise<PageContent> => {
    const response = await api.post('/admin/pages', data);
    return response.data.page;
};

export default api;
